"""
Job schemas
"""

from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class JobBase(BaseModel):
    """Base job schema"""
    title: str
    company: str
    location: str
    description: str
    requirements: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None


class JobCreate(JobBase):
    """Job creation schema"""
    pass


class JobUpdate(BaseModel):
    """Job update schema"""
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    is_active: Optional[bool] = None


class JobResponse(JobBase):
    """Job response schema"""
    id: int
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True


class JobSearch(BaseModel):
    """Job search parameters"""
    query: Optional[str] = None
    location: Optional[str] = None
    company: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    page: int = 1
    limit: int = 20


class JobMatch(BaseModel):
    """Job match schema"""
    job: JobResponse
    match_score: float
    reasons: List[str]


class ApplicationBase(BaseModel):
    """Base application schema"""
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None


class ApplicationCreate(ApplicationBase):
    """Application creation schema"""
    job_id: int


class ApplicationUpdate(ApplicationBase):
    """Application update schema"""
    status: Optional[str] = None


class ApplicationResponse(ApplicationBase):
    """Application response schema"""
    id: int
    user_id: int
    job_id: int
    status: str
    applied_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True
