# AppAnalyzer

Google Play uygulama yorumlarını ve metadata bilgilerini toplayan, BERTurk tabanlı duygu analizi ile özetleyen ve React + FastAPI arayüzünde sunan analiz platformu.

## Proje Yapısı

```text
AppAnalyzer/
├── backend/
│   ├── api/                 # FastAPI servisi ve Pydantic şemaları
│   ├── data/
│   │   ├── database/        # MongoDB bağlantısı ve CRUD işlemleri (db_manager.py)
│   │   ├── datasets/        # Eğitim/test parquet veri setleri, classic_models/ ve raw_data/
│   │   └── review_pipeline/ # Yorum çekme -> temizleme -> modele hazırlama hattı
│   ├── models/
│   │   ├── berturk/         # Aktif BERTurk modeli ve çıkarım kodu (predictor.py)
│   │   └── classic_models/  # Eski TF-IDF + sklearn modelleri (.pkl) ve eğitim defteri
│   ├── scrapers/            # Play Store / App Store veri çekicileri
│   ├── scripts/             # Yardımcı CLI scriptleri (metadata zenginleştirme, test, export vb.)
│   ├── mql/                 # MongoDB sorgu örnekleri
│   ├── config.py            # Ortam ayarları ve dizin yolları
│   ├── main.py              # Toplu yorum çekme akışı
│   └── requirements.txt     # Python bağımlılıkları
├── frontend/                # React + Vite + Tailwind CSS arayüzü
└── docs/                    # Mimari dokümantasyon ve gelişme raporları
```

## Kurulum ve Çalıştırma

### 1. Ortam Değişkenleri
Kök dizindeki `.env.example` dosyasını `.env` olarak kopyalayıp `MONGO_URI` ve `DB_NAME` değerlerini düzenleyin.

### 2. Backend (FastAPI)
```bash
cd backend
.\venv\Scripts\activate          # veya python -m venv venv && pip install -r requirements.txt
uvicorn api.main:app --reload
```

### 3. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```

### 4. Yardımcı Scriptler (`backend` klasöründen)
```bash
python scripts/check_db_connection.py     # MongoDB bağlantı ve kayıt kontrolü
python scripts/enrich_app_metadata.py     # Eksik puan, ücret, kategori (EN) ve logo çekme
python scripts/test_berturk.py            # BERTurk modelini örnek yorumlarla deneme
python scripts/predict_classic_models.py  # Eski klasik modelleri karşılaştırma
python scripts/check_dataset_splits.py    # Parquet veri seti kesişimlerini kontrol etme
```
