import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Find all coursera links
links = re.findall(r'href="(https://coursera\.org/verify/[A-Z0-9]+)"', html)
print("Found links in HTML:")
for l in links: print(l)

