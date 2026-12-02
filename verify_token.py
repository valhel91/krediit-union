"""Check that a visitor JWT verifies against public_key.pem.

Usage: python verify_token.py <token> [public_key.pem]
"""
import base64
import json
import sys

import jwt

token = sys.argv[1]
key_path = sys.argv[2] if len(sys.argv) > 2 else "public_key.pem"
public_key = open(key_path).read()

header, payload, _ = token.split(".")
pad = lambda s: s + "=" * (-len(s) % 4)
print("Header:", json.loads(base64.urlsafe_b64decode(pad(header))))
print("Payload:", json.loads(base64.urlsafe_b64decode(pad(payload))))

try:
    jwt.decode(token, public_key, algorithms=["ES256"], options={"verify_aud": False})
    print("Token is valid!")
except jwt.ExpiredSignatureError:
    print("Token has expired")
except jwt.InvalidSignatureError:
    print("Invalid signature")
