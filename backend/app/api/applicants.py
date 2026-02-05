# app/api/applicants.py
from fastapi import APIRouter, HTTPException
from app.models.applicant import ApplicantCreate, ApplicantUpdate
from app.services.applicant_services import create_applicant, delete_applicant_by_id, update_applicant, get_all_applicants, get_applicant_by_id



router = APIRouter()

@router.post("/applicants")
def add_applicant(applicant: ApplicantCreate):
    create_applicant(applicant)
    return {"message": "Applicant created successfully"}

@router.delete("/applicants/{applicant_id}")
def delete_applicant(applicant_id: int):
    delete_applicant_by_id(applicant_id)
    return {"message": "Applicant deleted successfully"}

@router.put("/applicants/{applicant_id}")
def update_applicant_api(applicant_id: int, applicant: ApplicantUpdate):
    update_applicant(applicant_id, applicant)
    return {"message": "Applicant updated successfully"}

@router.get("/applicants")
def fetch_all():
    return get_all_applicants()

@router.get("/applicants/{applicant_id}")
def fetch_applicant(applicant_id: int):
    applicant = get_applicant_by_id(applicant_id)

    if applicant is None:
        raise HTTPException(status_code=404, detail="Applicant not found")

    return applicant