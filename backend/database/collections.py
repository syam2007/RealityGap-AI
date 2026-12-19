from backend.database.connection import db

# RealityGap AI Database Collections

projects = db["projects"]

promises = db["promises"]

official_reports = db["official_reports"]

citizen_evidence = db["citizen_evidence"]

analysis_reports = db["analysis_reports"]

users = db["users"]

print("RealityGap AI Collections Initialized Successfully!")
