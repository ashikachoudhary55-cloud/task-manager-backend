from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "mysql+pymysql://workbench_user:ash2007@localhost:3306/tasks"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, 
                            autoflush=False, 
                            bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

        

with engine.connect() as connection:    #tests the connection
    print("MySQL connected successfully!")