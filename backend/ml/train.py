import os
import pickle
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans

def train_and_save():
    model_dir = os.path.dirname(__file__)
    save_dir = os.path.join(model_dir, 'saved_models')
    os.makedirs(save_dir, exist_ok=True)
    
    # Generate some mock training data
    # format: [skill_count, years_experience, project_count, academic_score, keyword_density]
    X_train = np.array([
        [2, 0.5, 1, 6.0, 0.2],
        [5, 2.5, 3, 7.5, 0.5],
        [10, 5.0, 5, 8.5, 0.8],
        [15, 10.0, 8, 9.0, 0.95],
        [1, 0.0, 0, 5.0, 0.1],
        [7, 3.5, 4, 8.0, 0.6]
    ])
    
    y_score = np.array([40, 65, 85, 95, 30, 75])  # Resume Score
    
    score_model = LinearRegression()
    score_model.fit(X_train, y_score)
    
    # Use actual K-Means for clustering
    cluster_model = KMeans(n_clusters=3, random_state=42, n_init='auto')
    cluster_model.fit(X_train)
    
    # Just creating a dummy role classifier to fulfill requirements (usually would be multi-label etc.)
    role_model = RandomForestClassifier()
    y_role = np.array([0, 1, 2, 3, 0, 1]) # Dummy
    role_model.fit(X_train, y_role)
    
    with open(os.path.join(save_dir, 'resume_scorer.pkl'), 'wb') as f:
        pickle.dump(score_model, f)
        
    with open(os.path.join(save_dir, 'cluster_model.pkl'), 'wb') as f:
        pickle.dump(cluster_model, f)
        
    with open(os.path.join(save_dir, 'role_classifier.pkl'), 'wb') as f:
        pickle.dump(role_model, f)
        
    print("Models trained and saved to saved_models directory.")

if __name__ == '__main__':
    train_and_save()
