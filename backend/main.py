# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from database import check_db_connection



# app = FastAPI(title="Eventify API")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/")
# def home():
#     return {
#         "message": "Welcome to Eventify Backend!",
#         "status": "Running"
#     }

# @app.get("/health")
# def health():
#     return {"status": "healthy"}

# @app.get("/db-check")
# def database_check():
#     try:
#         check_db_connection()
#         return {
#             "message": "MongoDB Connected Successfully!",
#             "status": "Connected"
#         }
#     except Exception as e:
#         return {
#             "message": "MongoDB Connection Failed",
#             "error": str(e)
#         }
import os
from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, EmailStr
from pwdlib import PasswordHash
from jose import jwt

from database import (
    check_db_connection,
    organizations_collection,
    events_collection,
    participants_collection
)

load_dotenv()

app = FastAPI(title="Eventify API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = os.getenv("JWT_SECRET")
ALGORITHM = "HS256"
password_hash = PasswordHash.recommended()


class SignupRequest(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    phone: str
    password: str = Field(min_length=8)
    description: str = ""


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


def create_access_token(email):
    payload = {
        "sub": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=24)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


@app.get("/")
def home():
    return {
        "message": "Welcome to Eventify Backend!",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/db-check")
def database_check():
    try:
        check_db_connection()
        return {"message": "MongoDB Connected Successfully!"}
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="MongoDB connection failed"
        )


@app.post("/signup")
def signup(data: SignupRequest):
    if not SECRET_KEY:
        raise HTTPException(status_code=500, detail="JWT_SECRET missing")

    email = str(data.email).strip().lower()

    existing_user = organizations_collection.find_one(
        {"email": email}
    )

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    organization = {
        "name": data.name,
        "email": email,
        "phone": data.phone,
        "password": password_hash.hash(data.password),
        "description": data.description,
        "created_at": datetime.now(timezone.utc)
    }

    result = organizations_collection.insert_one(organization)

    return {
        "message": "Organization registered successfully",
        "organization_id": str(result.inserted_id)
    }


@app.post("/login")
def login(data: LoginRequest):
    if not SECRET_KEY:
        raise HTTPException(status_code=500, detail="JWT_SECRET missing")

    email = str(data.email).strip().lower()

    organization = organizations_collection.find_one(
        {"email": email}
    )

    if not organization or not password_hash.verify(
        data.password, organization["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(email)

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer",
        "organization": {
            "id": str(organization["_id"]),
            "name": organization["name"],
            "email": organization["email"]
        }
    }