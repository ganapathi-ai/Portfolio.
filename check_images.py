import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Check projects images
matches = re.findall(r'<div class="project-thumb">.*?<img src="([^"]+)"', html, re.DOTALL)
print(f"Found {len(matches)} project images:")
for m in matches: print(m)

# Check research images
matches = re.findall(r'<div class="research-card-thumb">.*?<img src="([^"]+)"', html, re.DOTALL)
print(f"\nFound {len(matches)} research images:")
for m in matches: print(m)

