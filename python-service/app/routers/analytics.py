from fastapi import APIRouter, Query
from app.services.analytics_service import (
    get_performance_data,
    get_category_performance,
    get_top_products,
)

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])


@router.get("/performance")
def performance(days: int = Query(default=30, ge=1, le=365)):
    """Get overall performance analytics with daily breakdown."""
    data = get_performance_data(days)
    return data


@router.get("/categories")
def categories(days: int = Query(default=30, ge=1, le=365)):
    """Get performance broken down by product category."""
    data = get_category_performance(days)
    return {"categories": data}


@router.get("/top-products")
def top_products(
    days: int = Query(default=30, ge=1, le=365),
    limit: int = Query(default=10, ge=1, le=50),
):
    """Get top performing products by clicks."""
    data = get_top_products(days, limit)
    return {"products": data}


@router.get("/trends")
def trends(days: int = Query(default=30, ge=1, le=365)):
    """Get trend data for charts."""
    data = get_performance_data(days)
    return {
        "trends": data["daily_data"],
        "summary": data["summary"],
    }
