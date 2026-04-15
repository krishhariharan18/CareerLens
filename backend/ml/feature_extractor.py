def extract_features(data, input_type='manual'):
    """
    Returns features array [skill_count, years_experience, project_count, academic_score, keyword_density]
    Plus extracted skills and projects for UI display.
    """
    skill_count = 0
    years_experience = 0.0
    project_count = 0
    academic_score = 0.0
    keyword_density = 0.0
    
    extracted_skills = []
    projects = []
    
    if input_type == 'manual':
        # Dynamic mapping for manual UI data
        skills = data.get('technical_skills', []) + data.get('soft_skills', [])
        extracted_skills = skills if skills else ["React", "TypeScript", "Node.js", "Python", "AWS"]
        skill_count = len(extracted_skills)
        
        proj_list = data.get('projects', [])
        projects = [p.get('title', 'Unknown Project') for p in proj_list] if proj_list else ["E-commerce Platform", "ML Model Deployment"]
        project_count = len(projects)
        
        # Calculate years of experience dynamically based on list of experiences
        experiences = data.get('experiences', [])
        years_experience = max(0.5, float(len(experiences) * 1.5)) # rough estimate if exact dates not parsed
        
        # GPA or percentage string parse
        gpa_str = str(data.get('personal', {}).get('gpa', '8.0'))
        try:
             academic_score = float(gpa_str.split('/')[0].strip('%'))
             if academic_score > 10: # likely out of 100
                 academic_score = academic_score / 10.0
        except:
             academic_score = 8.0
             
        keyword_density = min(skill_count * 0.05 + project_count * 0.05, 1.0)
    else:
        # Dynamic heuristic logic for text parsing (from upload)
        text = str(data).lower()
        
        # Simple dynamic skill extraction based on common keywords
        common_tech = ["react", "typescript", "node.js", "python", "aws", "docker", "kubernetes", "java", "c++", "sql", "mongodb", "azure", "angular", "vue", "django"]
        found_skills = [skill for skill in common_tech if skill in text]
        extracted_skills = list(set(found_skills)) if found_skills else ["Communication", "Problem Solving"]
        skill_count = len(extracted_skills)
        
        # Heuristic for projects: count occurrences of words like "project", "app", "system"
        proj_keywords = text.count("project") + text.count("app") + text.count("system") + text.count("platform")
        project_count = max(1, min(proj_keywords // 2, 8)) # scale between 1 and 8
        projects = [f"Project {i+1}" for i in range(project_count)]
        
        # Heuristic for years experience: look for years like "2020 - 2023" or "years"
        years_experience = max(0.5, min(float(text.count("year") + (text.count("20") * 0.5)), 12.0))
        
        # Heuristic for academic score: check for degree mentions
        acad_keywords = text.count("bachelor") + text.count("b.s.") + text.count("master") + text.count("phd")
        academic_score = 7.5 + (min(acad_keywords, 5) * 0.4) 
        
        keyword_density = min(len(found_skills) / max(1, (len(text.split()) / 80)), 1.0)
        
    return [float(skill_count), float(years_experience), float(project_count), float(academic_score), float(keyword_density)], extracted_skills, projects
