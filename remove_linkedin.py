import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

html = re.sub(r'<!-- LinkedIn screenshot -->.*?</div>', '', html, flags=re.DOTALL)

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Removed LinkedIn screenshot placeholder")
