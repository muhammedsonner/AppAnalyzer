"""
Aktif BERTurk duygu analizi modeli.

Kullanım:
    from models.berturk.predictor import predict
"""
from models.berturk.predictor import predict, get_device

__all__ = ["predict", "get_device"]
