from fastapi import FastAPI
from .app.api import health_check, routes_extract


app = FastAPI(
  title="Web2Markdown API",
  version="1.0.0",
  description="Extract webpage content and return as Markdown",
  docs_url="/api/py/docs"
)

# Register routes
app.include_router(routes_extract.router, prefix="/api/py", tags=["extract"])
app.include_router(health_check.router, prefix="/api/py", tags=["health"])
