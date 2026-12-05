"""
Parquet veri seti bölümlerindeki (train / val / test / web_showcase) uygulama sayılarını
ve web vitrini ile diğer bölümler arasındaki kesişimleri kontrol eder.

Kullanım (backend klasöründen):
    python scripts/check_dataset_splits.py
"""
import os
import sys
from pathlib import Path

import pandas as pd

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from config import DATASETS_DIR


def check_dataset_splits():
    datasets_dir = Path(DATASETS_DIR)

    splits = {
        "train": set(pd.read_parquet(datasets_dir / "train.parquet", columns=["app_id"])["app_id"]),
        "val": set(pd.read_parquet(datasets_dir / "val.parquet", columns=["app_id"])["app_id"]),
        "test": set(pd.read_parquet(datasets_dir / "test.parquet", columns=["app_id"])["app_id"]),
        "web": set(pd.read_parquet(datasets_dir / "web_showcase.parquet", columns=["app_id"])["app_id"]),
        "splits": set(pd.read_parquet(datasets_dir / "apps_metadata_splits.parquet", columns=["app_id"])["app_id"]),
    }

    for ad, kume in splits.items():
        print(f"{ad:<6}: {len(kume)} benzersiz uygulama")

    print("\nWeb vitrini kesişimleri:")
    for hedef in ["train", "val", "test"]:
        print(f"  web ∩ {hedef:<5} = {len(splits['web'] & splits[hedef])}")


if __name__ == "__main__":
    check_dataset_splits()
