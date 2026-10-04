import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Fix the unclosed skill-card-content
html = html.replace('<div class="skill-tags">', '<div class="skill-tags">') # dummy
# Actually, let's just find each skill card and make sure it has skill-card-content wrapper
# It's easier to just use CSS on the direct children instead of wrapping them.
# I can just say: .skill-card > * { position: relative; z-index: 1; }
# and .skill-card .skill-bg { position: absolute; inset: 0; z-index: 0; }
# That way I don't need a wrapper div at all! I can just undo the <div class="skill-card-content"> injection.

html = html.replace('<div class="skill-card-content">\n            <div class="skill-card-icon">', '<div class="skill-card-icon">')

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(html)
