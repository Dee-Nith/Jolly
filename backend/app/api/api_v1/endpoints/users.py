"""
User management endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Any, List

from app.core.database import get_db
from app.core.exceptions import NotFoundError, ValidationError
from app.schemas.user import UserResponse, UserUpdate, UserPreferences
from app.services.user_service import UserService
from app.services.auth_service import AuthService
from app.models.user import User

# Create service instances
auth_service = AuthService()
user_service = UserService()

router = APIRouter()


def get_current_user_dependency(
    current_user: dict = Depends(auth_service.get_current_user), 
    db: Session = Depends(get_db)
) -> User:
    """Get current user dependency"""
    return user_service.get_current_user(current_user, db)


@router.get("/me", response_model=UserResponse)
async def get_current_user(
    current_user: User = Depends(get_current_user_dependency)
) -> Any:
    """
    Get current user profile
    """
    return current_user


@router.put("/me", response_model=UserResponse)
async def update_current_user(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Update current user profile
    """
    updated_user = user_service.update_user(db, current_user.id, user_update)
    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")
    return updated_user


@router.get("/me/preferences", response_model=UserPreferences)
async def get_user_preferences(
    current_user: User = Depends(get_current_user_dependency)
) -> Any:
    """
    Get user preferences
    """
    # For now, return default preferences
    return UserPreferences()


@router.put("/me/preferences", response_model=UserPreferences)
async def update_user_preferences(
    preferences: UserPreferences,
    current_user: User = Depends(get_current_user_dependency)
) -> Any:
    """
    Update user preferences
    """
    # For now, just return the preferences as-is
    return preferences


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(
    user_id: int,
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get user by ID (public profile)
    """
    user = user_service.get_user(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@router.delete("/me")
async def delete_current_user(
    current_user: User = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Delete current user account
    """
    success = user_service.delete_user(db, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User account deleted successfully"}