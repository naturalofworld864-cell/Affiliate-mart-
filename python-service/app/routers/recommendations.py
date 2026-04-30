from fastapi import APIRouter, Query
from app.services.recommendation_service import (
    get_recommendations,
    get_trending_products,
)

router = APIRouter(prefix="/api/recommendations", tags=["Recommendations"])


@router.get("/{product_id}")
def recommendations(product_id: str, limit: int = Query(default=6, ge=1, le=20)):
    """Get product recommendations based on similarity scoring."""
    data = get_recommendations(product_id, limit)
    return {"recommendations": data}


@router.get("/trending/products")
def trending(
    days: int = Query(default=7, ge=1, le=90),
    limit: int = Query(default=10, ge=1, le=50),
):
    """Get trending products based on recent click velocity."""
    data = get_trending_products(days, limit)
    return {"trending": data}
