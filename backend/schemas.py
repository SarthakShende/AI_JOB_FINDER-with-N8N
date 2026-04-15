from pydantic import BaseModel
from typing import List

class JobRequest(BaseModel):
    skills: List[str]
    experience: int


class JobMatch(BaseModel):
    job: str
    match_percentage: int


class JobResponse(BaseModel):
    matches: list[JobMatch]