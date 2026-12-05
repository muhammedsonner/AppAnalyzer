"""
MongoDB bağlantısını ve koleksiyonlardaki kayıt sayılarını kontrol eder.
Bağlantı bilgileri .env / config.py üzerinden okunur.

Kullanım (backend klasöründen):
    python scripts/check_db_connection.py
"""
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import config
from data.database.db_manager import db_manager


def check_db_connection():
    if not db_manager.is_connected():
        print(f"[HATA] MongoDB'ye bağlanılamadı: {config.MONGO_URI}")
        return False

    print(f"[OK] Bağlantı başarılı -> {config.MONGO_URI} / {config.DB_NAME}")
    for name in sorted(db_manager.db.list_collection_names()):
        print(f"  - {name}: {db_manager.db[name].estimated_document_count()} kayıt")
    return True


if __name__ == "__main__":
    check_db_connection()
