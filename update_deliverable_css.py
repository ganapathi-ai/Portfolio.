import re

with open('c:\\projects\\New_portfolio\\style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Update .deliverable-item
if '.deliverable-item > *:not(.cert-bg)' not in css:
    css = css.replace(
        '.deliverable-item {',
        '.deliverable-item {\n  position: relative;\n  overflow: hidden;\n  border-radius: var(--radius);\n  background: var(--surface-2);\n  box-shadow: var(--shadow);\n  padding: 1rem;\n'
    )
    css += "\n.deliverable-item > *:not(.cert-bg) { position: relative; z-index: 1; }\n"

with open('c:\\projects\\New_portfolio\\style.css', 'w', encoding='utf-8') as f:
    f.write(css)
