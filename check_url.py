import urllib.request
try:
    urllib.request.urlopen('https://coursera.org/verify/0GHGXYLK3HZL')
    print("Link is valid")
except Exception as e:
    print(f"Error: {e}")
