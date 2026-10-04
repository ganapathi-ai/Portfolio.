import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update Research Paper 4
# Find #proj-rs4 and replace its thumb placeholder
rs4_img = '<img src="assets/images/research_child_welfare_flow_1791097726408.jpg" alt="Child Welfare Operational Flow" loading="lazy" />'
html = re.sub(
    r'(<div class="research-card" id="proj-rs4">.*?<div class="research-card-thumb) research-card-thumb-placeholder(">).*?(</div>\s*<!-- \.research-card-thumb -->)',
    rf'\1\2\n              {rs4_img}\n            \3',
    html, flags=re.DOTALL
)

# 2. Update Internships
interns = [
    ('intern-unified', 'intern_unified_mentor_banner_1791097759075.jpg', 'Unified Mentor Banner'),
    ('intern-ethara', 'intern_ethara_ai_banner_1791097773340.jpg', 'Ethara.AI Banner'),
    ('intern-kims', 'intern_kims_srik_banner_1791097810509.jpg', 'KIMS Srikakulam Banner'),
    ('intern-kims-sunshine', 'intern_kims_sun_banner_1791097821787.jpg', 'KIMS Sunshine Banner')
]

for intern_id, img_file, alt in interns:
    thumb_html = f'\n          <div class="intern-card-thumb"><img src="assets/images/{img_file}" alt="{alt}" loading="lazy" /></div>'
    html = re.sub(
        rf'(<div class="intern-card" id="{intern_id}">)',
        rf'\1{thumb_html}',
        html
    )

# 3. Update Certifications
certs = [
    ('cert-iit', 'cert_iit_ropar_dl_1791097861655.jpg', 'IIT Ropar Banner'),
    ('cert-jhu', 'cert_jhu_data_science_1791097873465.jpg', 'JHU Banner'),
    ('cert-aws', 'cert_aws_genai_1791097899586.jpg', 'AWS Banner'),
    ('cert-adira', 'cert_google_adira_1791097917367.jpg', 'Google.org Banner')
]

for cert_id, img_file, alt in certs:
    # First inject the thumb
    thumb_html = f'\n            <div class="cert-card-thumb"><img src="assets/images/{img_file}" alt="{alt}" loading="lazy" /></div>\n            <div class="cert-highlight-card-body">'
    html = re.sub(
        rf'(<div class="cert-highlight-card" id="{cert_id}">)',
        rf'\1{thumb_html}',
        html
    )
    # Then close the body div right before the card closes
    html = re.sub(
        rf'(<div class="cert-highlight-card" id="{cert_id}">.*?)(</div>\s*</div>)',
        rf'\1  </div>\n          \2',
        html, flags=re.DOTALL
    )

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("HTML injection complete.")
