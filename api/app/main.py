from fastapi import FastAPI
from app.api import routes_extract, health_check


app = FastAPI(
  title="Web2Markdown API",
  version="1.0.0",
  description="Extract webpage content and return as Markdown"
)

# Register routes
app.include_router(routes_extract.router, prefix="/api", tags=["extract"])
app.include_router(health_check.router, prefix="/api", tags=["health"])
