# Veritabanı bağlantı ayarları
# Not: Veritabanı bağlantısı daha sonra yapılandırılacaktır.

import os
import time
from dotenv import load_dotenv

# Proje Kök Dizini
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# En dıştaki (AppAnalyzer/) .env dosyasını yükle
load_dotenv(os.path.join(os.path.dirname(BASE_DIR), ".env"))

# MongoDB Connection String ve veritabanı adı (.env'den okunur, yoksa varsayılan)
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "AppAnalyzerDB")

DATA_DIR = os.path.join(BASE_DIR, "data")
DATASETS_DIR = os.path.join(DATA_DIR, "datasets")
RAW_DATA_DIR = os.path.join(DATASETS_DIR, "raw_data")
APPS_LIST_DIR = os.path.join(BASE_DIR, "apps_to_scrape")
LOGS_DIR = os.path.join(BASE_DIR, "logs")

# Collection isimleri
APPS_METADATA_COLLECTION = "apps_metadata"
RAW_REVIEW_COLLECTION = "raw_reviews"

# Web Application Collection isimleri
WEB_APPS_METADATA_COLLECTION = "web_apps_metadata"
WEB_APPS_RAW_REVIEWS_COLLECTION = "web_apps_raw_reviews"

# Klasörler yoksa oluştur
for _dir in (RAW_DATA_DIR, APPS_LIST_DIR, LOGS_DIR):
    os.makedirs(_dir, exist_ok=True)


def log_operation(message: str, log_filename: str = "operation_history.log"):
    """Yapılan işlemleri log dosyasına ve ekrana tarih damgasıyla yazar."""
    log_path = os.path.join(LOGS_DIR, log_filename)
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    log_text = f"[{timestamp}] {message}"

    with open(log_path, "a", encoding="utf-8") as f:
        f.write(log_text + "\n")
    print(log_text, flush=True)
