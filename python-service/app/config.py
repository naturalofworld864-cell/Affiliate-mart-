import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/affiliate_platform")
PORT = int(os.getenv("PORT", "8000"))
NODE_BACKEND_URL = os.getenv("NODE_BACKEND_URL", "http://localhost:5000")

_client = None
_db = None


def get_db():
    """Get MongoDB database connection (lazy singleton)."""
    global _client, _db
    if _db is None:
        _client = MongoClient(MONGODB_URI)
        db_name = MONGODB_URI.rsplit("/", 1)[-1].split("?")[0]
        _db = _client[db_name]
    return _db
