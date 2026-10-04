import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Check skill cards
matches = re.findall(r'<div class="skill-card[^"]*" id="([^"]+)">', html)
print(f"Total skill cards: {len(matches)}")
for sid in matches:
    block = html[html.find(f'id="{sid}"'):html.find(f'id="{sid}"')+300]
    if 'img src' not in block:
        print(f"Missing image in skill card: {sid}")

# Check professional certs
pro_matches = re.findall(r'<div class="cert-card"[^>]*>.*?</div>\s*</div>', html, re.DOTALL)
print(f"\nTotal professional cert cards found (excluding highlight cards): {len(pro_matches)}")
