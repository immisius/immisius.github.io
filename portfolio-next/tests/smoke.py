"""Local visual/functional smoke test for the built, self-contained static portfolio."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

file = (Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, args=['--no-sandbox'])
    for width, height, label in [(1440,1000,'desktop'),(768,1024,'tablet'),(390,844,'mobile')]:
        page = browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
        errors=[]
        page.on('pageerror',lambda error: errors.append(str(error)))
        page.goto(file)
        page.locator('h1').wait_for()
        assert page.locator('html').get_attribute('lang')=='ja'
        assert page.locator('.paper').count()==2
        assert page.get_by_text('三菱UFJ銀行',exact=True).is_visible()
        assert page.locator('.credential-card').count()==6
        assert page.locator('#credentials').get_by_role('heading',name='応用情報技術者試験（AP）',exact=True).is_visible()
        assert page.locator('#career #experience .timeline-item').count()==1
        assert page.locator('#career #education .timeline-item').count()==2
        assert page.locator('main > section').evaluate_all('(els)=>els.map(e=>e.id)')==['top','skills','career','credentials','research','materials','hobbies','contact']
        assert page.locator('nav a').evaluate_all('(els)=>els.map(e=>e.getAttribute("href"))')==['#skills','#career','#credentials','#research','#materials','#hobbies']
        assert page.locator('#materials').get_by_role('heading',name='勉強会資料',exact=True).is_visible()
        if page.locator('#materials .material-card').count()==0:
            assert page.locator('#materials .material-empty').get_by_text('公開資料はまだありません。',exact=True).is_visible()
            assert page.locator('#materials a').count()==0
        else:
            assert page.locator('#materials .material-empty').count()==0
            assert page.locator('#materials .material-card').count()==page.locator('#materials .material-card a[href]').count()
        assert page.locator('#hobbies .fan-card').count()==1
        assert page.locator('#hobbies').get_by_role('heading',name='大宮アルディージャ',exact=True).is_visible()
        assert page.get_by_role('link',name='大宮アルディージャ サポーター',exact=True).is_visible()
        assert page.locator('#hobbies').get_by_role('heading',name='サッカー・フットサル',exact=True).is_visible()
        assert page.locator('#hobbies').get_by_role('heading',name='F1観戦',exact=True).is_visible()
        assert page.locator('.primary-button').evaluate("el => getComputedStyle(el).backgroundColor") == 'rgb(247, 123, 40)'
        assert page.locator('.fan-card').evaluate("el => getComputedStyle(el).backgroundImage").find('linear-gradient') >= 0
        assert page.locator('.fan-card').evaluate("el => el.scrollWidth <= el.clientWidth")
        assert page.locator('.credential-value').count()==2
        assert page.locator('.credential-card').get_by_text('合格',exact=True).count()==0
        assert page.get_by_text('865',exact=True).is_visible()
        assert page.get_by_text('修了',exact=True).is_visible()
        assert page.get_by_text('統計検定 準1級',exact=True).is_visible()
        assert page.get_by_text('統計検定 データサイエンスエキスパート（DSエキスパート）',exact=True).is_visible()
        assert page.get_by_text('G検定',exact=True).is_visible()
        assert page.locator('#career .timeline-item').count()==3
        assert page.locator('.experience-duties li').count()==7
        assert page.get_by_text('顧客データ分析・セグメンテーションに基づくターゲティングと施策の最適化',exact=True).count()==0
        assert page.get_by_text('Customer analytics and segmentation for targeting and campaign optimization',exact=True).count()==0
        assert page.locator('#projects').count()==0
        assert page.locator('a[href="#projects"]').count()==0
        assert page.locator('.competition-links a').count()==2
        for obsolete in ('IPDefine','家庭教師','SIGNATE','Nishika','Grades2pdfonTitech','PrivateOrPublic','EnglishWordbook','YouTube Summarizer'):
            assert obsolete not in page.locator('body').inner_text()
        assert page.get_by_text('エビデンスに基づくマーケティング（EBM）の考え方を活用した戦略立案',exact=True).is_visible()
        assert page.get_by_text('統計モデルに基づく顧客生涯価値（LTV）の算出、LTVを指標とした効果測定およびLTV向上に向けた戦略立案',exact=True).is_visible()
        assert page.get_by_text('顧客特性や施策への反応を踏まえた配信戦略最適化アルゴリズムの設計',exact=True).is_visible()
        assert page.get_by_text('修士（工学）',exact=True).is_visible()
        assert page.get_by_text('学士（工学）',exact=True).is_visible()
        assert page.locator('.skill-card').count()==4
        assert page.locator('.skill-tags li').count()==18
        assert page.locator('#skills').get_by_text('マーケティングサイエンス',exact=True).is_visible()
        assert page.locator('#skills [data-language=ja]').get_by_text('MMM',exact=True).is_visible()
        assert page.locator('#skills [data-language=ja]').get_by_text('SQL',exact=True).is_visible()
        assert 'SDM' not in page.locator('body').inner_text()
        assert page.get_by_text('バナー広告における画像と広告コピーの評価ベンチマーク構築',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=f'/tmp/portfolio-{label}.png',full_page=True)
        page.get_by_role('button',name='EN',exact=True).click()
        assert page.locator('html').get_attribute('lang')=='en'
        assert page.get_by_text('Building a benchmark for evaluating banner images and advertising copy',exact=True).is_visible()
        assert page.get_by_text('MUFG Bank',exact=True).is_visible()
        assert page.get_by_text('Master of Engineering',exact=True).is_visible()
        assert page.get_by_text('Bachelor of Engineering',exact=True).is_visible()
        assert page.locator('#skills').get_by_text('Marketing Science',exact=True).is_visible()
        assert page.locator('#skills').get_by_text('Campaign delivery optimization',exact=True).is_visible()
        assert page.get_by_text('Statistics Certification – Data Science Expert',exact=True).is_visible()
        assert page.locator('#credentials').get_by_role('heading',name='Applied Information Technology Engineer Examination (AP)',exact=True).is_visible()
        assert page.get_by_role('heading',name='Career & education',exact=True).is_visible()
        assert page.get_by_role('heading',name='Study materials',exact=True).is_visible()
        if page.locator('#materials .material-card').count()==0:
            assert page.locator('#materials .material-empty').get_by_text('No materials have been published yet.',exact=True).is_visible()
        assert page.locator('#hobbies').get_by_role('heading',name='Omiya Ardija',exact=True).is_visible()
        assert page.get_by_role('link',name='Omiya Ardija supporter',exact=True).is_visible()
        assert page.locator('#hobbies').get_by_role('heading',name='Football & futsal',exact=True).is_visible()
        assert page.locator('#hobbies').get_by_role('heading',name='Formula 1',exact=True).is_visible()
        assert page.locator('.fan-card').evaluate("el => el.scrollWidth <= el.clientWidth")
        assert page.locator('.credential-card').get_by_text('Passed',exact=True).count()==0
        assert page.get_by_text('Completed',exact=True).is_visible()
        assert page.get_by_text('865',exact=True).is_visible()
        assert page.get_by_text('Marketing strategy development informed by evidence-based marketing (EBM)',exact=True).is_visible()
        assert page.get_by_text('Estimating customer lifetime value (LTV) using statistical models, measuring effectiveness using LTV, and developing strategies to increase LTV',exact=True).is_visible()
        assert page.get_by_text('Designing algorithms to optimize campaign delivery strategies based on customer characteristics and campaign response',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=f'/tmp/portfolio-{label}-en.png',full_page=True)
        page.locator('nav').get_by_role('link',name='Skills',exact=True).click()
        assert page.evaluate('location.hash')=='#skills'
        page.locator('nav').get_by_role('link',name='Career',exact=True).click()
        assert page.evaluate('location.hash')=='#career'
        page.locator('nav').get_by_role('link',name='Credentials',exact=True).click()
        assert page.evaluate('location.hash')=='#credentials'
        page.locator('nav').get_by_role('link',name='Materials',exact=True).click()
        assert page.evaluate('location.hash')=='#materials'
        page.locator('nav').get_by_role('link',name='Hobbies',exact=True).click()
        assert page.evaluate('location.hash')=='#hobbies'
        page.get_by_role('button',name='JA',exact=True).click()
        assert page.locator('html').get_attribute('lang')=='ja'
        page.goto(file+'#/education')
        page.wait_for_function("location.hash === '#education'")
        assert page.locator('#career #education').count()==1
        page.goto(file+'#/experience')
        page.wait_for_function("location.hash === '#experience'")
        assert page.locator('#career #experience').count()==1
        page.goto(file+'#/projects')
        page.wait_for_function("location.hash === '#top'")
        assert not errors, errors
        internal=page.locator('a[href^="#"]').evaluate_all('(els)=>els.map(el=>el.getAttribute("href"))')
        for target in internal:
            assert page.locator(target).count()==1, target
        print(f'{label}: JA/EN, qualifications, publications, anchors, legacy URLs, no horizontal overflow and no JS errors — PASS')
        page.close()
    browser.close()
