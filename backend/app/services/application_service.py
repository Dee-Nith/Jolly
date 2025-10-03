"""
Application service
"""

from typing import Optional, List
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.application import Application
from app.schemas.job import ApplicationCreate, ApplicationUpdate


class ApplicationService:
    """Application service for handling job applications"""
    
    def get_application(self, db: Session, application_id: int) -> Optional[Application]:
        """Get application by ID"""
        return db.query(Application).filter(Application.id == application_id).first()
    
    def get_user_applications(self, db: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Application]:
        """Get user's applications"""
        return db.query(Application).filter(Application.user_id == user_id).offset(skip).limit(limit).all()
    
    def get_job_applications(self, db: Session, job_id: int, skip: int = 0, limit: int = 100) -> List[Application]:
        """Get applications for a job"""
        return db.query(Application).filter(Application.job_id == job_id).offset(skip).limit(limit).all()
    
    def create_application(self, db: Session, application: ApplicationCreate, user_id: int) -> Application:
        """Create a new application"""
        db_application = Application(
            **application.dict(),
            user_id=user_id,
            status="applied"
        )
        db.add(db_application)
        db.commit()
        db.refresh(db_application)
        return db_application
    
    def update_application(self, db: Session, application_id: int, application_update: ApplicationUpdate) -> Optional[Application]:
        """Update application"""
        db_application = self.get_application(db, application_id)
        if not db_application:
            return None
        
        update_data = application_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_application, field, value)
        
        db.commit()
        db.refresh(db_application)
        return db_application
    
    def delete_application(self, db: Session, application_id: int) -> bool:
        """Delete application"""
        db_application = self.get_application(db, application_id)
        if not db_application:
            return False
        
        db.delete(db_application)
        db.commit()
        return True
