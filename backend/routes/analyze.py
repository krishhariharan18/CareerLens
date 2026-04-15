from flask import Blueprint, request, jsonify
from ml.feature_extractor import extract_features
from ml.models import predict_score, predict_roles, predict_cluster
from ml.skill_gap import compute_gaps
from ml.recommendations import get_recommendations

bp = Blueprint('analyze', __name__, url_prefix='/api')

@bp.route('/analyze', methods=['POST'])
def analyze_profile():
    data = request.json
    # data could be parsed text or manual entry dict
    source_data = data.get('data', {})
    input_type = data.get('inputType', 'manual')
    
    # Extract features
    features, extracted_skills, projects = extract_features(source_data, input_type)
    
    # ML Predictions
    score = predict_score(features)
    cluster = predict_cluster(features)
    matched_roles = predict_roles(features)
    
    # Compute gaps based on what the user wants to apply for, or fallback to ML roles
    target_roles_input = source_data.get('roles', []) if input_type == 'manual' else data.get('target_roles', [])
    if target_roles_input:
        target_roles = [r for r in target_roles_input]
    else:
        target_roles = [r['role'] for r in matched_roles][:3] # Default top 3 matched
        
    skill_gaps = compute_gaps(extracted_skills, target_roles)
    
    # Weight the generic resume score based directly on how well their skills match the jobs!
    if skill_gaps:
        avg_match = sum(g['match_pct'] for g in skill_gaps) / len(skill_gaps)
        # 60% weight to generic resume strength, 40% to direct skill matches
        score = min(100, max(0, int((score * 0.6) + (avg_match * 0.4))))
    
    # Get recommendations
    recommendations = get_recommendations(cluster, skill_gaps, target_roles)
    
    if score < 40:
        tier = "Poor"
    elif score < 65:
        tier = "Fair"
    elif score < 85:
        tier = "Good"
    else:
        tier = "Excellent"
    
    return jsonify({
        "score": score,
        "tier": tier,
        "cluster": cluster,
        "matched_roles": matched_roles,
        "skill_gaps": skill_gaps,
        "strengths": extracted_skills,
        "projects": projects,
        "recommendations": recommendations
    })
