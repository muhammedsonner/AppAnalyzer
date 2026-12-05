"""
APPS_TO_SCRAPE listesindeki paket adlarının resmi isimlerini Play Store'dan doğrular
ve temiz listeyi apps_to_scrape/<OUTPUT_FILE> dosyasına yazar (main.py bu dosyayı okur).

Kullanım (backend klasöründen):
    python scripts/build_app_list.py
"""
import json
import os
import sys
import time

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from google_play_scraper import app

# --- AYARLAR -------------------------------------------------------------
APPS_TO_SCRAPE = [
    {
        "name": "",
        "playstore_id": ""
    }
]
LANG = "tr"
COUNTRY = "tr"
OUTPUT_FILE = "apps_tr.json"
# -------------------------------------------------------------------------


def build_app_list():
    cleaned_apps = []

    for item in APPS_TO_SCRAPE:
        package_name = (item.get("playstore_id") or "").strip()

        # Boş bırakılan uygulamaları atla
        if not package_name:
            continue

        item = item.copy()
        old_name = item.get("name", "")

        try:
            details = app(package_name, lang=LANG, country=COUNTRY)
            official_name = details.get("title")

            if official_name:
                item["name"] = official_name
                print(f"{old_name} -> {official_name}")
            else:
                print(f"İsim alınamadı: {package_name}")

        except Exception as e:
            # Hata durumunda eski ismi koru
            print(f"HATA: {package_name} | {e}")

        cleaned_apps.append(item)
        time.sleep(0.5)

    output_path = os.path.join(config.APPS_LIST_DIR, OUTPUT_FILE)
    with open(output_path, "w", encoding="utf-8") as file:
        json.dump(cleaned_apps, file, ensure_ascii=False, indent=4)

    print(f"\nToplam uygulama: {len(cleaned_apps)}")
    print(f"Temiz liste {output_path} dosyasına kaydedildi.")


if __name__ == "__main__":
    build_app_list()
