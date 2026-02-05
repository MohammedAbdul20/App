from fastapi import FastAPI
from app.api.applicants import router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite default
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return{"msg":"welcome my friends"}

app.include_router(router)
#C:\Users\mohda\Interpro\frontend\src\components