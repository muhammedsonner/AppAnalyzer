from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import applications

app = FastAPI(title="AppAnalyzer API")

app.include_router(applications.router, prefix="/api")

origins = ["http://localhost:5173", "http://127.0.0.1:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/api/health")
def health():
    return {"status": "ok"}