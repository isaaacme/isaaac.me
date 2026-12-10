#!/usr/bin/env python3
"""Render OG card HTML files to PNGs with headless Chrome's built-in screenshot mode.
Usage: python3 scripts/render-og.py [outdir]  — reads /tmp/og-render/manifest.json
No dependencies beyond Chrome itself."""
import json, os, subprocess, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else 'public/og'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

def main():
    names = json.load(open('/tmp/og-render/manifest.json'))
    os.makedirs(OUT, exist_ok=True)
    for name in names:
        out = os.path.join(OUT, f'{name}.png')
        r = subprocess.run([
            CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars',
            f'--screenshot={out}', '--window-size=1200,630', '--virtual-time-budget=4000',
            f'file:///tmp/og-render/{name}.html',
        ], capture_output=True)
        if not os.path.exists(out):
            print('FAILED', name, r.stderr.decode()[-200:])
            sys.exit(1)
        print('rendered', out)
    print(len(names), 'cards')

if __name__ == '__main__':
    main()
