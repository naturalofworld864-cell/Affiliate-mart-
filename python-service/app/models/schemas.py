from pydantic import BaseModel
from typing import Optional


class PerformanceQuery(BaseModel):
    days: int = 30
    group_by: str = "day"


class RecommendationResponse(BaseModel):
    product_id: str
    name: str
    slug: str
    score: float
    reason: str


class AnalyticsSummary(BaseModel):
    total_clicks: int
    total_conversions: int
    conversion_rate: float
    total_revenue: float
    avg_order_value: float


class TrendPoint(BaseModel):
    date: str
    clicks: int
    conversions: int
    revenue: float
