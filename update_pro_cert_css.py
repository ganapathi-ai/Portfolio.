import re

with open('c:\\projects\\New_portfolio\\style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Make pro-cert-card relative
match = re.search(r'(\.pro-cert-card \{[^}]+?)(})', css)
if match and 'position: relative' not in match.group(1):
    css = css[:match.end(1)] + '  position: relative;\n  overflow: hidden;\n' + css[match.end(1):]

# Add z-index to all children of pro-cert-card
if '.pro-cert-card > *:not(.cert-bg)' not in css:
    css += "\n.pro-cert-card > *:not(.cert-bg) { position: relative; z-index: 1; }\n"
    
with open('c:\\projects\\New_portfolio\\style.css', 'w', encoding='utf-8') as f:
    f.write(css)
print("Updated CSS for pro-cert-bg")
