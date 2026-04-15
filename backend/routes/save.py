from flask import Blueprint, request, jsonify
from models import db, User, Analysis

bp = Blueprint('save', __name__, url_prefix='/api')

@bp.route('/save-analysis', methods=['POST'])
def save_analysis():
    data = request.json
    
    user_id = data.get('user_id')
    # Auto-create user if not exist for mock purposes since we don't have auth
    if not user_id:
        new_user = User(name="John Doe", email="john.doe@example.com")
        db.session.add(new_user)
        db.session.commit()
        user_id = new_user.id
        
    analysis_record = Analysis(
        user_id=user_id,
        score=data.get('score'),
        cluster=data.get('cluster'),
        top_roles=data.get('matched_roles', []),
        skill_gaps=data.get('skill_gaps', []),
        recommendations=data.get('recommendations', {}),
        input_type=data.get('input_type', 'unknown')
    )
    
    db.session.add(analysis_record)
    db.session.commit()
    
    return jsonify({"message": "Analysis saved successfully", "user_id": user_id, "analysis_id": analysis_record.id}), 201
