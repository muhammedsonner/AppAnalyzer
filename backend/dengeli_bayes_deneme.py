import joblib
import warnings
from pathlib import Path

warnings.filterwarnings('ignore')

MODEL_DIR = Path(__file__).parent / "models"
model = joblib.load(MODEL_DIR / "naive_bayes_model_172k.pkl")
tfidf = joblib.load(MODEL_DIR / "tfidf_vectorizer_172k.pkl")


review = input("Dengeli model için yorum giriniz:")

vectorized_review = tfidf.transform([review.lower()])
predict = model.predict(vectorized_review)

print(f"\nTahmin:\n{predict}")