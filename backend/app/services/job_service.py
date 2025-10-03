"""
Job service
"""

from typing import Optional, List
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.job import Job
from app.schemas.job import JobCreate, JobUpdate, JobSearch


class JobService:
    """Job service for handling job operations"""
    
    def get_job(self, db: Session, job_id: int) -> Optional[Job]:
        """Get job by ID"""
        return db.query(Job).filter(Job.id == job_id).first()
    
    def get_jobs(self, db: Session, skip: int = 0, limit: int = 100) -> List[Job]:
        """Get list of jobs"""
        return db.query(Job).filter(Job.is_active == True).offset(skip).limit(limit).all()
    
    def search_jobs(self, db: Session, search_params: JobSearch) -> List[Job]:
        """Search jobs based on parameters"""
        query = db.query(Job).filter(Job.is_active == True)
        
        if search_params.query:
            query = query.filter(Job.title.contains(search_params.query))
        
        if search_params.location:
            query = query.filter(Job.location.contains(search_params.location))
        
        if search_params.company:
            query = query.filter(Job.company.contains(search_params.company))
        
        if search_params.salary_min:
            query = query.filter(Job.salary_min >= search_params.salary_min)
        
        if search_params.salary_max:
            query = query.filter(Job.salary_max <= search_params.salary_max)
        
        offset = (search_params.page - 1) * search_params.limit
        return query.offset(offset).limit(search_params.limit).all()
    
    def create_job(self, db: Session, job: JobCreate) -> Job:
        """Create a new job"""
        db_job = Job(**job.dict())
        db.add(db_job)
        db.commit()
        db.refresh(db_job)
        return db_job
    
    def update_job(self, db: Session, job_id: int, job_update: JobUpdate) -> Optional[Job]:
        """Update job"""
        db_job = self.get_job(db, job_id)
        if not db_job:
            return None
        
        update_data = job_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_job, field, value)
        
        db.commit()
        db.refresh(db_job)
        return db_job
    
    def delete_job(self, db: Session, job_id: int) -> bool:
        """Delete job (soft delete)"""
        db_job = self.get_job(db, job_id)
        if not db_job:
            return False
        
        db_job.is_active = False
        db.commit()
        return True
