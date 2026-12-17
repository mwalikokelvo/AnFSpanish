"""Run with Python Playwright and Chromium, passing a served app URL or built HTML file URL."""
import json
import os
import re
import shutil
import sys
from playwright.sync_api import sync_playwright, expect

STORE = "anf-spanish-fsrs"


def exercise(browser, url, mobile):
    options = dict(is_mobile=mobile, has_touch=mobile, viewport={"width": 390 if mobile else 1280, "height": 840})
    source = browser.new_context(**options)
    page = source.new_page()
    page.goto(url)
    expect(page.locator('#vocab-count')).to_have_text(re.compile(r'[0-9]+ words'), timeout=30000)
    page.locator('[data-view="selftalk"]').click()
    for spanish, english in [('niño', 'child'), ('café', '<b>coffee</b>')]:
        page.locator('[name="gap-es-1"]').fill(spanish)
        page.locator('[name="gap-en-1"]').fill(english)
        page.get_by_role('button', name='Add to Review').first.click()
    page.locator('[data-view="review"]').click()
    page.get_by_text('Start review', exact=True).click()
    page.get_by_text('Show answer', exact=True).click()
    page.get_by_role('button', name='Good ·').click()
    stored = lambda p: p.evaluate('(key) => localStorage.getItem(key)', STORE)
    original = json.loads(stored(page))
    assert set(original) == {'niño', 'cafe'} and original['niño']['reps'] == 1
    page.locator('#review-backup summary').click()
    with page.expect_download() as download:
        page.locator('#review-export').click()
    data = download.value.path().read_bytes()
    source.close()

    target = browser.new_context(**options)
    page = target.new_page()

    def open_backup():
        page.locator('[data-view="review"]').click()
        page.locator('#review-backup summary').click()

    def restore(payload, status):
        with page.expect_file_chooser() as chooser:
            page.locator('#review-import').click()
        chooser.value.set_files({'name': 'cards.json', 'mimeType': 'application/json', 'buffer': payload})
        expect(page.get_by_role('status').filter(has_text=status)).to_be_visible()

    page.goto(url)
    expect(page.locator('#vocab-count')).to_have_text(re.compile(r'[0-9]+ words'), timeout=30000)
    # Fresh profile: Home welcomes with a suggested story but writes no
    # vocabulary cards of its own, on Home, in Review, or in analytics --
    # otherwise the empty-deck restore below could never run.
    assert stored(page) is None
    expect(page.locator('#home-loop-body')).to_contain_text('Start here:')
    page.locator('[data-view="more"]').click()
    assert stored(page) is None
    open_backup()
    assert stored(page) is None
    backup = json.loads(data)
    cards = backup['cards']
    before = stored(page)
    for invalid in [b'{', json.dumps(dict(backup, version=2)).encode(),
                    json.dumps(dict(backup, cards=cards + cards)).encode(),
                    json.dumps(dict(backup, cards=cards + [['bad', {}]])).encode()]:
        restore(invalid, 'Could not restore')
        assert stored(page) == before
    restore(b' ' * (10 * 1024 * 1024 + 1), 'exceeds')
    assert stored(page) == before
    restore(data, 'Restored 2')
    restore(json.dumps(dict(backup, cards=[])).encode(), 'already has 2 cards, so nothing was changed')
    assert json.loads(stored(page)) == original
    page.reload()
    expect(page.locator('#vocab-count')).to_have_text(re.compile(r'[0-9]+ words'), timeout=30000)
    page.locator('[data-view="review"]').click()
    assert json.loads(stored(page)) == original
    expect(page.locator('#review-stats')).to_have_text('2 words in review · 1 due now · 1 Solid')
    page.get_by_text('Start review', exact=True).click()
    expect(page.locator('#review-body h3')).to_have_text('café')
    page.get_by_text('Show answer', exact=True).click()
    expect(page.get_by_text('<b>coffee</b>', exact=True)).to_be_visible()
    page.get_by_role('button', name='Again ·').click()
    assert json.loads(stored(page))['cafe']['lastGrade'] == 1
    target.close()
    print(f'PASS {url} mobile={mobile}', flush=True)


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'))
        if not sys.argv[1:]:
            sys.exit('Pass a served app URL or built single-file URL')
        for url in sys.argv[1:]:
            for mobile in (False, True):
                exercise(browser, url, mobile)
        browser.close()
