from flask import Blueprint, jsonify
from models import User, Analysis

bp = Blueprint('profile', __name__, url_prefix='/api')

@bp.route('/profile/<int:user_id>', methods=['GET'])
def get_profile(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    analyses = Analysis.query.filter_by(user_id=user_id).order_by(Analysis.created_at.desc()).all()
    
    history = []
    for a in analyses:
        history.append({
            "id": a.id,
            "score": a.score,
            "cluster": a.cluster,
            "top_roles": a.top_roles,
            "skill_gaps": a.skill_gaps,
            "recommendations": a.recommendations,
            "input_type": a.input_type,
            "created_at": a.created_at.isoformat()
        })
        
    return jsonify({
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
        },
        "history": history
    })
