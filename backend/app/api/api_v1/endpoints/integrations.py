"""
Integration endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Any, List

from app.core.database import get_db
from app.services.auth_service import AuthService

router = APIRouter()

# Create service instances
auth_service = AuthService()


def get_current_user_dependency(
    current_user: dict = Depends(auth_service.get_current_user), 
    db: Session = Depends(get_db)
):
    """Get current user dependency"""
    return current_user


@router.get("/linkedin")
async def get_linkedin_integration(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get LinkedIn integration status
    """
    # Placeholder for LinkedIn integration
    return {"message": "LinkedIn integration feature coming soon"}


@router.post("/linkedin/connect")
async def connect_linkedin(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Connect LinkedIn account
    """
    # Placeholder for LinkedIn connection
    return {"message": "LinkedIn connection feature coming soon"}


@router.get("/github")
async def get_github_integration(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get GitHub integration status
    """
    # Placeholder for GitHub integration
    return {"message": "GitHub integration feature coming soon"}