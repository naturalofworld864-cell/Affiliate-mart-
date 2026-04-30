from datetime import datetime, timedelta
from bson import ObjectId
from app.config import get_db


def get_performance_data(days: int = 30):
    """Aggregate click/conversion performance data over a time period."""
    db = get_db()
    start_date = datetime.utcnow() - timedelta(days=days)

    pipeline = [
        {"$match": {"createdAt": {"$gte": start_date}}},
        {
            "$group": {
                "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$createdAt"}},
                "clicks": {"$sum": 1},
                "conversions": {"$sum": {"$cond": ["$converted", 1, 0]}},
                "revenue": {"$sum": {"$cond": ["$converted", "$commission", 0]}},
            }
        },
        {"$sort": {"_id": 1}},
    ]

    results = list(db.clicks.aggregate(pipeline))

    # Fill in missing dates
    date_map = {r["_id"]: r for r in results}
    filled = []
    current = start_date
    while current <= datetime.utcnow():
        date_str = current.strftime("%Y-%m-%d")
        if date_str in date_map:
            filled.append(
                {
                    "date": date_str,
                    "clicks": date_map[date_str]["clicks"],
                    "conversions": date_map[date_str]["conversions"],
                    "revenue": round(date_map[date_str]["revenue"], 2),
                }
            )
        else:
            filled.append(
                {"date": date_str, "clicks": 0, "conversions": 0, "revenue": 0}
            )
        current += timedelta(days=1)

    # Summary
    total_clicks = sum(d["clicks"] for d in filled)
    total_conversions = sum(d["conversions"] for d in filled)
    total_revenue = sum(d["revenue"] for d in filled)

    return {
        "summary": {
            "total_clicks": total_clicks,
            "total_conversions": total_conversions,
            "conversion_rate": (
                round((total_conversions / total_clicks) * 100, 2)
                if total_clicks > 0
                else 0
            ),
            "total_revenue": round(total_revenue, 2),
            "avg_order_value": (
                round(total_revenue / total_conversions, 2)
                if total_conversions > 0
                else 0
            ),
        },
        "daily_data": filled,
    }


def get_category_performance(days: int = 30):
    """Get performance broken down by product category."""
    db = get_db()
    start_date = datetime.utcnow() - timedelta(days=days)

    pipeline = [
        {"$match": {"createdAt": {"$gte": start_date}}},
        {
            "$lookup": {
                "from": "products",
                "localField": "product",
                "foreignField": "_id",
                "as": "product_info",
            }
        },
        {"$unwind": "$product_info"},
        {
            "$group": {
                "_id": "$product_info.category",
                "clicks": {"$sum": 1},
                "conversions": {"$sum": {"$cond": ["$converted", 1, 0]}},
                "revenue": {"$sum": {"$cond": ["$converted", "$commission", 0]}},
            }
        },
        {"$sort": {"clicks": -1}},
    ]

    results = list(db.clicks.aggregate(pipeline))
    return [
        {
            "category": r["_id"],
            "clicks": r["clicks"],
            "conversions": r["conversions"],
            "revenue": round(r["revenue"], 2),
            "conversion_rate": (
                round((r["conversions"] / r["clicks"]) * 100, 2)
                if r["clicks"] > 0
                else 0
            ),
        }
        for r in results
    ]


def get_top_products(days: int = 30, limit: int = 10):
    """Get top performing products by clicks."""
    db = get_db()
    start_date = datetime.utcnow() - timedelta(days=days)

    pipeline = [
        {"$match": {"createdAt": {"$gte": start_date}}},
        {
            "$group": {
                "_id": "$product",
                "clicks": {"$sum": 1},
                "conversions": {"$sum": {"$cond": ["$converted", 1, 0]}},
                "revenue": {"$sum": {"$cond": ["$converted", "$commission", 0]}},
            }
        },
        {"$sort": {"clicks": -1}},
        {"$limit": limit},
        {
            "$lookup": {
                "from": "products",
                "localField": "_id",
                "foreignField": "_id",
                "as": "product_info",
            }
        },
        {"$unwind": "$product_info"},
    ]

    results = list(db.clicks.aggregate(pipeline))
    return [
        {
            "product_id": str(r["_id"]),
            "name": r["product_info"]["name"],
            "slug": r["product_info"].get("slug", ""),
            "clicks": r["clicks"],
            "conversions": r["conversions"],
            "revenue": round(r["revenue"], 2),
        }
        for r in results
    ]
