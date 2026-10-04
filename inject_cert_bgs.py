import re
import random

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# The images to cycle through
bg_images = [
    'skill_ml_bg_1791099316163.jpg',
    'skill_genai_bg_1791099328803.jpg',
    'skill_mlops_bg_1791099347909.jpg',
    'skill_viz_bg_1791099362132.jpg',
    'intern_kims_sun_banner_1791097821787.jpg'
]

# Find all cert-card and inject a cert-bg if not present
def inject_bg(match):
    # match.group(1) is <div class="cert-card">
    # if it already has cert-bg, ignore
    if 'cert-bg' in html[match.start():match.start()+100]:
        return match.group(0)
    
    img = random.choice(bg_images)
    bg_html = f'\n            <div class="cert-bg"><img src="assets/images/{img}" alt="Background" loading="lazy" /></div>'
    return match.group(1) + bg_html

html = re.sub(r'(<div class="cert-card">)', inject_bg, html)
html = re.sub(r'(<div class="cert-highlight-card"[^>]*>)', inject_bg, html) # but cert-highlight already has cert-card-thumb, so skip them maybe?
# Actually cert-highlight-card has cert-card-thumb at the top, not a background. So leave it.

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Injected cert backgrounds")
