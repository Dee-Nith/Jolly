"""
Shared user types for Jolyo
"""

from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, EmailStr, Field


class UserRole(str, Enum):
    """User roles"""
    CANDIDATE = "candidate"
    RECRUITER = "recruiter"
    ADMIN = "admin"


class UserStatus(str, Enum):
    """User status"""
    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"
    PENDING_VERIFICATION = "pending_verification"


class VisaStatus(str, Enum):
    """Visa status for international candidates"""
    CITIZEN = "citizen"
    PERMANENT_RESIDENT = "permanent_resident"
    WORK_VISA = "work_visa"
    STUDENT_VISA = "student_visa"
    REQUIRES_SPONSORSHIP = "requires_sponsorship"
    NOT_SPECIFIED = "not_specified"


class ExperienceLevel(str, Enum):
    """Experience levels"""
    ENTRY = "entry"
    JUNIOR = "junior"
    MID = "mid"
    SENIOR = "senior"
    LEAD = "lead"
    PRINCIPAL = "principal"
    EXECUTIVE = "executive"


class UserBase(BaseModel):
    """Base user model"""
    email: EmailStr
    first_name: str = Field(..., min_length=1, max_length=50)
    last_name: str = Field(..., min_length=1, max_length=50)
    phone: Optional[str] = None
    role: UserRole = UserRole.CANDIDATE
    status: UserStatus = UserStatus.PENDING_VERIFICATION


class UserCreate(UserBase):
    """User creation model"""
    password: str = Field(..., min_length=8, max_length=100)
    confirm_password: str = Field(..., min_length=8, max_length=100)
    terms_accepted: bool = Field(..., description="Must accept terms and conditions")


class UserUpdate(BaseModel):
    """User update model"""
    first_name: Optional[str] = Field(None, min_length=1, max_length=50)
    last_name: Optional[str] = Field(None, min_length=1, max_length=50)
    phone: Optional[str] = None
    bio: Optional[str] = Field(None, max_length=1000)
    location: Optional[str] = None
    timezone: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    website_url: Optional[str] = None


class UserProfile(UserBase):
    """Extended user profile model"""
    id: str
    bio: Optional[str] = None
    location: Optional[str] = None
    timezone: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    website_url: Optional[str] = None
    profile_picture_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    experience_level: Optional[ExperienceLevel] = None
    visa_status: Optional[VisaStatus] = None
    preferred_locations: List[str] = []
    skills: List[str] = []
    interests: List[str] = []
    availability: Optional[str] = None
    salary_expectations: Optional[Dict[str, Any]] = None
    created_at: datetime
    updated_at: datetime
    last_login: Optional[datetime] = None
    is_verified: bool = False
    is_premium: bool = False
    preferences: Dict[str, Any] = {}


class UserResponse(UserProfile):
    """User response model for API"""
    pass


class UserLogin(BaseModel):
    """User login model"""
    email: EmailStr
    password: str
    remember_me: bool = False


class UserPasswordChange(BaseModel):
    """User password change model"""
    current_password: str
    new_password: str = Field(..., min_length=8, max_length=100)
    confirm_password: str = Field(..., min_length=8, max_length=100)


class UserPasswordReset(BaseModel):
    """User password reset model"""
    email: EmailStr


class UserPasswordResetConfirm(BaseModel):
    """User password reset confirmation model"""
    token: str
    new_password: str = Field(..., min_length=8, max_length=100)
    confirm_password: str = Field(..., min_length=8, max_length=100)


class UserVerification(BaseModel):
    """User email verification model"""
    token: str


class UserPreferences(BaseModel):
    """User preferences model"""
    job_alerts: bool = True
    email_notifications: bool = True
    sms_notifications: bool = False
    push_notifications: bool = True
    marketing_emails: bool = False
    profile_visibility: str = "public"  # public, private, connections_only
    show_salary: bool = True
    show_availability: bool = True
    auto_apply: bool = False
    auto_apply_threshold: float = 0.8
    preferred_contact_method: str = "email"  # email, phone, linkedin
    timezone: str = "UTC"
    language: str = "en"
    currency: str = "USD"
    distance_unit: str = "miles"  # miles, kilometers

