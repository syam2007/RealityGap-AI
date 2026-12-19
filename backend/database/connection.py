import os
from dotenv import load_dotenv
from pymongo import MongoClient

# Load environment variables from .env
load_dotenv()

# Get MongoDB details
MONGODB_URI = os.getenv("MONGODB_URI")
DATABASE_NAME = os.getenv("MONGODB_DATABASE", "RealityGapAI")

# Create MongoDB client
client = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=5000
)

# Select database
db = client[DATABASE_NAME]


# Check database connection
def check_database_connection():
    try:
        client.admin.command("ping")
        print("MongoDB Connected Successfully!")
        return True

    except Exception as error:
        print("MongoDB Connection Failed:", error)
        return False