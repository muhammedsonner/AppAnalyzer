"""
Aktif BERTurk duygu analizi modelini örnek yorumlarla test etmek için script.

Kullanım (backend klasöründen):
    python scripts/test_berturk.py
    python scripts/test_berturk.py --text "Uygulama çok güzel ama biraz kasıyor"
"""
import argparse
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from models.berturk.predictor import get_device, predict

SAMPLE_REVIEWS = [
    "Uygulama genel olarak idare eder, temel işleri görüyor ama arayüzü biraz eski kalmış.",
    "Fena değil, ne çok iyi ne çok kötü, günlük kullanım için yeterli.",
    "Tasarımı güzel fakat reklam sayısı biraz fazla, azaltılırsa 5 yıldız veririm.",
    "Yeni indirdim, şimdilik normal çalışıyor. Biraz daha kullanıp yorumu güncelleyeceğim.",
    "Özellikleri fena değil ama karanlık mod eklenirse çok daha kullanışlı olur.",
    "Hızı orta seviyede, bazen hafif takılmalar oluyor ama yine de işimi görüyor.",
    "Beklediğim kadar detaylı değilmiş, standart bir uygulama.",
    "Güncellemeden sonra bazı menülerin yeri değişmiş, alışmak zaman alacak ama çalışıyor.",
    "Ücretsiz sürümü kısıtlı, pro sürümü pahalı. Yine de temel ihtiyaçlar için kullanılabilir.",
    "Eksikleri var ama geliştirilmeye açık, şimdilik 3 yıldız veriyorum.",
]


def _print_result(review: str):
    sonuc = predict(review)
    skorlar = " | ".join(f"{k}: %{v * 100:.1f}" for k, v in sonuc["scores"].items())
    print(f"[{sonuc['prediction'].upper():<8} - %{sonuc['confidence'] * 100:4.1f}] {review}")
    print(f"  Detay -> {skorlar}\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="BERTurk duygu analizi modelini test eder.")
    parser.add_argument("--text", help="Tek seferlik test yorumu. Verilmezse örnek nötr yorumlar denenir.")
    args = parser.parse_args()

    print(f"BERTurk yükleniyor (cihaz: {get_device()})...\n")
    if args.text:
        _print_result(args.text)
    else:
        for yorum in SAMPLE_REVIEWS:
            _print_result(yorum)
