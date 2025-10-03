"""
Mock Job Scraper for Testing
Generates realistic sample job data for demonstration
"""

import random
from datetime import datetime, timedelta
from typing import List, Dict, Any

from app.models.job import Job
from app.core.database import SessionLocal


class MockJobScraper:
    """Mock job scraper that generates realistic sample data"""
    
    def __init__(self):
        self.companies = [
            "Google", "Microsoft", "Apple", "Meta", "Amazon", "Netflix", "Spotify", "Uber",
            "Airbnb", "Tesla", "SpaceX", "OpenAI", "Stripe", "Square", "Shopify",
            "Atlassian", "Slack", "Zoom", "Salesforce", "Adobe", "Oracle", "IBM",
            "Intel", "NVIDIA", "AMD", "Cisco", "VMware", "Red Hat", "GitHub",
            "MongoDB", "Redis", "Elastic", "Databricks", "Snowflake", "Palantir"
        ]
        
        self.job_titles = [
            "Software Engineer", "Senior Software Engineer", "Staff Software Engineer",
            "Principal Software Engineer", "Software Architect", "Tech Lead",
            "Data Scientist", "Senior Data Scientist", "Machine Learning Engineer",
            "ML Research Scientist", "Data Engineer", "Senior Data Engineer",
            "Product Manager", "Senior Product Manager", "Principal Product Manager",
            "Product Owner", "Product Designer", "UX Designer", "UI Designer",
            "Frontend Developer", "Backend Developer", "Full Stack Developer",
            "DevOps Engineer", "Site Reliability Engineer", "Cloud Engineer",
            "Security Engineer", "QA Engineer", "Test Engineer", "QA Lead",
            "Engineering Manager", "Technical Director", "VP of Engineering",
            "Solutions Architect", "System Architect", "Platform Engineer"
        ]
        
        self.locations = [
            "London, UK", "Manchester, UK", "Birmingham, UK", "Edinburgh, UK",
            "Glasgow, UK", "Bristol, UK", "Leeds, UK", "Liverpool, UK",
            "Newcastle, UK", "Cardiff, UK", "Belfast, UK", "Dublin, Ireland",
            "Remote", "Hybrid", "San Francisco, CA", "New York, NY",
            "Seattle, WA", "Austin, TX", "Boston, MA", "Chicago, IL"
        ]
        
        self.technologies = [
            "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust",
            "React", "Vue.js", "Angular", "Node.js", "Django", "Flask", "FastAPI",
            "Spring Boot", "Express.js", "Next.js", "Nuxt.js", "Svelte",
            "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform",
            "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Kafka",
            "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy",
            "GraphQL", "REST API", "gRPC", "Microservices", "Serverless"
        ]
        
        self.salary_ranges = [
            (40000, 60000),   # Junior
            (60000, 90000),   # Mid-level
            (90000, 130000),  # Senior
            (130000, 180000), # Staff/Principal
            (180000, 250000)  # Director/VP
        ]

    def generate_mock_jobs(self, count: int = 50) -> List[Dict[str, Any]]:
        """Generate mock job data"""
        jobs = []
        
        for i in range(count):
            # Random job level (affects salary)
            level = random.choice(["junior", "mid", "senior", "staff", "director"])
            salary_min, salary_max = random.choice(self.salary_ranges)
            
            # Add some variation to salary
            salary_min = int(salary_min * random.uniform(0.9, 1.1))
            salary_max = int(salary_max * random.uniform(0.9, 1.1))
            
            # Generate job requirements
            tech_requirements = random.sample(self.technologies, random.randint(3, 8))
            requirements_text = f"Required skills: {', '.join(tech_requirements)}"
            
            # Generate job description
            description = self._generate_job_description(
                random.choice(self.job_titles),
                random.choice(self.companies),
                tech_requirements
            )
            
            job = {
                "title": random.choice(self.job_titles),
                "company": random.choice(self.companies),
                "location": random.choice(self.locations),
                "description": description,
                "requirements": requirements_text,
                "salary_min": salary_min,
                "salary_max": salary_max,
                "source": random.choice(["LinkedIn", "Company Website", "Job Board", "Recruiter"]),
                "url": f"https://example.com/job/{i+1}",
                "scraped_at": datetime.now().isoformat(),
                "is_active": True
            }
            
            jobs.append(job)
            
        return jobs

    def _generate_job_description(self, title: str, company: str, technologies: List[str]) -> str:
        """Generate a realistic job description"""
        descriptions = [
            f"We are looking for a {title} to join our growing team at {company}. "
            f"You will work on cutting-edge projects using {', '.join(technologies[:3])} "
            f"and collaborate with talented engineers to build scalable solutions.",
            
            f"Join {company} as a {title} and help us shape the future of technology. "
            f"This role offers the opportunity to work with modern technologies including "
            f"{', '.join(technologies[:4])} while contributing to innovative products.",
            
            f"{company} is seeking a passionate {title} to drive technical excellence. "
            f"You'll work in a fast-paced environment using {', '.join(technologies[:3])} "
            f"and have the chance to mentor junior developers and lead technical initiatives.",
            
            f"Come work at {company} as a {title} and be part of our mission to "
            f"revolutionize the industry. We use {', '.join(technologies[:4])} to build "
            f"products that impact millions of users worldwide.",
            
            f"We're hiring a {title} at {company} to join our world-class engineering team. "
            f"Work with {', '.join(technologies[:3])} and help us build the next generation "
            f"of products that will define the future of our industry."
        ]
        
        return random.choice(descriptions)

    async def save_mock_jobs_to_database(self, count: int = 50) -> int:
        """Generate and save mock jobs to database"""
        jobs = self.generate_mock_jobs(count)
        db = SessionLocal()
        saved_count = 0
        
        try:
            for job_data in jobs:
                # Check if job already exists
                existing_job = db.query(Job).filter(
                    Job.title == job_data['title'],
                    Job.company == job_data['company'],
                    Job.location == job_data['location']
                ).first()
                
                if not existing_job:
                    # Create new job
                    job = Job(
                        title=job_data['title'],
                        company=job_data['company'],
                        location=job_data['location'],
                        description=job_data['description'],
                        requirements=job_data['requirements'],
                        salary_min=job_data['salary_min'],
                        salary_max=job_data['salary_max'],
                        is_active=job_data['is_active']
                    )
                    
                    db.add(job)
                    saved_count += 1
                    
            db.commit()
            print(f"Saved {saved_count} mock jobs to database")
            
        except Exception as e:
            print(f"Error saving mock jobs to database: {e}")
            db.rollback()
        finally:
            db.close()
            
        return saved_count


# Global mock scraper instance
mock_job_scraper = MockJobScraper()
