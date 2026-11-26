import joblib
import warnings
from pathlib import Path

warnings.filterwarnings('ignore')

MODEL_DIR = Path(__file__).parent / "models"
model = joblib.load(MODEL_DIR / "logistic_model_imbalanced.pkl")
tfidf = joblib.load(MODEL_DIR / "tfidf_vectorizer_imbalanced.pkl")


review = input("Dengesiz (Ağırlıklı) model için yorum giriniz:")

vectorized_review = tfidf.transform([review.lower()])
predict = model.predict(vectorized_review)[0]

print(f"\nTahmin:\n{predict}")
