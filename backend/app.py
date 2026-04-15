import pymysql
import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

# Database creation block as requested
from config import Config

def create_db_if_not_exists():
    try:
        conn = pymysql.connect(
            host=Config.db_host,
            user=Config.db_user,
            password=Config.db_password
        )
        conn.cursor().execute(f"CREATE DATABASE IF NOT EXISTS {Config.db_name}")
        conn.close()
    except Exception as e:
        print(f"Error creating database: {e}")

load_dotenv()
create_db_if_not_exists()

from models import db

def create_app():
    app = Flask(__name__)
    app.config.from_object('config.Config')
    
    CORS(app)
    db.init_app(app)
    
    with app.app_context():
        import models
        db.create_all()
        
        # Register blueprints/routes
        from routes import upload, analyze, profile, save
        app.register_blueprint(upload.bp)
        app.register_blueprint(analyze.bp)
        app.register_blueprint(profile.bp)
        app.register_blueprint(save.bp)
        
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
