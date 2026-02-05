# app/models/applicant.py
from pydantic import BaseModel

class ApplicantCreate(BaseModel):
    name: str
    email: str
    phone: str | None = None
    status: str

class ApplicantUpdate(BaseModel):
    name: str
    email: str
    phone: str | None = None
    status: str
