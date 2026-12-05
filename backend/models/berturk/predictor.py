"""
BERTurk tabanlı duygu analizi çıkarım (inference) modülü.

Model ağırlıkları, kalibrasyon ayarları ve tokenizer ilk tahmin çağrısında bir kez yüklenir.
"""
import json
from functools import lru_cache
from pathlib import Path

import torch
from transformers import AutoConfig, AutoModelForSequenceClassification, AutoTokenizer

BERTURK_DIR = Path(__file__).resolve().parent
META_DIR = BERTURK_DIR / "berturk_meta"
WEIGHTS_PATH = BERTURK_DIR / "best_berturk.pt"
CALIB_PATH = BERTURK_DIR / "calibration.json"


def get_device() -> str:
    return "cuda" if torch.cuda.is_available() else "cpu"


@lru_cache(maxsize=1)
def _load_resources():
    device = get_device()

    with open(CALIB_PATH, "r", encoding="utf-8") as f:
        calib = json.load(f)

    tokenizer = AutoTokenizer.from_pretrained(META_DIR, local_files_only=True)
    config = AutoConfig.from_pretrained(META_DIR, num_labels=3, local_files_only=True)

    model = AutoModelForSequenceClassification.from_config(config)
    model.load_state_dict(torch.load(WEIGHTS_PATH, map_location=device, weights_only=True))
    model.to(device).eval()

    bias = torch.tensor(calib["bias_vector"], dtype=torch.float32, device=device)
    return device, calib, tokenizer, model, bias


def predict(review: str) -> dict:
    """Verilen yorum metni için BERTurk duygu tahmini ve sınıf olasılıklarını döndürür."""
    device, calib, tokenizer, model, bias = _load_resources()
    enc = tokenizer(review, max_length=calib["max_len"], truncation=True, return_tensors="pt").to(device)

    with torch.no_grad():
        logits = model(**enc).logits[0] + bias
        probs = torch.softmax(logits, dim=0).cpu().tolist()

    pred_idx = int(torch.argmax(logits))
    pred_label = calib["id2label"][str(pred_idx)]

    return {
        "prediction": pred_label,
        "confidence": round(probs[pred_idx], 4),
        "scores": {calib["id2label"][str(i)]: round(p, 4) for i, p in enumerate(probs)},
    }
