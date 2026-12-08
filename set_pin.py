#!/usr/bin/env python3
"""Change the app PIN.   Usage:  python set_pin.py 1234      (or:  python set_pin.py off)
Run it in the folder that contains index.html and sw.js, then upload the two changed files
(index.html and sw.js) to GitHub, replacing the old ones."""
import sys, re, hashlib, secrets, time, pathlib
if len(sys.argv)!=2: sys.exit(__doc__)
pin=sys.argv[1]
if pin!="off" and not re.fullmatch(r"\d{4,8}",pin): sys.exit("PIN must be 4 to 8 digits (or 'off').")
here=pathlib.Path(__file__).resolve().parent
if pin=="off": salt,hh="",""
else:
    salt=secrets.token_hex(8); x=hashlib.sha256((salt+":"+pin).encode()).hexdigest()
    for _ in range(20000): x=hashlib.sha256((x+salt).encode()).hexdigest()
    hh=x
f=here/"index.html"; t=f.read_text(encoding="utf-8")
t,n=re.subn(r'const PIN_SALT="[0-9a-f]*"; const PIN_HASH="[0-9a-f]*"',f'const PIN_SALT="{salt}"; const PIN_HASH="{hh}"',t)
if n!=1: sys.exit("Could not find the PIN settings in index.html")
f.write_text(t,encoding="utf-8")
s=here/"sw.js"
if s.exists():  # new cache name so phones pick up the change
    st=s.read_text(encoding="utf-8"); st=re.sub(r"const C='rmu-[^']*'",f"const C='rmu-p{int(time.time())}'",st); s.write_text(st,encoding="utf-8")
print("PIN turned off." if pin=="off" else "PIN changed. Upload index.html and sw.js.")
