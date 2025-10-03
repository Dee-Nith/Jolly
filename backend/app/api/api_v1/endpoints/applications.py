"""
Application management endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Any, List

from app.core.database import get_db
from app.schemas.job import ApplicationResponse, ApplicationCreate, ApplicationUpdate
from app.services.application_service import ApplicationService
from app.services.auth_service import AuthService

router = APIRouter()

# Create service instances
application_service = ApplicationService()
auth_service = AuthService()


def get_current_user_dependency(
    current_user: dict = Depends(auth_service.get_current_user), 
    db: Session = Depends(get_db)
):
    """Get current user dependency"""
    return current_user


@router.get("/", response_model=List[ApplicationResponse])
async def get_applications(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get all applications for current user
    """
    applications = application_service.get_user_applications(db, current_user["id"])
    return applications


@router.get("/{application_id}", response_model=ApplicationResponse)
async def get_application(
    application_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get application by ID
    """
    application = application_service.get_application(db, application_id)
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    return application


@router.post("/", response_model=ApplicationResponse)
async def create_application(
    application: ApplicationCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Create a new application
    """
    new_application = application_service.create_application(
        db, application, current_user["id"]
    )
    return new_application


@router.put("/{application_id}", response_model=ApplicationResponse)
async def update_application(
    application_id: int,
    application_update: ApplicationUpdate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Update application
    """
    updated_application = application_service.update_application(
        db, application_id, application_update
    )
    if not updated_application:
        raise HTTPException(status_code=404, detail="Application not found")
    return updated_application


@router.delete("/{application_id}")
async def delete_application(
    application_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Delete application
    """
    success = application_service.delete_application(db, application_id)
    if not success:
        raise HTTPException(status_code=404, detail="Application not found")
    return {"message": "Application deleted successfully"}