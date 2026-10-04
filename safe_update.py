import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update Coursera links and Professional Certs links to point to local PDFs
# -------------------------------------------------------------------------
# First, just change all coursera verification URLs
html = re.sub(
    r'href="https://coursera\.org/verify/([A-Z0-9]+)"',
    r'href="Certifications/Coursera \1.pdf"',
    html
)
pro_certs = {
    '0NOON7UPCO2Z': 'Certifications/Professional_certifications/Coursera 0NOON7UPCO2Z.pdf',
    'JMLKU4VK5VT0': 'Certifications/Professional_certifications/Coursera JMLKU4VK5VT0.pdf',
    'DYNZ1CYS68UY': 'Certifications/Professional_certifications/Coursera DYNZ1CYS68UY.pdf',
    'WCZFI3NHBGQ7': 'Certifications/Professional_certifications/Coursera WCZFI3NHBGQ7.pdf'
}
for cid, cpath in pro_certs.items():
    html = html.replace(f'Certifications/Coursera {cid}.pdf', cpath)


# 2. Update specific Project Links
# -------------------------------------------------------------------------
updates = {
    'proj-dfu': 'https://image-segmentation-h4pz.onrender.com/',
    'proj-burnout': 'https://burnout-frontend-yhs7.onrender.com/',
    'proj-dtuning': 'https://research-ai-app.onrender.com/',
    'proj-echolens': 'https://lnkd.in/p/grQSmDPZ',
    'proj-vap': 'mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: Chlorhexidine VAP Prevention',
    'proj-stock': 'mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: NSE Stock Forecasting',
    'proj-hip': 'mailto:kakarlagana18@gmail.com?subject=Request Access to Live Link: Elective Hip Replacement'
}
for proj_id, link in updates.items():
    text = "Request Live Link ?" if "mailto:" in link else "Live App ?"
    # we need to replace the href inside the thumb-link inside the overlay
    match = re.search(rf'(id="{proj_id}".*?<a href=")([^"]+)("[^>]*class="thumb-link"[^>]*>)(.*?)(</a>)', html, re.DOTALL)
    if match:
        html = html[:match.start(2)] + link + html[match.end(2):match.start(4)] + text + html[match.end(4):]
    else:
        # Check if it has a span instead of a link (e.g. EchoLens)
        match2 = re.search(rf'(id="{proj_id}".*?<div class="project-thumb-overlay">\s*)(<span class="thumb-label">.*?</span>)(\s*</div>)', html, re.DOTALL)
        if match2:
            new_a = f'<a href="{link}" target="_blank" rel="noopener" class="thumb-link">{text}</a>'
            html = html[:match2.start(2)] + new_a + html[match2.end(2):]

# 3. Change remaining GitHub links to # and text to Live App ?
html = re.sub(
    r'<a href="https://github\.com[^"]*"([^>]*class="thumb-link"[^>]*)>.*?GitHub\s*</a>',
    r'<a href="#"\1>Live App ?</a>',
    html, flags=re.DOTALL
)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated links successfully!")
