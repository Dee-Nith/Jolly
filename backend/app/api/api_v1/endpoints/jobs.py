"""
Job management endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import Any, List, Optional

from app.core.database import get_db
from app.core.exceptions import NotFoundError, ValidationError
from app.schemas.job import (
    JobResponse,
    JobCreate,
    JobUpdate,
    JobSearch,
    JobMatch,
    ApplicationResponse,
    ApplicationCreate,
    ApplicationUpdate,
)
from app.services.job_service import JobService
from app.services.application_service import ApplicationService
from app.services.auth_service import AuthService

router = APIRouter()

# Create service instances
job_service = JobService()
application_service = ApplicationService()
auth_service = AuthService()


def get_current_user_dependency(
    current_user: dict = Depends(auth_service.get_current_user), 
    db: Session = Depends(get_db)
):
    """Get current user dependency"""
    return current_user


@router.get("/", response_model=List[JobResponse])
async def search_jobs(
    search_params: JobSearch = Depends(),
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Search jobs
    """
    jobs = job_service.search_jobs(db, search_params)
    return jobs


@router.get("/{job_id}", response_model=JobResponse)
async def get_job(
    job_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get job by ID
    """
    job = job_service.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.post("/", response_model=JobResponse)
async def create_job(
    job: JobCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Create a new job posting
    """
    # In a real implementation, you might want to check if user is authorized to create jobs
    new_job = job_service.create_job(db, job)
    return new_job


@router.put("/{job_id}", response_model=JobResponse)
async def update_job(
    job_id: int,
    job_update: JobUpdate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Update job posting
    """
    updated_job = job_service.update_job(db, job_id, job_update)
    if not updated_job:
        raise HTTPException(status_code=404, detail="Job not found")
    return updated_job


@router.delete("/{job_id}")
async def delete_job(
    job_id: int,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Delete job posting
    """
    success = job_service.delete_job(db, job_id)
    if not success:
        raise HTTPException(status_code=404, detail="Job not found")
    return {"message": "Job deleted successfully"}


@router.post("/{job_id}/apply", response_model=ApplicationResponse)
async def apply_to_job(
    job_id: int,
    application: ApplicationCreate,
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Apply to a job
    """
    # Verify job exists
    job = job_service.get_job(db, job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Create application
    new_application = application_service.create_application(
        db, application, current_user["id"]
    )
    return new_application


@router.get("/applications/my", response_model=List[ApplicationResponse])
async def get_my_applications(
    current_user: dict = Depends(get_current_user_dependency),
    db: Session = Depends(get_db)
) -> Any:
    """
    Get current user's applications
    """
    applications = application_service.get_user_applications(db, current_user["id"])
    return applications


@router.put("/applications/{application_id}", response_model=ApplicationResponse)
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


@router.delete("/applications/{application_id}")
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