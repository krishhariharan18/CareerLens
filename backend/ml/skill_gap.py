def compute_gaps(user_skills, target_roles):
    """
    Computes dynamic overlap between user skills and recommended/target roles.
    """
    gaps = []
    
    # Define generic requirements for popular domains
    role_requirements = {
        "Full Stack Developer": ["react", "node.js", "database", "api", "git", "docker", "typescript", "kubernetes"],
        "Frontend Developer": ["html", "css", "javascript", "react", "vue", "ui/ux", "typescript", "tailwind"],
        "Software Engineer": ["python", "java", "c++", "algorithms", "system design", "git", "aws", "docker"],
        "Backend Developer": ["python", "java", "node.js", "sql", "api", "docker", "microservices", "redis", "mongodb"],
        "Cloud Engineer": ["aws", "azure", "gcp", "terraform", "docker", "kubernetes", "ci/cd", "linux"],
        "Data Analyst": ["sql", "python", "excel", "tableau", "statistics", "data visualization", "pandas"],
        "Data Scientist": ["python", "machine learning", "statistics", "sql", "pandas", "scikit-learn", "deep learning"],
        "ML Engineer": ["python", "machine learning", "pytorch", "tensorflow", "mlops", "docker", "aws"],
        "DevOps Engineer": ["linux", "bash", "aws", "docker", "kubernetes", "jenkins", "terraform", "ci/cd"],
    }
    
    user_skills_lower = [s.lower() for s in user_skills]
    
    for role in target_roles:
        # Fallback to generic if not heavily mapped
        reqs = role_requirements.get(role, ["communication", "problem solving", "git", "sdlc", "agile"])
        
        missing = []
        matches = 0
        for req in reqs:
            # Check if requirement matches any user skill directly or as substring
            if any(req in us or us in req for us in user_skills_lower):
                matches += 1
            else:
                # format display nicely (capitalize)
                missing.append(req.title() if len(req)>3 else req.upper())
                
        match_pct = int((matches / len(reqs)) * 100) if len(reqs) > 0 else 100
        
        # If perfect match but they want gaps, just return "None"
        if not missing and match_pct >= 100:
             match_pct = 95
             missing = ["Advanced " + reqs[0].title()]
             
        gaps.append({
            "role": role,
            "match_pct": match_pct,
            "missing": missing[:4]  # Return top 4 missing
        })
              
    return gaps
