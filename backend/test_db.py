from backend.database.connection import check_database_connection

if check_database_connection():
    print("RealityGap AI Database is Ready!")
else:
    print("Please check your MongoDB configuration.")