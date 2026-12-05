"""
Analiz edilecek yorumların işlendiği hat (pipeline).

Planlanan aşamalar:
    1. Çekme       : Yorumları kaynaktan / veritabanından alma
    2. Temizleme   : Gürültü, tekrar, boş ve geçersiz kayıtları ayıklama, metin normalizasyonu
    3. Hazırlama   : Modele (BERTurk) verilecek formata dönüştürme

Veritabanı erişimi için:
    from data.database.db_manager import db_manager
"""
