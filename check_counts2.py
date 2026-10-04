import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

def count(pattern, name):
    m = re.findall(pattern, html, re.DOTALL)
    print(f"{name}: {len(m)}")
    
count(r'<div class="project-thumb">.*?<img', 'Projects')
count(r'<div class="research-card-thumb">.*?<img', 'Research')
count(r'<div class="intern-card-thumb">.*?<img', 'Internships')
count(r'<div class="cert-card-thumb">.*?<img', 'Cert Highlights')
count(r'<div class="cert-bg">.*?<img', 'Cert Backgrounds')
count(r'<div class="skill-bg">.*?<img', 'Skill Backgrounds')

