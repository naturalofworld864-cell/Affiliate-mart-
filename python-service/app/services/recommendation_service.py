from bson import ObjectId
from app.config import get_db


def get_recommendations(product_id: str, limit: int = 6):
    """
    Generate product recommendations based on:
    1. Same category products
    2. Similar price range
    3. Popularity (clicks + rating)

    This is a rule-based recommendation system that can be extended
    with ML models (collaborative filtering, content-based, etc.).
    """
    db = get_db()

    try:
        source = db.products.find_one({"_id": ObjectId(product_id), "isActive": True})
    except Exception:
        return []

    if not source:
        return []

    price = source.get("price", 0)
    price_min = price * 0.5
    price_max = price * 2.0

    # Find candidates: same category OR similar price, exclude source product
    candidates = list(
        db.products.find(
            {
                "_id": {"$ne": source["_id"]},
                "isActive": True,
                "$or": [
                    {"category": source.get("category")},
                    {"price": {"$gte": price_min, "$lte": price_max}},
                ],
            }
        ).limit(50)
    )

    scored = []
    source_tags = set(source.get("tags", []))

    for c in candidates:
        score = 0.0
        reasons = []

        # Category match
        if c.get("category") == source.get("category"):
            score += 3.0
            reasons.append("same category")

        # Price similarity (closer price = higher score)
        if price > 0:
            price_diff = abs(c.get("price", 0) - price) / price
            price_score = max(0, 2.0 - price_diff * 2)
            score += price_score
            if price_score > 1:
                reasons.append("similar price")

        # Tag overlap
        c_tags = set(c.get("tags", []))
        overlap = len(source_tags & c_tags)
        if overlap > 0:
            score += overlap * 0.5
            reasons.append(f"{overlap} shared tags")

        # Popularity boost
        clicks = c.get("clicks", 0)
        if clicks > 10:
            score += 1.0
            reasons.append("popular")

        # Rating boost
        rating = c.get("averageRating", 0)
        if rating >= 4:
            score += 1.0
            reasons.append("highly rated")

        # Featured boost
        if c.get("isFeatured"):
            score += 0.5

        scored.append(
            {
                "product_id": str(c["_id"]),
                "name": c.get("name", ""),
                "slug": c.get("slug", ""),
                "price": c.get("price", 0),
                "category": c.get("category", ""),
                "image": c.get("images", [""])[0] if c.get("images") else "",
                "rating": c.get("averageRating", 0),
                "score": round(score, 2),
                "reason": ", ".join(reasons) if reasons else "related product",
            }
        )

    # Sort by score descending, return top N
    scored.sort(key=lambda x: x["score"], reverse=True)
    return scored[:limit]


def get_trending_products(days: int = 7, limit: int = 10):
    """Get trending products based on recent click velocity."""
    db = get_db()
    from datetime import datetime, timedelta

    start_date = datetime.utcnow() - timedelta(days=days)

    pipeline = [
        {"$match": {"createdAt": {"$gte": start_date}}},
        {
            "$group": {
                "_id": "$product",
                "recent_clicks": {"$sum": 1},
            }
        },
        {"$sort": {"recent_clicks": -1}},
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
            "price": r["product_info"].get("price", 0),
            "image": (
                r["product_info"].get("images", [""])[0]
                if r["product_info"].get("images")
                else ""
            ),
            "recent_clicks": r["recent_clicks"],
        }
        for r in results
    ]
