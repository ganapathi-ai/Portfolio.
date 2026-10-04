import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

def count(pattern, name):
    m = re.findall(pattern, html, re.DOTALL)
    print(f"{name}: {len(m)}")

count(r'<div class="pro-cert-card"[^>]*>.*?<img', 'Professional Certs Images')
count(r'<div class="skill-card"[^>]*id="skill-programming">.*?<img', 'Programming Skill Image')
