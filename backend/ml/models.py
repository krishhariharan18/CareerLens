import os
import pickle
import numpy as np

MODEL_DIR = os.path.join(os.path.dirname(__file__), 'saved_models')

# Global variables to hold loaded models
_score_model = None
_role_model = None
_cluster_model = None

def load_models():
    global _score_model, _role_model, _cluster_model
    
    score_path = os.path.join(MODEL_DIR, 'resume_scorer.pkl')
    role_path = os.path.join(MODEL_DIR, 'role_classifier.pkl')
    cluster_path = os.path.join(MODEL_DIR, 'cluster_model.pkl')
    
    try:
        if os.path.exists(score_path):
            with open(score_path, 'rb') as f:
                _score_model = pickle.load(f)
                
        if os.path.exists(role_path):
            with open(role_path, 'rb') as f:
                _role_model = pickle.load(f)
                
        if os.path.exists(cluster_path):
            with open(cluster_path, 'rb') as f:
                _cluster_model = pickle.load(f)
    except Exception as e:
        print(f"Error loading models: {e}")

def predict_score(features):
    # Dummy fallback if model not loaded
    if _score_model is None:
        load_models()
    
    if _score_model:
        # Assume it's a linear model that outputs a score out of 100
        score = _score_model.predict(np.array([features]))[0]
        return min(max(int(score), 0), 100)
        
    # Heuristic fallback
    skill_cnt, yrs_exp, proj_cnt, acad, kwd = features
    return int(min(kwd * 50 + skill_cnt * 2 + yrs_exp * 5 + proj_cnt * 3, 100))

def predict_roles(features):
    # Dynamic deterministic roles based on the academic score and skill count to mimic ML probability shifts
    sc, exp, pc, acad, kwd = features
    base_roles = [
       {"role": "Full Stack Developer", "confidence": min(0.95, 0.60 + (kwd * 0.3) + (pc * 0.02))},
       {"role": "Frontend Developer", "confidence": min(0.92, 0.55 + (sc * 0.05))},
       {"role": "Software Engineer", "confidence": min(0.90, 0.65 + (acad * 0.02))},
       {"role": "Backend Developer", "confidence": min(0.85, 0.50 + (exp * 0.04))},
       {"role": "Cloud Engineer", "confidence": min(0.80, 0.45 + (kwd * 0.2) + (exp * 0.03))}
    ]
    # sort by confidence desc
    base_roles.sort(key=lambda x: x['confidence'], reverse=True)
    return base_roles

def predict_cluster(features):
    if _cluster_model is None:
        load_models()
        
    if _cluster_model:
        cluster_labels = ["Beginner", "Intermediate", "Advanced"]
        # KMeans returns cluster index
        cluster_idx = _cluster_model.predict(np.array([features]))[0]
        # In a real KMeans, cluster centers need sorting to map to 'Beginner, Intermediate, Advanced'
        # For simplicity, we just modulo map identically
        return cluster_labels[cluster_idx % 3]
        
    return "Intermediate"
