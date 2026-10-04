import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Just print out a portion of the Unified Mentor deliverables
match = re.search(r'(<h4 class="deliverables-title">Projects Delivered</h4>.*?)<div class="intern-card" id="intern-ethara">', html, re.DOTALL)
if match:
    print(match.group(1)[:1500])
