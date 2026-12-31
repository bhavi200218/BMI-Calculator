import assert from 'node:assert';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';

const LOCALES = ['en', 'es', 'fr', 'de', 'ko', 'hi'];

test('Direct Email Contact Desk: all 6 built contact pages render direct email without web form or relay fallback', () => {
  for (const lang of LOCALES) {
    const builtContact = path.resolve(`dist/${lang}/contact/index.html`);
    assert.ok(fs.existsSync(builtContact), `dist/${lang}/contact/index.html must exist`);
    const html = fs.readFileSync(builtContact, 'utf8');

    assert.strictEqual(html.includes('<form'), false, `${lang}/contact must NOT render an HTML <form>`);
    assert.strictEqual(html.includes('/api/contact'), false, `${lang}/contact must NOT reference /api/contact`);
    assert.strictEqual(html.includes('Not Auto-Delivered'), false, `${lang}/contact must NOT show relay fallback text`);

    assert.ok(html.includes('id="officialEmailText"'), `${lang}/contact must render #officialEmailText`);
    assert.ok(html.includes('data-mailto-action'), `${lang}/contact must render direct mailto CTA`);
    assert.ok(html.includes('id="copyEmailBtn"'), `${lang}/contact must render copy email button`);
    assert.ok(html.includes('data-mailto-topic'), `${lang}/contact must render pre-filled topic mailto links`);
    assert.ok(html.includes('vecna312002') && html.includes('gmail.com'), `${lang}/contact must contain vecna312002@gmail.com`);
    assert.strictEqual(html.includes('support@realbmicalculator.com'), false, `${lang}/contact must NOT contain support@realbmicalculator.com`);
    assert.strictEqual(html.includes('support</span><span>&#64;</span><span>realbmicalculator.com'), false, `${lang}/contact must NOT contain obfuscated support@realbmicalculator.com`);
  }
});
