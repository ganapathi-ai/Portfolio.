import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

certs = [
    ('cert-nptel', 'cert_iit_ropar_dl_1791097861655.jpg', 'IIT Ropar Banner'),
    ('cert-stanford-ml', 'cert_jhu_data_science_1791097873465.jpg', 'Stanford ML Banner'),
    ('cert-aws-genai', 'cert_aws_genai_1791097899586.jpg', 'AWS Banner')
]

for cert_id, img_file, alt in certs:
    if f'assets/images/{img_file}' in html: continue # Skip if already injected
    
    thumb_html = f'\n            <div class="cert-card-thumb"><img src="assets/images/{img_file}" alt="{alt}" loading="lazy" /></div>\n            <div class="cert-highlight-card-body">'
    html = re.sub(
        rf'(<div class="cert-highlight-card" id="{cert_id}">)',
        rf'\1{thumb_html}',
        html
    )
    # Then close the body div right before the card closes
    html = re.sub(
        rf'(<div class="cert-highlight-card" id="{cert_id}">.*?)(</div>\s*(?:</div>\s*)?</div>)',
        # Use a more careful match for the closing div. The card has a few inner divs. 
        # Actually it's safer to just find the last closing div of the card.
        # Since regex on HTML is tricky, let's use string manipulation for the closing tag.
        # But wait, it's a small block, let's just do it manually.
        pass
    )

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
