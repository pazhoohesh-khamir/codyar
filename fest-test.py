from pathlib import Path
import base64, json, os, io, zipfile
from playwright.sync_api import sync_playwright
base = Path(__file__).resolve().parent
items = json.loads((base/'fest8.json').read_text('utf8'))
assert len(items)==9
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
    page=browser.new_page()
    page.set_default_timeout(4000)
    page.context.set_offline(True)
    page.goto((base/'dist/index.html').as_uri())
    page.get_by_text('انتخاب بسته',exact=True).click()
    for i,item in enumerate(items):
        page.locator('select').select_option(str(i))
        page.locator('summary').click()
        assert page.locator('ul li').count()==len(item['folders'])
        assert page.locator('a.festlink').last.get_attribute('href')=='https://pazhoohesh-khamir.github.io/FEST8/downloads/'+item['name']
        with page.expect_download() as download:
            page.locator('.getzip').click()
        file=download.value
        data=file.path().read_bytes()
        assert file.suggested_filename==item['name'] and data==base64.b64decode(item['zip'])
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            assert not z.testzip() and 'بررسی مستندات پروژه.html' in z.namelist()
        page.get_by_text('نقشه راه و شیوه‌نامه',exact=True).click()
        assert page.locator('.getzip').get_attribute('download')==item['name']
        page.get_by_text('راهنمای بررسی مستندات',exact=True).click()
    for width in [320,360,390,768,861,1024,1440]:
        page.set_viewport_size(dict(width=width,height=820))
        for s in ['خانه','مستندات','راهنما']:
            page.get_by_text(s,exact=True).first.click()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(s,width)
    print('PASS 9 offline downloads, 9 roadmap links, 7 screen widths')
