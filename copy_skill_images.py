import os
import shutil

src_dir = r'C:\Users\lenovo\.gemini\antigravity-ide\brain\4e1b1147-c364-40ac-8def-07d255f65245'
dest_dir = r'c:\projects\New_portfolio\assets\images'

for file in os.listdir(src_dir):
    if file.startswith('skill_') and file.endswith('.jpg'):
        shutil.copy(os.path.join(src_dir, file), os.path.join(dest_dir, file))
        print(f"Copied {file}")
