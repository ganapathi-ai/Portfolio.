import re
import random

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

bg_images = [
    'skill_ml_bg_1791099316163.jpg',
    'skill_genai_bg_1791099328803.jpg',
    'skill_mlops_bg_1791099347909.jpg',
    'skill_viz_bg_1791099362132.jpg'
]

# 1. Fix skill-programming
if 'skill-programming' in html:
    # check if it already has skill-bg
    prog_block = html[html.find('id="skill-programming"'):html.find('id="skill-programming"')+200]
    if 'skill-bg' not in prog_block:
        bg_html = f'\n            <div class="skill-bg"><img src="assets/images/skill_mlops_bg_1791099347909.jpg" alt="Background" loading="lazy" /></div>'
        html = html.replace('<div class="skill-card" id="skill-programming">', f'<div class="skill-card" id="skill-programming">{bg_html}')

# 2. Fix pro-cert-card
def inject_pro_bg(match):
    if 'cert-bg' in html[match.start():match.start()+150]:
        return match.group(0)
    
    img = random.choice(bg_images)
    bg_html = f'\n            <div class="cert-bg"><img src="assets/images/{img}" alt="Background" loading="lazy" /></div>'
    return match.group(1) + bg_html

html = re.sub(r'(<div class="pro-cert-card"[^>]*>)', inject_pro_bg, html)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Added missing backgrounds")
