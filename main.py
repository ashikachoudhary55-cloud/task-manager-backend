from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from routers import tasks, auth

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST", "DELETE", "PUT"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(tasks.router)
app.include_router(auth.router)