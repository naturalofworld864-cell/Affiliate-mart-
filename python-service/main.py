from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import PORT
from app.routers import analytics, recommendations

app = FastAPI(
    title="Affiliate Platform Analytics",
    description="Python-based analytics, recommendations, and tracking service",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analytics.router)
app.include_router(recommendations.router)


@app.get("/health")
def health():
    return {"status": "ok", "service": "python-analytics"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=PORT, reload=True)
