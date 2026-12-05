"""
apps_metadata koleksiyonundaki PlayStore uygulamalarını Google Play detaylarıyla zenginleştirir.

Eskiden ayrı olan scrape_app_details.py / scrape_categories.py / scrape_images.py
scriptlerinin yerini alır. Her uygulama için TEK istek atılır ve seçilen alanlar güncellenir.

Alanlar (FIELDS anahtarı -> DB alanı):
    rating   -> app_rating
    price    -> is_free
    category -> category   (her zaman İngilizce çekilir)
    icon     -> icon_url

Kullanım örnekleri (backend klasöründen):
    python scripts/enrich_app_metadata.py
    python scripts/enrich_app_metadata.py --collection apps_metadata_en
    python scripts/enrich_app_metadata.py --fields category --overwrite
    python scripts/enrich_app_metadata.py --fields rating,price --delay 1
"""
import argparse
import os
import sys
import time

from google_play_scraper.exceptions import NotFoundError

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import APPS_METADATA_COLLECTION, log_operation
from data.database.db_manager import db_manager
from scrapers.playstore_scraper import fetch_playstore_app_details, lang_to_country

# Seçilebilir alan anahtarı -> MongoDB'deki alan adı
FIELDS = {
    "rating": "app_rating",
    "price": "is_free",
    "category": "category",
    "icon": "icon_url",
}

# Metinsel alanların hangi dilde çekileceği (kategori İngilizce gelsin)
DETAILS_LANG = "en"

LOG_TAG = "[METADATA]"


def _missing_field_query(db_field: str) -> list:
    """Bir alanın 'eksik' sayılacağı durumlar (yok / None / boş string)."""
    return [{db_field: {"$exists": False}}, {db_field: None}, {db_field: ""}]


def enrich_app_metadata(
    collection_name: str = APPS_METADATA_COLLECTION,
    fields: list = None,
    overwrite: bool = False,
    delay_seconds: float = 0.5,
):
    """
    collection_name içindeki PlayStore uygulamaları için seçilen alanları çeker ve günceller.

    - fields: FIELDS anahtarlarından liste (None => hepsi).
    - overwrite: False ise sadece seçilen alanlardan en az biri eksik olan kayıtlar işlenir
                 ve sadece eksik alanlar yazılır; True ise seçilen tüm alanlar yeniden yazılır.
    """
    fields = list(fields) if fields else list(FIELDS.keys())
    unknown = [f for f in fields if f not in FIELDS]
    if unknown:
        raise ValueError(f"Bilinmeyen alan(lar): {unknown}. Geçerli alanlar: {list(FIELDS)}")

    db_fields = [FIELDS[f] for f in fields]

    if not db_manager.is_connected():
        log_operation(f"{LOG_TAG} HATA: MongoDB bağlantısı kurulamadı.")
        return

    collection = db_manager.db[collection_name]

    query = {"platform": "PlayStore"}
    if not overwrite:
        query["$or"] = [cond for f in db_fields for cond in _missing_field_query(f)]

    projection = {"_id": 0, "app_id": 1, "name": 1, "lang": 1, **{f: 1 for f in db_fields}}
    apps = list(collection.find(query, projection))

    if not apps:
        log_operation(f"{LOG_TAG} '{collection_name}' içinde güncellenecek PlayStore uygulaması bulunamadı.")
        return

    log_operation(
        f"{LOG_TAG} '{collection_name}' -> {len(apps)} uygulama için {db_fields} "
        f"çekme işlemi BAŞLADI (overwrite={overwrite})."
    )

    updated = 0
    failed = 0

    for item in apps:
        app_id = item.get("app_id")
        if not app_id:
            continue

        name = item.get("name", app_id)
        country = lang_to_country(item.get("lang", "tr"))

        try:
            details = fetch_playstore_app_details(app_id, country=country, lang=DETAILS_LANG)

            update_fields = {}
            for db_field in db_fields:
                value = details.get(db_field)
                if value is None:
                    continue
                # overwrite kapalıysa dolu alanlara dokunma
                if not overwrite and item.get(db_field) not in (None, ""):
                    continue
                update_fields[db_field] = value

            if update_fields:
                collection.update_one(
                    {"app_id": app_id, "platform": "PlayStore"},
                    {"$set": update_fields},
                )
                updated += 1
                log_operation(f"{LOG_TAG}[OK] {name} ({app_id}) -> {update_fields}")
            else:
                failed += 1
                log_operation(f"{LOG_TAG}[UYARI] {name} ({app_id}) için yeni bilgi alınamadı.")

        except NotFoundError:
            failed += 1
            log_operation(f"{LOG_TAG}[BULUNAMADI] {name} ({app_id}) Play Store'da bulunamadı (country={country}).")
        except Exception as e:
            failed += 1
            log_operation(f"{LOG_TAG}[HATA] {name} ({app_id}) işlenirken hata: {e}")

        if delay_seconds > 0:
            time.sleep(delay_seconds)

    log_operation(f"{LOG_TAG} İşlem TAMAMLANDI -> Güncellenen: {updated}, Başarısız/Atlanan: {failed}")


def _parse_args():
    parser = argparse.ArgumentParser(description="apps_metadata kayıtlarını Play Store detaylarıyla zenginleştirir.")
    parser.add_argument("--collection", default=APPS_METADATA_COLLECTION,
                        help=f"Hedef koleksiyon (varsayılan: {APPS_METADATA_COLLECTION})")
    parser.add_argument("--fields", default=",".join(FIELDS),
                        help=f"Virgülle ayrılmış alanlar: {','.join(FIELDS)} (varsayılan: hepsi)")
    parser.add_argument("--overwrite", action="store_true",
                        help="Dolu alanları da yeniden çekip üzerine yazar.")
    parser.add_argument("--delay", type=float, default=0.5,
                        help="İstekler arası bekleme süresi (sn).")
    return parser.parse_args()


if __name__ == "__main__":
    args = _parse_args()
    enrich_app_metadata(
        collection_name=args.collection,
        fields=[f.strip() for f in args.fields.split(",") if f.strip()],
        overwrite=args.overwrite,
        delay_seconds=args.delay,
    )
