#!/usr/bin/env python3
"""Zero-dependency local HTTP launcher for Iran Wetlands Observatory (IWO)."""
import functools
import http.server
import socketserver
import webbrowser
from pathlib import Path

WEB_DIR = Path(__file__).resolve().parent / 'web-app'
PORT = 4173
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(WEB_DIR))
with socketserver.TCPServer(('127.0.0.1', PORT), handler) as httpd:
    url = f'http://127.0.0.1:{PORT}/'
    print(f'Iran Wetlands Observatory running at {url} (Press Ctrl+C to stop)')
    try:
        webbrowser.open(url)
    except Exception:
        pass
    httpd.serve_forever()
