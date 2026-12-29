"""Local visual/functional smoke test for the built, self-contained static portfolio."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

file = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, args=['--no-sandbox'])
    for width, height, label in [(1440,1000,'desktop'),(390,844,'mobile')]:
        page = browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
        errors=[]
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(file)
        page.locator('h1').wait_for()
        assert page.locator('html').get_attribute('lang')=='ja'
        assert page.locator('.paper').count()==2
        assert page.get_by_text('三菱UFJ銀行',exact=True).is_visible()
        assert page.locator('.credential-card h4 [data-language=ja]').first.is_visible()
        assert page.get_by_text('修士課程修了',exact=True).is_visible()
        assert page.get_by_text('バナー広告における画像と広告コピーの評価ベンチマーク構築',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=f'/tmp/portfolio-{label}.png',full_page=True)
        page.get_by_role('button',name='EN',exact=True).click()
        assert page.locator('html').get_attribute('lang')=='en'
        assert page.get_by_text('Building a benchmark for evaluating banner images and advertising copy',exact=True).is_visible()
        assert page.get_by_text('MUFG Bank',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=f'/tmp/portfolio-{label}-en.png',full_page=True)
        page.locator('nav').get_by_role('link',name='Education',exact=True).click()
        assert page.evaluate('location.hash')=='#education'
        page.get_by_role('button',name='JA',exact=True).click()
        assert page.locator('html').get_attribute('lang')=='ja'
        page.goto(file+'#/projects')
        page.wait_for_function("location.hash === '#projects'")
        assert not errors, errors
        internal=page.locator('a[href^="#"]').evaluate_all('(els)=>els.map(el=>el.getAttribute("href"))')
        for target in internal:
            assert page.locator(target).count()==1, target
        print(f'{label}: JA/EN, qualifications, publications, anchors, legacy URLs, no horizontal overflow and no JS errors — PASS')
        page.close()
    browser.close()
