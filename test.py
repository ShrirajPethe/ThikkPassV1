from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome')
 page=b.new_page(reduced_motion='reduce')
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('request',lambda r:errors.append(r.url) if not r.url.startswith('file:') else None)
 page.goto(Path('index.html').resolve().as_uri())
 page.screenshot(path='preview.png')
 page.fill('#entry','example')
 assert '/4' in page.inner_text('#status'),page.inner_text('#status')
 page.fill('#entry','x'*101)
 assert 'No score' in page.inner_text('#status')
 page.click('#clear')
 assert not page.input_value('#entry')
 for width in (375,1280):
  page.set_viewport_size(dict(width=width,height=800))
  for i in range(16):
   page.select_option('#theme',str(i))
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert not errors,errors
 print('OK')
