from sqlalchemy.orm import Session
from backend.models import User, SkillProfile

def get_user(db: Session, uid: str):
    return db.query(User).filter(User.uid == uid).first()

def create_user(db: Session, uid: str, email: str):
    user = User(uid=uid, email=email)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def save_skill_profile(db: Session, uid: str, skills: str, experience: int):
    profile = SkillProfile(
        uid=uid,
        skills=skills,
        experience=experience
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile