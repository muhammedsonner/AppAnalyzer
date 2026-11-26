import os
import sys
import time
from google_play_scraper import app as gp_app
from google_play_scraper.exceptions import NotFoundError

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import log_operation
from data_pipeline.db_manager import db_manager


def scrape_playstore_rating_and_price(
    collection_name: str = "apps_metadata",
    overwrite: bool = False,
    delay_seconds: float = 0.5,
):
    """
    apps_metadata koleksiyonundaki PlayStore uygulamalarının puanını (app_rating)
    ve ücretsiz olup olmadığını (is_free) google_play_scraper ile çeker ve günceller.
    """
    if not db_manager.is_connected():
        log_operation("[DETAY] HATA: MongoDB bağlantısı kurulamadı.")
        return

    collection = db_manager.db[collection_name]

    query = {"platform": "PlayStore"}
    if not overwrite:
        query["$or"] = [
            {"app_rating": {"$exists": False}},
            {"app_rating": None},
            {"is_free": {"$exists": False}},
            {"is_free": None},
        ]

    apps = list(collection.find(query, {"_id": 0, "app_id": 1, "name": 1, "lang": 1}))

    if not apps:
        log_operation(f"[DETAY] '{collection_name}' içinde güncellenecek PlayStore uygulaması bulunamadı.")
        return

    log_operation(f"[DETAY] Toplam {len(apps)} uygulama için puan ve fiyat çekme işlemi BAŞLADI.")

    updated = 0
    failed = 0

    for item in apps:
        app_id = item.get("app_id")
        name = item.get("name", app_id)
        lang = item.get("lang", "tr")
        country = "us" if lang == "en" else lang

        if not app_id:
            continue

        try:
            details = gp_app(app_id, lang=lang, country=country)

            raw_score = details.get("score")
            app_rating = round(raw_score, 2) if isinstance(raw_score, (int, float)) else None

            free_val = details.get("free")
            if free_val is None and details.get("price") is not None:
                free_val = details.get("price") == 0

            update_fields = {}
            if app_rating is not None:
                update_fields["app_rating"] = app_rating
            if free_val is not None:
                update_fields["is_free"] = bool(free_val)

            if update_fields:
                collection.update_one(
                    {"app_id": app_id, "platform": "PlayStore"},
                    {"$set": update_fields},
                )
                updated += 1
                log_operation(
                    f"[DETAY][OK] {name} ({app_id}) -> "
                    f"app_rating={update_fields.get('app_rating')}, "
                    f"is_free={update_fields.get('is_free')}"
                )
            else:
                failed += 1
                log_operation(f"[DETAY][UYARI] {name} ({app_id}) için puan ve ücret bilgisi alınamadı.")

        except NotFoundError:
            failed += 1
            log_operation(f"[DETAY][BULUNAMADI] {name} ({app_id}) Play Store'da bulunamadı.")
        except Exception as e:
            failed += 1
            log_operation(f"[DETAY][HATA] {name} ({app_id}) işlenirken hata: {e}")

        time.sleep(delay_seconds)

    log_operation(f"[DETAY] İşlem TAMAMLANDI -> Güncellenen: {updated}, Başarısız/Atlanan: {failed}")


if __name__ == "__main__":
    scrape_playstore_rating_and_price(collection_name="apps_metadata_en", overwrite=False)
