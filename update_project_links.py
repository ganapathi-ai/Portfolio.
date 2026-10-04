import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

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
    new_overlay = f'<div class="project-thumb-overlay">\n              <a href="{link}" target="_blank" rel="noopener" class="thumb-link">{text}</a>\n            </div>'
    
    # Replace everything between <div class="project-thumb-overlay"> and its closing </div>
    # But carefully, so we only target the one inside this specific proj_id.
    
    # Strategy: split by proj_id, replace the first overlay after it, then join back
    parts = html.split(f'id="{proj_id}">')
    if len(parts) > 1:
        # parts[1] is the content after the ID
        sub_parts = parts[1].split('<div class="project-thumb-overlay">')
        if len(sub_parts) > 1:
            # We want to replace from here to the first </div>
            after_overlay = sub_parts[1].split('</div>', 1)
            if len(after_overlay) > 1:
                # Reconstruct
                parts[1] = sub_parts[0] + new_overlay + after_overlay[1]
                html = f'id="{proj_id}">'.join(parts)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)

