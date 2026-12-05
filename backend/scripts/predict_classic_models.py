"""
Klasik (TF-IDF + scikit-learn) duygu analizi modellerini tek yerden denemek için script.

Eskiden backend kökünde duran üç ayrı dosyanın yerini alır:
    dengeli_deneme.py        -> logreg_balanced
    dengesiz_deneme.py       -> logreg_imbalanced
    dengeli_bayes_deneme.py  -> nb_balanced

Kullanım (backend klasöründen):
    python scripts/predict_classic_models.py                          # tüm modeller, interaktif
    python scripts/predict_classic_models.py --model nb_balanced      # tek model, interaktif
    python scripts/predict_classic_models.py --text "Harika uygulama"  # tek seferlik tahmin
"""
import argparse
import warnings
from functools import lru_cache
from pathlib import Path

import joblib

warnings.filterwarnings("ignore")

MODELS_DIR = Path(__file__).resolve().parent.parent / "models" / "classic_models"

# Model anahtarı -> (açıklama, model dosyası, TF-IDF vectorizer dosyası)
MODELS = {
    "logreg_balanced": (
        "Lojistik Regresyon - Dengeli veri (172k)",
        "logistic_model_172k.pkl",
        "tfidf_vectorizer_172k.pkl",
    ),
    "logreg_imbalanced": (
        "Lojistik Regresyon - Dengesiz/Ağırlıklı veri",
        "logistic_model_imbalanced.pkl",
        "tfidf_vectorizer_imbalanced.pkl",
    ),
    "nb_balanced": (
        "Naive Bayes - Dengeli veri (172k)",
        "naive_bayes_model_172k.pkl",
        "tfidf_vectorizer_172k.pkl",
    ),
}


@lru_cache(maxsize=None)
def _load(file_name: str):
    """Pickle dosyalarını bir kez yükler (aynı vectorizer'ı kullanan modeller paylaşır)."""
    return joblib.load(MODELS_DIR / file_name)


def predict(review: str, model_key: str):
    """Verilen yorum için seçilen modelin tahmin ettiği etiketi döndürür."""
    _, model_file, vectorizer_file = MODELS[model_key]
    model = _load(model_file)
    tfidf = _load(vectorizer_file)

    vectorized_review = tfidf.transform([review.lower()])
    return model.predict(vectorized_review)[0]


def print_predictions(review: str, model_keys: list):
    for key in model_keys:
        label = MODELS[key][0]
        print(f"  [{key:<17}] {label:<45} -> {predict(review, key)}")


def _parse_args():
    parser = argparse.ArgumentParser(description="Klasik duygu analizi modellerini dener.")
    parser.add_argument("--model", default="all", choices=["all", *MODELS],
                        help="Denenecek model (varsayılan: all => hepsini karşılaştırır).")
    parser.add_argument("--text", help="Tek seferlik tahmin için yorum. Verilmezse interaktif mod açılır.")
    return parser.parse_args()


if __name__ == "__main__":
    args = _parse_args()
    model_keys = list(MODELS) if args.model == "all" else [args.model]

    if args.text:
        print_predictions(args.text, model_keys)
    else:
        print(f"Modeller: {', '.join(model_keys)}  (çıkmak için boş satır / Ctrl+C)")
        try:
            while True:
                review = input("\nYorum giriniz: ").strip()
                if not review:
                    break
                print_predictions(review, model_keys)
        except (KeyboardInterrupt, EOFError):
            pass
