from fastapi import APIRouter, Depends, HTTPException
import requests
from app.core.security import verify_api_key
from app.core.extractor_heur import HeuristicExtractor

router = APIRouter()
extractor = HeuristicExtractor()


@router.post("/extract")
def extract_markdown(payload: dict, auth=Depends(verify_api_key)):
    url = payload.get("url")
    if not url:
        raise HTTPException(status_code=400, detail="URL required")

    try:
        resp = requests.get(url, timeout=10)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Request failed: {str(e)}")
    
    if resp.status_code != 200:
        raise HTTPException(status_code=500, detail="Failed to fetch page")

    markdown = extractor.extract(resp.text)

    return {"url": url, "markdown": markdown.strip()}
