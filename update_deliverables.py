import re
import random

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

bg_images = [
    'skill_ml_bg_1791099316163.jpg',
    'skill_genai_bg_1791099328803.jpg',
    'skill_mlops_bg_1791099347909.jpg',
    'skill_viz_bg_1791099362132.jpg',
    'intern_kims_sun_banner_1791097821787.jpg'
]

def inject_deliverable_bg(match):
    if 'cert-bg' in html[match.start():match.start()+150] or 'deliverable-bg' in html[match.start():match.start()+150]:
        return match.group(0)
    
    img = random.choice(bg_images)
    bg_html = f'\n              <div class="cert-bg"><img src="assets/images/{img}" alt="Background" loading="lazy" /></div>'
    return match.group(1) + bg_html

# deliverable-item
html = re.sub(r'(<div class="deliverable-item">)', inject_deliverable_bg, html)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
