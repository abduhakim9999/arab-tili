#!/usr/bin/env python3
"""«Татбиқ» 11-bob («Жар ҳарфлари») rasmi: src/build/g11.html → fon/g11.jpg (400×600). Kod bilan chizilgan, bepul (27.12.2026)."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    g = b.new_context(viewport={'width': 400, 'height': 600}, device_scale_factor=2).new_page()
    g.goto('file://' + os.path.join(R, 'src/build/g11.html')); x = g.screenshot(); b.close()
Image.open(io.BytesIO(x)).convert('RGB').resize((400, 600), Image.LANCZOS).save(os.path.join(R, 'fon/g11.jpg'), quality=86)
