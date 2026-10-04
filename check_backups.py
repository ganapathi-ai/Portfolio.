import os
# Check if there are any hidden backups or temp files
files = os.listdir('.')
for f in files:
    if 'index' in f:
        print(f)
