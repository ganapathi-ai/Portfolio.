import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

skills = {
    'skill-ml': 'skill_ml_bg_1791099316163.jpg',
    'skill-genai': 'skill_genai_bg_1791099328803.jpg',
    'skill-mlops': 'skill_mlops_bg_1791099347909.jpg',
    'skill-viz': 'skill_viz_bg_1791099362132.jpg',
    'skill-clinical': 'intern_kims_sun_banner_1791097821787.jpg'
}

for skill_id, img_file in skills.items():
    bg_html = f'\n            <div class="skill-bg"><img src="assets/images/{img_file}" alt="Background" loading="lazy" /></div>'
    if f'<div class="skill-card" id="{skill_id}">' in html:
        html = html.replace(f'<div class="skill-card" id="{skill_id}">', f'<div class="skill-card" id="{skill_id}">{bg_html}')
    elif f'<div class="skill-card skill-card-wide" id="{skill_id}">' in html:
        html = html.replace(f'<div class="skill-card skill-card-wide" id="{skill_id}">', f'<div class="skill-card skill-card-wide" id="{skill_id}">{bg_html}')

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Injected skill backgrounds")
