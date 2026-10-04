import re

with open('c:\\projects\\New_portfolio\\style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Add box-shadow to cards
selectors = ['\.project-card', '\.intern-card', '\.cert-card', '\.cert-highlight-card', '\.skill-card']

for sel in selectors:
    # find the rule
    match = re.search(rf'({sel} {{[^}}]+?)(}})', css)
    if match and 'box-shadow' not in match.group(1):
        # Insert box-shadow just before the closing brace
        css = css[:match.end(1)] + '  box-shadow: var(--shadow);\n' + css[match.end(1):]

with open('c:\\projects\\New_portfolio\\style.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("Added box shadows")
