"""
Shared job types for Jolyo
"""

from typing import Optional, List, Dict, Any, Union
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field, HttpUrl


class JobType(str, Enum):
    """Job types"""
    FULL_TIME = "full_time"
    PART_TIME = "part_time"
    CONTRACT = "contract"
    INTERNSHIP = "internship"
    FREELANCE = "freelance"
    TEMPORARY = "temporary"


class WorkMode(str, Enum):
    """Work modes"""
    REMOTE = "remote"
    ONSITE = "onsite"
    HYBRID = "hybrid"


class ExperienceLevel(str, Enum):
    """Experience levels"""
    ENTRY = "entry"
    JUNIOR = "junior"
    MID = "mid"
    SENIOR = "senior"
    LEAD = "lead"
    PRINCIPAL = "principal"
    EXECUTIVE = "executive"


class JobStatus(str, Enum):
    """Job status"""
    ACTIVE = "active"
    INACTIVE = "inactive"
    CLOSED = "closed"
    DRAFT = "draft"
    EXPIRED = "expired"


class ApplicationStatus(str, Enum):
    """Application status"""
    DRAFT = "draft"
    SUBMITTED = "submitted"
    UNDER_REVIEW = "under_review"
    SHORTLISTED = "shortlisted"
    INTERVIEW_SCHEDULED = "interview_scheduled"
    INTERVIEW_COMPLETED = "interview_completed"
    OFFERED = "offered"
    REJECTED = "rejected"
    WITHDRAWN = "withdrawn"
    EXPIRED = "expired"


class JobBase(BaseModel):
    """Base job model"""
    title: str = Field(..., min_length=1, max_length=200)
    company: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., min_length=100, max_length=10000)
    requirements: List[str] = []
    responsibilities: List[str] = []
    benefits: List[str] = []
    skills_required: List[str] = []
    skills_preferred: List[str] = []
    job_type: JobType
    work_mode: WorkMode
    experience_level: ExperienceLevel
    location: str = Field(..., min_length=1, max_length=200)
    remote_allowed: bool = False
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    currency: str = "USD"
    equity_min: Optional[float] = None
    equity_max: Optional[float] = None
    visa_sponsorship: bool = False
    relocation_assistance: bool = False


class JobCreate(JobBase):
    """Job creation model"""
    company_logo_url: Optional[HttpUrl] = None
    company_website: Optional[HttpUrl] = None
    company_size: Optional[str] = None
    industry: Optional[str] = None
    department: Optional[str] = None
    reporting_manager: Optional[str] = None
    team_size: Optional[int] = None
    start_date: Optional[datetime] = None
    application_deadline: Optional[datetime] = None
    application_url: Optional[HttpUrl] = None
    application_email: Optional[str] = None
    contact_person: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None
    tags: List[str] = []
    custom_fields: Dict[str, Any] = {}


class JobUpdate(BaseModel):
    """Job update model"""
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=100, max_length=10000)
    requirements: Optional[List[str]] = None
    responsibilities: Optional[List[str]] = None
    benefits: Optional[List[str]] = None
    skills_required: Optional[List[str]] = None
    skills_preferred: Optional[List[str]] = None
    job_type: Optional[JobType] = None
    work_mode: Optional[WorkMode] = None
    experience_level: Optional[ExperienceLevel] = None
    location: Optional[str] = Field(None, min_length=1, max_length=200)
    remote_allowed: Optional[bool] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    currency: Optional[str] = None
    equity_min: Optional[float] = None
    equity_max: Optional[float] = None
    visa_sponsorship: Optional[bool] = None
    relocation_assistance: Optional[bool] = None
    status: Optional[JobStatus] = None
    application_deadline: Optional[datetime] = None
    tags: Optional[List[str]] = None
    custom_fields: Optional[Dict[str, Any]] = None


class Job(JobBase):
    """Complete job model"""
    id: str
    company_logo_url: Optional[str] = None
    company_website: Optional[str] = None
    company_size: Optional[str] = None
    industry: Optional[str] = None
    department: Optional[str] = None
    reporting_manager: Optional[str] = None
    team_size: Optional[int] = None
    start_date: Optional[datetime] = None
    application_deadline: Optional[datetime] = None
    application_url: Optional[str] = None
    application_email: Optional[str] = None
    contact_person: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None
    tags: List[str] = []
    custom_fields: Dict[str, Any] = {}
    status: JobStatus = JobStatus.ACTIVE
    created_at: datetime
    updated_at: datetime
    posted_by: str  # User ID
    view_count: int = 0
    application_count: int = 0
    match_score: Optional[float] = None  # AI-generated match score
    is_featured: bool = False
    is_urgent: bool = False
    is_remote_friendly: bool = False
    is_visa_friendly: bool = False
    is_diversity_focused: bool = False


class JobResponse(Job):
    """Job response model for API"""
    pass


class JobSearch(BaseModel):
    """Job search parameters"""
    query: Optional[str] = None
    location: Optional[str] = None
    job_types: Optional[List[JobType]] = None
    work_modes: Optional[List[WorkMode]] = None
    experience_levels: Optional[List[ExperienceLevel]] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    currency: Optional[str] = "USD"
    skills: Optional[List[str]] = None
    companies: Optional[List[str]] = None
    industries: Optional[List[str]] = None
    tags: Optional[List[str]] = None
    remote_only: bool = False
    visa_sponsorship: bool = False
    equity_offered: bool = False
    posted_within_days: Optional[int] = None
    page: int = 1
    limit: int = 20
    sort_by: str = "relevance"  # relevance, date, salary, company
    sort_order: str = "desc"  # asc, desc


class JobMatch(BaseModel):
    """Job match result"""
    job: Job
    match_score: float = Field(..., ge=0.0, le=1.0)
    match_reasons: List[str] = []
    missing_skills: List[str] = []
    salary_fit: bool = True
    location_fit: bool = True
    experience_fit: bool = True
    visa_fit: bool = True
    culture_fit: Optional[float] = None


class ApplicationBase(BaseModel):
    """Base application model"""
    job_id: str
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None
    portfolio_urls: List[str] = []
    additional_documents: List[str] = []
    custom_answers: Dict[str, Any] = {}
    salary_expectation: Optional[int] = None
    availability_date: Optional[datetime] = None
    notes: Optional[str] = None


class ApplicationCreate(ApplicationBase):
    """Application creation model"""
    pass


class ApplicationUpdate(BaseModel):
    """Application update model"""
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None
    portfolio_urls: Optional[List[str]] = None
    additional_documents: Optional[List[str]] = None
    custom_answers: Optional[Dict[str, Any]] = None
    salary_expectation: Optional[int] = None
    availability_date: Optional[datetime] = None
    notes: Optional[str] = None
    status: Optional[ApplicationStatus] = None


class Application(ApplicationBase):
    """Complete application model"""
    id: str
    user_id: str
    status: ApplicationStatus = ApplicationStatus.SUBMITTED
    applied_at: datetime
    updated_at: datetime
    reviewed_at: Optional[datetime] = None
    reviewed_by: Optional[str] = None
    interview_scheduled_at: Optional[datetime] = None
    interview_completed_at: Optional[datetime] = None
    offer_made_at: Optional[datetime] = None
    offer_accepted_at: Optional[datetime] = None
    rejection_reason: Optional[str] = None
    feedback: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    is_ai_generated: bool = False
    ai_confidence: Optional[float] = None
    tracking_data: Dict[str, Any] = {}


class ApplicationResponse(Application):
    """Application response model for API"""
    job: Optional[Job] = None

