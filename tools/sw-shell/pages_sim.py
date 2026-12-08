#!/usr/bin/env python3
"""A local stand-in for the two Cloudflare Pages behaviours that matter to the service worker (MK-P1b).

  /index.html        answers 308 to /            (Pages strips index.html)
  unknown path       404.html when the folder has one, else the home page with status 200 (single-page fallback)
  /sw.js             gets a trailing comment "// sim-release N"; GET /__bump raises N, so a test can ship a "release"

Standard library only. Binds 127.0.0.1. Used by tools/sw-shell/prove.py; it is a test aid, never deployed.
"""
import http.server
import os
import threading

MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
        '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
        '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8',
        '.xml': 'application/xml', '.mp3': 'audio/mpeg'}


def make_server(root, port=0):
    root = os.path.abspath(root)
    state = {'release': 1}

    class H(http.server.BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def _send(self, code, body, ctype, extra=None):
            self.send_response(code)
            self.send_header('Content-Type', ctype)
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-cache')
            for k, v in (extra or {}).items():
                self.send_header(k, v)
            self.end_headers()
            if self.command != 'HEAD':
                self.wfile.write(body)

        def _file(self, code, path):
            with open(path, 'rb') as f:
                body = f.read()
            if os.path.basename(path) == 'sw.js' and path == os.path.join(root, 'sw.js'):
                body += ('\n// sim-release %d\n' % state['release']).encode()
            self._send(code, body, MIME.get(os.path.splitext(path)[1], 'application/octet-stream'))

        def do_GET(self):
            p = self.path.split('?', 1)[0].split('#', 1)[0]
            if p == '/__bump':
                state['release'] += 1
                self._send(200, str(state['release']).encode(), 'text/plain')
                return
            if p == '/index.html':
                self._send(308, b'', 'text/plain', {'Location': '/'})
                return
            rel = p.lstrip('/') or 'index.html'
            full = os.path.normpath(os.path.join(root, rel))
            if not full.startswith(root + os.sep) and full != root:
                self._send(400, b'bad path', 'text/plain')
                return
            if os.path.isdir(full):
                full = os.path.join(full, 'index.html')
            if os.path.isfile(full):
                self._file(200, full)
                return
            nf = os.path.join(root, '404.html')
            if os.path.isfile(nf):
                self._file(404, nf)
            else:
                self._file(200, os.path.join(root, 'index.html'))

        do_HEAD = do_GET

    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


if __name__ == '__main__':
    import sys
    s = make_server(sys.argv[1] if len(sys.argv) > 1 else '.', int(sys.argv[2]) if len(sys.argv) > 2 else 8743)
    print('http://127.0.0.1:%d/' % s.server_address[1])
    threading.Event().wait()
