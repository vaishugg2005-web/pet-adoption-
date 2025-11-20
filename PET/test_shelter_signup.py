#!/usr/bin/env python
import requests
import json

# Test shelter registration via API
url = 'http://localhost:8000/api/signup/'
data = {
    'name': 'Test Shelter 2',
    'email': 'testshelter2@example.com',
    'password': 'shelter123',
    'phone': '555-8888',
    'address': '888 Shelter Lane, City',
    'role': 'shelter'
}

headers = {
    'Content-Type': 'application/json',
}

try:
    response = requests.post(url, json=data, headers=headers)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
