import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update Coursera Links to local PDFs
# For Professional Certifications
pro_certs = {
    '0NOON7UPCO2Z': 'Certifications/Professional_certifications/Coursera 0NOON7UPCO2Z.pdf',
    'JMLKU4VK5VT0': 'Certifications/Professional_certifications/Coursera JMLKU4VK5VT0.pdf',
    'DYNZ1CYS68UY': 'Certifications/Professional_certifications/Coursera DYNZ1CYS68UY.pdf',
    'WCZFI3NHBGQ7': 'Certifications/Professional_certifications/Coursera WCZFI3NHBGQ7.pdf'
}

for cert_id, path in pro_certs.items():
    html = html.replace(f'https://coursera.org/verify/{cert_id}', path)

# For Course Certifications
course_cert_ids = re.findall(r'href="https://coursera\.org/verify/([A-Z0-9]+)"', html)
for cert_id in set(course_cert_ids):
    # Some might be in Pro certs but just in case
    html = html.replace(f'https://coursera.org/verify/{cert_id}', f'Certifications/Coursera {cert_id}.pdf')

# 2. Update Project Links from GitHub to generic Live App links
# Replace 'GitHub' text with 'Live App ?' and href with '#'
html = re.sub(
    r'<a href="https://github\.com/ganapathi-ai"[^>]*class="thumb-link"[^>]*>.*?GitHub\s*</a>',
    r'<a href="#" class="thumb-link">Live App ?</a>',
    html, flags=re.DOTALL
)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Updated links in HTML")
