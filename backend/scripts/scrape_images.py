import os
import sys
import time
from google_play_scraper import app as gp_app
from google_play_scraper.exceptions import NotFoundError

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import log_operation
from data_pipeline.db_manager import db_manager


def scrape_playstore_logos(
    collection_name: str = "apps_metadata",
    overwrite: bool = False,
    delay_seconds: float = 0.5,
):
    """
    apps_metadata koleksiyonundaki PlayStore uygulamalarının logo (icon) URL'lerini
    google_play_scraper ile çeker ve aynı koleksiyona 'icon_url' olarak kaydeder.
    """
    if not db_manager.is_connected():
        log_operation("[LOGO] HATA: MongoDB bağlantısı kurulamadı.")
        return

    collection = db_manager.db[collection_name]

    query = {"platform": "PlayStore"}
    if not overwrite:
        query["$or"] = [{"icon_url": {"$exists": False}}, {"icon_url": None}, {"icon_url": ""}]

    apps = list(collection.find(query, {"_id": 0, "app_id": 1, "name": 1, "lang": 1}))

    if not apps:
        log_operation(f"[LOGO] '{collection_name}' içinde logosu güncellenecek PlayStore uygulaması bulunamadı.")
        return

    log_operation(f"[LOGO] Toplam {len(apps)} uygulama için logo çekme işlemi BAŞLADI.")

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
            icon_url = details.get("icon")

            if icon_url:
                collection.update_one(
                    {"app_id": app_id, "platform": "PlayStore"},
                    {"$set": {"icon_url": icon_url}},
                )
                updated += 1
                log_operation(f"[LOGO][OK] {name} ({app_id}) -> logo kaydedildi.")
            else:
                failed += 1
                log_operation(f"[LOGO][UYARI] {name} ({app_id}) için 'icon' alanı boş döndü.")

        except NotFoundError:
            failed += 1
            log_operation(f"[LOGO][BULUNAMADI] {name} ({app_id}) Play Store'da bulunamadı.")
        except Exception as e:
            failed += 1
            log_operation(f"[LOGO][HATA] {name} ({app_id}) işlenirken hata: {e}")

        time.sleep(delay_seconds)

    log_operation(f"[LOGO] İşlem TAMAMLANDI -> Güncellenen: {updated}, Başarısız/Atlanan: {failed}")


if __name__ == "__main__":
    scrape_playstore_logos(collection_name="apps_metadata", overwrite=False)
