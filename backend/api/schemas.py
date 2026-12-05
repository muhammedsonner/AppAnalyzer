from pydantic import BaseModel
from typing import Literal

class AnalysisInfo(BaseModel):
    status: Literal["pending", "completed"] = "pending"

    overall_sentiment: str | None = None
    summary_text: str | None = None

class AppSummary(BaseModel):
    id: str
    name: str
    packageName: str
    platform: str = "PlayStore"
    icon: str | None = None
    rating: float | None = None
    reviewCount: int = 0
    isFree: bool = True
    analysis: AnalysisInfo

class AppDetail(AppSummary):
    pass

class ReviewOut(BaseModel):
    review_id: str
    text: str | None = None
    rating: int
    date: str

class ReviewPage(BaseModel):
    items: list[ReviewOut]
    total: int
    page: int
    limit: int  