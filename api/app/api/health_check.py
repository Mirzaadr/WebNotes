from fastapi import APIRouter, Depends, HTTPException, Request

router = APIRouter()

@router.get("/health")
def health():
    return {"status": "ok"}
