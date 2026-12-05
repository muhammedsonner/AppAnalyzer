import os
import sys
import pandas as pd

# backend/ klasörünü path'e ekle (data/review_pipeline/... -> 3 seviye yukarı)
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from config import DATASETS_DIR, log_operation
from data.database.db_manager import db_manager


def create_new_collections():
    TARGET_COLLECTION = "apps_metadata"
    APPS_PATH = os.path.join(DATASETS_DIR, "web_showcase.parquet")

    if not db_manager.is_connected():
        log_operation("HATA: MongoDB'ye bağlanılamadı")
        return
        
    web_apps = pd.read_parquet(APPS_PATH, columns=['app_id'])
    web_apps_ids = web_apps['app_id'].dropna().unique().tolist()

    print(f"web_showcase tekil uygulama sayısı: {len(web_apps_ids)}")

    query = {"app_id": {"$in": web_apps_ids}}

    db_manager.db["apps_metadata"].aggregate([
      {"$match": query},
      {"$out": "web_apps_metadata"}
    ])

    db_manager.db['raw_reviews'].aggregate([
      {"$match": query},
      {"$out": "web_apps_raw_reviews"}
    ])


if __name__ == "__main__":
    create_new_collections()
