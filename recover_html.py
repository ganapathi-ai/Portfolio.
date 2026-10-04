import json
import re

log_path = r'C:\Users\lenovo\.gemini\antigravity-ide\brain\4e1b1147-c364-40ac-8def-07d255f65245\.system_generated\logs\transcript_full.jsonl'
best_html = ""

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            # check tool calls and responses
            content = str(data)
            # Find any large html chunk
            matches = re.findall(r'(<!DOCTYPE html>.*?</html>)', content, re.DOTALL | re.IGNORECASE)
            for m in matches:
                if len(m) > len(best_html):
                    best_html = m
                    
            if 'index.html' in content:
                # also look for raw HTML strings
                if len(content) > len(best_html) and '<html' in content:
                    pass
        except:
            pass

print(f"Found HTML of length: {len(best_html)}")
if len(best_html) > 0:
    with open(r'c:\projects\New_portfolio\index_recovered.html', 'w', encoding='utf-8') as f:
        # replace escaped newlines if any
        out = best_html.replace('\\n', '\n').replace('\\t', '\t').replace('\\"', '"')
        f.write(out)
