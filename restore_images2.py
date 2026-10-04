import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Research mapping
research_images = [
    ('paper-ecb', 'research_banking_churn_1791094926870.jpg', 'Banking Churn Research'),
    ('paper-coffee', 'research_coffee_retail_1791094938920.jpg', 'Coffee Retail Research'),
    ('paper-apl', 'research_supply_chain_1791094950165.jpg', 'Supply Chain Research'),
    ('paper-uac', 'research_child_welfare_flow_1791097726408.jpg', 'Child Welfare Research')
]
for rid, img, alt in research_images:
    if img not in html:
        thumb_html = f'<div class="research-card-thumb"><img src="assets/images/{img}" alt="{alt}" loading="lazy" /></div>\n          '
        html = html.replace(f'<div class="research-card" id="{rid}">\n          <div class="research-card-num">', 
                            f'<div class="research-card" id="{rid}">\n          {thumb_html}<div class="research-card-num">')

# Internships mapping
interns = [
    ('intern-unified', 'intern_unified_mentor_banner_1791097759075.jpg', 'Unified Mentor Banner'),
    ('intern-ethara', 'intern_ethara_ai_banner_1791097773340.jpg', 'Ethara.AI Banner'),
    ('intern-kims', 'intern_kims_srik_banner_1791097810509.jpg', 'KIMS Srikakulam Banner'),
    ('intern-kims-sunshine', 'intern_kims_sun_banner_1791097821787.jpg', 'KIMS Sunshine Banner')
]
for intern_id, img_file, alt in interns:
    # Only add if it doesn't already have it
    if img_file not in html:
        thumb_html = f'\n          <div class="intern-card-thumb"><img src="assets/images/{img_file}" alt="{alt}" loading="lazy" /></div>'
        html = html.replace(f'<div class="intern-card" id="{intern_id}">', f'<div class="intern-card" id="{intern_id}">{thumb_html}')

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Images injected successfully")
