with open('c:\\projects\\New_portfolio\\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()
print("".join(lines[-15:]))
