import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=5000
)

db = client["eventify_db"]

organizations_collection = db["organizations"]
events_collection = db["events"]
participants_collection = db["participants"]


def check_db_connection():
    client.admin.command("ping")
    return True