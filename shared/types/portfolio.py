"""
Shared portfolio types for Jolyo
"""

from typing import Optional, List, Dict, Any, Union
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field, HttpUrl


class ProjectType(str, Enum):
    """Project types"""
    PERSONAL = "personal"
    PROFESSIONAL = "professional"
    ACADEMIC = "academic"
    OPEN_SOURCE = "open_source"
    FREELANCE = "freelance"
    INTERNSHIP = "internship"
    HACKATHON = "hackathon"
    CONTEST = "contest"


class ProjectStatus(str, Enum):
    """Project status"""
    PLANNING = "planning"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    ON_HOLD = "on_hold"
    CANCELLED = "cancelled"


class SkillLevel(str, Enum):
    """Skill proficiency levels"""
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    EXPERT = "expert"


class CertificationProvider(str, Enum):
    """Certification providers"""
    COURSERA = "coursera"
    UDEMY = "udemy"
    LINKEDIN = "linkedin"
    GOOGLE = "google"
    MICROSOFT = "microsoft"
    AMAZON = "amazon"
    IBM = "ibm"
    ORACLE = "oracle"
    CISCO = "cisco"
    COMPTIA = "comptia"
    PMI = "pmi"
    SCRUM = "scrum"
    OTHER = "other"


class ProjectBase(BaseModel):
    """Base project model"""
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=50, max_length=2000)
    project_type: ProjectType
    status: ProjectStatus = ProjectStatus.COMPLETED
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    technologies: List[str] = []
    skills_used: List[str] = []
    team_size: Optional[int] = None
    role: Optional[str] = None
    responsibilities: List[str] = []
    achievements: List[str] = []
    challenges: List[str] = []
    learnings: List[str] = []
    metrics: Dict[str, Any] = {}
    tags: List[str] = []


class ProjectCreate(ProjectBase):
    """Project creation model"""
    repository_url: Optional[HttpUrl] = None
    live_url: Optional[HttpUrl] = None
    demo_url: Optional[HttpUrl] = None
    documentation_url: Optional[HttpUrl] = None
    image_urls: List[HttpUrl] = []
    video_urls: List[HttpUrl] = []
    is_public: bool = True
    is_featured: bool = False
    custom_fields: Dict[str, Any] = {}


class ProjectUpdate(BaseModel):
    """Project update model"""
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=50, max_length=2000)
    project_type: Optional[ProjectType] = None
    status: Optional[ProjectStatus] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    technologies: Optional[List[str]] = None
    skills_used: Optional[List[str]] = None
    team_size: Optional[int] = None
    role: Optional[str] = None
    responsibilities: Optional[List[str]] = None
    achievements: Optional[List[str]] = None
    challenges: Optional[List[str]] = None
    learnings: Optional[List[str]] = None
    metrics: Optional[Dict[str, Any]] = None
    tags: Optional[List[str]] = None
    repository_url: Optional[HttpUrl] = None
    live_url: Optional[HttpUrl] = None
    demo_url: Optional[HttpUrl] = None
    documentation_url: Optional[HttpUrl] = None
    image_urls: Optional[List[HttpUrl]] = None
    video_urls: Optional[List[HttpUrl]] = None
    is_public: Optional[bool] = None
    is_featured: Optional[bool] = None
    custom_fields: Optional[Dict[str, Any]] = None


class Project(ProjectBase):
    """Complete project model"""
    id: str
    user_id: str
    repository_url: Optional[str] = None
    live_url: Optional[str] = None
    demo_url: Optional[str] = None
    documentation_url: Optional[str] = None
    image_urls: List[str] = []
    video_urls: List[str] = []
    is_public: bool = True
    is_featured: bool = False
    custom_fields: Dict[str, Any] = {}
    created_at: datetime
    updated_at: datetime
    view_count: int = 0
    like_count: int = 0
    comment_count: int = 0
    share_count: int = 0
    ai_generated_summary: Optional[str] = None
    ai_skill_extraction: List[str] = []
    ai_complexity_score: Optional[float] = None
    verification_status: str = "unverified"  # unverified, verified, rejected
    verified_by: Optional[str] = None
    verified_at: Optional[datetime] = None


class ProjectResponse(Project):
    """Project response model for API"""
    pass


class SkillBase(BaseModel):
    """Base skill model"""
    name: str = Field(..., min_length=1, max_length=100)
    category: str = Field(..., min_length=1, max_length=50)
    level: SkillLevel
    years_experience: Optional[int] = Field(None, ge=0, le=50)
    last_used: Optional[datetime] = None
    is_verified: bool = False
    verification_method: Optional[str] = None
    verification_score: Optional[float] = None


class SkillCreate(SkillBase):
    """Skill creation model"""
    endorsements: List[str] = []  # User IDs who endorsed this skill
    projects: List[str] = []  # Project IDs that used this skill
    certifications: List[str] = []  # Certification IDs
    custom_fields: Dict[str, Any] = {}


class SkillUpdate(BaseModel):
    """Skill update model"""
    level: Optional[SkillLevel] = None
    years_experience: Optional[int] = Field(None, ge=0, le=50)
    last_used: Optional[datetime] = None
    is_verified: Optional[bool] = None
    verification_method: Optional[str] = None
    verification_score: Optional[float] = None
    endorsements: Optional[List[str]] = None
    projects: Optional[List[str]] = None
    certifications: Optional[List[str]] = None
    custom_fields: Optional[Dict[str, Any]] = None


class Skill(SkillBase):
    """Complete skill model"""
    id: str
    user_id: str
    endorsements: List[str] = []
    projects: List[str] = []
    certifications: List[str] = []
    custom_fields: Dict[str, Any] = {}
    created_at: datetime
    updated_at: datetime
    ai_confidence: Optional[float] = None
    market_demand: Optional[str] = None  # high, medium, low
    salary_impact: Optional[float] = None
    growth_trend: Optional[str] = None  # rising, stable, declining


class SkillResponse(Skill):
    """Skill response model for API"""
    pass


class CertificationBase(BaseModel):
    """Base certification model"""
    name: str = Field(..., min_length=1, max_length=200)
    provider: CertificationProvider
    credential_id: Optional[str] = None
    credential_url: Optional[HttpUrl] = None
    issued_date: datetime
    expiration_date: Optional[datetime] = None
    skills: List[str] = []
    description: Optional[str] = None
    verification_url: Optional[HttpUrl] = None


class CertificationCreate(CertificationBase):
    """Certification creation model"""
    image_url: Optional[HttpUrl] = None
    is_public: bool = True
    custom_fields: Dict[str, Any] = {}


class CertificationUpdate(BaseModel):
    """Certification update model"""
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    provider: Optional[CertificationProvider] = None
    credential_id: Optional[str] = None
    credential_url: Optional[HttpUrl] = None
    issued_date: Optional[datetime] = None
    expiration_date: Optional[datetime] = None
    skills: Optional[List[str]] = None
    description: Optional[str] = None
    verification_url: Optional[HttpUrl] = None
    image_url: Optional[HttpUrl] = None
    is_public: Optional[bool] = None
    custom_fields: Optional[Dict[str, Any]] = None


class Certification(CertificationBase):
    """Complete certification model"""
    id: str
    user_id: str
    image_url: Optional[str] = None
    is_public: bool = True
    custom_fields: Dict[str, Any] = {}
    created_at: datetime
    updated_at: datetime
    is_verified: bool = False
    verification_status: str = "pending"  # pending, verified, rejected
    verified_by: Optional[str] = None
    verified_at: Optional[datetime] = None
    ai_confidence: Optional[float] = None


class CertificationResponse(Certification):
    """Certification response model for API"""
    pass


class PortfolioSummary(BaseModel):
    """Portfolio summary model"""
    user_id: str
    total_projects: int = 0
    featured_projects: int = 0
    total_skills: int = 0
    verified_skills: int = 0
    total_certifications: int = 0
    verified_certifications: int = 0
    github_commits: int = 0
    github_repositories: int = 0
    github_stars: int = 0
    kaggle_competitions: int = 0
    kaggle_medals: int = 0
    behance_projects: int = 0
    behance_appreciations: int = 0
    overall_score: Optional[float] = None
    last_updated: datetime
    ai_insights: Dict[str, Any] = {}

