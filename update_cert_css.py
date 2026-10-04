import re

with open('c:\\projects\\New_portfolio\\style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Make cert-card relative
match = re.search(r'(\.cert-card \{[^}]+?)(})', css)
if match and 'position: relative' not in match.group(1):
    css = css[:match.end(1)] + '  position: relative;\n  overflow: hidden;\n' + css[match.end(1):]

# Add z-index to all children of cert-card
if '.cert-card > *:not(.cert-bg)' not in css:
    css += "\n.cert-card > *:not(.cert-bg) { position: relative; z-index: 1; }\n"
    
# Add cert-bg rules
if '.cert-bg {' not in css:
    css += """
.cert-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: 0;
  opacity: 0.15;
}
.cert-bg img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.8s ease;
}
.cert-card:hover .cert-bg img {
  transform: scale(1.05);
}
"""

with open('c:\\projects\\New_portfolio\\style.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("Updated CSS for cert-bg")
