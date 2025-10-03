"""
Database configuration and session management
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
import redis.asyncio as redis
from elasticsearch import AsyncElasticsearch

from app.core.config import settings

# SQLAlchemy setup
engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Redis setup
redis_client = redis.from_url(
    settings.REDIS_URL,
    password=settings.REDIS_PASSWORD,
    decode_responses=True
)

# Elasticsearch setup
elasticsearch_client = AsyncElasticsearch(
    [settings.ELASTICSEARCH_URL],
    verify_certs=False,
    ssl_show_warn=False,
)


def get_db():
    """Dependency to get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


async def get_redis():
    """Dependency to get Redis client"""
    return redis_client


async def get_elasticsearch():
    """Dependency to get Elasticsearch client"""
    return elasticsearch_client


async def init_db():
    """Initialize database tables"""
    # Note: Tables are created manually via init_db.py script
    # to avoid SQLAlchemy relationship issues
    pass


async def close_db():
    """Close database connections"""
    await redis_client.close()
    await elasticsearch_client.close()

