from fastapi import APIRouter, HTTPException, Query
from data.database.db_manager import db_manager
from config import WEB_APPS_METADATA_COLLECTION, WEB_APPS_RAW_REVIEWS_COLLECTION
from api.schemas import AnalysisInfo, AppSummary, AppDetail, ReviewOut, ReviewPage

router = APIRouter(prefix="/applications", tags=["Applications"])

def _map_app_doc(doc: dict) -> dict:
    is_analyzed= bool(doc.get("is_analyzed", False))
    analysis = AnalysisInfo(
        status= "completed" if is_analyzed else "pending",
        overall_sentiment= doc.get("overall_sentiment"),
        summary_text= doc.get("summary_text"),
    )
    return {
        "id": doc["app_id"],
        "name": doc.get("name", doc["app_id"]),
        "packageName": doc["app_id"],
        "platform": doc.get("platform", "PlayStore"),
        "icon": doc.get("icon_url"),
        "rating": doc.get("app_rating"),
        "reviewCount": doc.get("review_count", 0),
        "isFree": doc.get("is_free", True),
        "analysis": analysis
    }


def _ensure_db():
    if not db_manager.is_connected():
        raise HTTPException(status_code=503, detail="Veritabanı bağlantısı yok")

# Popüler 6 uygulama gelecek
@router.get("", response_model=list[AppSummary])
def get_applications(
                    sort: str | None = Query(default=None), 
                    limit: int | None = Query(default=None, ge=1, le=500)
                    ):
    _ensure_db()
    meta_col = db_manager.db[WEB_APPS_METADATA_COLLECTION]

    cursor = meta_col.find({}, {"_id": 0})

    if sort == "popular":
        cursor = cursor.sort([("review_count", -1), ("app_rating", -1)])

    if limit is not None:
        cursor = cursor.limit(limit)

    return [_map_app_doc(doc) for doc in cursor]
    

# tek bir uygulamaya ait bilgileri getir
@router.get("/{app_id}", response_model=AppDetail)
def get_application_detail(app_id: str):
    _ensure_db()
    meta_col = db_manager.db[WEB_APPS_METADATA_COLLECTION]

    doc = meta_col.find_one({"app_id": app_id}, {"_id": 0})

    if not doc:
        raise HTTPException(status_code=404, detail="Uygulama bulunamadı")

    return _map_app_doc(doc)


@router.get("/{app_id}/reviews", response_model=ReviewPage)
def get_application_reviews(app_id: str, 
                            page: int = Query(default=1, ge=1), 
                            limit: int = Query(default=20, ge=1, le=100) ):
    _ensure_db()
    meta_col = db_manager.db[WEB_APPS_METADATA_COLLECTION]

    # önce uygulama var mı yok mu kontrol
    if not meta_col.find_one({"app_id": app_id}, {"_id": 0}):
        raise HTTPException(status_code=404, detail="Uygulama bulunamadı")

    reviews_col = db_manager.db[WEB_APPS_RAW_REVIEWS_COLLECTION]
    skip = (page - 1) * limit
    total = reviews_col.count_documents({"app_id": app_id})

    # ReviewOut' un beklediği 4 alanı seçiyoruz

    cursor = (
        reviews_col.find(
            {"app_id": app_id}, 
            {"_id": 0, "review_id": 1, "text": 1, "rating": 1, "date": 1}).sort("date", -1).skip(skip).limit(limit)
    )

    return {
        "items": list(cursor),
        "total": total,
        "page": page,
        "limit": limit
    }