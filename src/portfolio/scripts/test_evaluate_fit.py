import requests

with open("scripts/jd.txt", "r") as f:
    jd_text = f.read()

response = requests.post(
    "http://localhost:8000/evaluate_fit",
    json={"job_description": jd_text},
)

print(response.status_code)
print(response.json())