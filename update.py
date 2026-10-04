import re

with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Re-order internships (Swap Sunshine and Srikakulam)
# Find the exact blocks using regex
sunshine_pattern = re.compile(r'(\s*<!-- KIMS Sunshine Hospitals, Hyderabad -->.*?)(?=\s*<!-- KIMS Hospitals Srikakulam -->)', re.DOTALL)
srikakulam_pattern = re.compile(r'(\s*<!-- KIMS Hospitals Srikakulam -->.*?)(?=\s*</div>\s*</section>)', re.DOTALL)

sun_match = sunshine_pattern.search(content)
sri_match = srikakulam_pattern.search(content)

if sun_match and sri_match:
    sun_str = sun_match.group(1)
    sri_str = sri_match.group(1)
    
    # Remove LinkedIn screenshot from Srikakulam block
    sri_clean = re.sub(r'\s*<!-- LinkedIn screenshot -->\s*<div class="intern-linkedin-proof">.*?</div>', '', sri_str, flags=re.DOTALL)
    
    # Change emojis from ?? to ? in both blocks
    sun_clean = sun_str.replace('??', '?')
    sri_clean = sri_clean.replace('??', '?')
    
    # Replace in content
    # Order should be Srikakulam THEN Sunshine
    # Original: sun_str followed by sri_str
    # New: sri_clean followed by sun_clean
    
    # We can replace the combined block
    start_idx = sun_match.start()
    end_idx = sri_match.end()
    
    new_block = sri_clean + "\n" + sun_clean
    content = content[:start_idx] + new_block + content[end_idx:]

# 2. Change Clinical Domain emoji
content = content.replace('<div class="skill-card-icon">??</div>', '<div class="skill-card-icon">?</div>')

with open('c:\\projects\\New_portfolio\\index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('Success')
