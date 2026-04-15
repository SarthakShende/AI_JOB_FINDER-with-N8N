from fastapi import FastAPI, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from backend.database import Base, engine
from backend.schemas import JobRequest, JobResponse
from backend.auth import verify_token
from backend.crud import get_user, create_user, save_skill_profile
from backend.n8n_client import call_n8n
from backend.deps import get_db

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/find-jobs", response_model=JobResponse)
def find_jobs(
    data: JobRequest,
    authorization: str = Header(...),
    db: Session = Depends(get_db)
):
    token = authorization.replace("Bearer ", "")
    uid, email = verify_token(token)

    user = get_user(db, uid)
    if not user:
        create_user(db, uid, email)

    save_skill_profile(db, uid, ",".join(data.skills), data.experience)

    matches = call_n8n(data.skills, data.experience)
    return {"matches": matches}