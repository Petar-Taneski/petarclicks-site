"""Serve exported pages with production security headers for local QA."""
import json, os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
root=Path(__file__).resolve().parent.parent

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root/'out'),**kwargs)
    def end_headers(self):
        for h in json.loads((root/'security-headers.json').read_text())['headers'][0]['headers']:
            if h['key']!='Strict-Transport-Security':self.send_header(h['key'],h['value'])
        super().end_headers()
ThreadingHTTPServer(('127.0.0.1',int(os.getenv('PORT','4174'))),Handler).serve_forever()
