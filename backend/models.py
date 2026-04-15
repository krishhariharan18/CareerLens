from datetime import datetime
from flask_sqlalchemy import SQLAlchemy

# Make sure to import the existing db instance from app or define a way to bind it
# Standard way: import db from where it's initialized, or just define it here.
# Since app.py initializes db = SQLAlchemy(), we need to align.
# To break circular dependency, we'll initialize db in models.py and import it in app.py
db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(255), nullable=True)
    email = db.Column(db.String(255), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
class Analysis(db.Model):
    __tablename__ = 'analyses'
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)  # nullable for anonymous users
    score = db.Column(db.Float)
    cluster = db.Column(db.String(100))
    top_roles = db.Column(db.JSON)
    skill_gaps = db.Column(db.JSON)
    recommendations = db.Column(db.JSON)
    input_type = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
