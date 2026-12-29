import assert from 'node:assert';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

function loadContactHandler() {
  const result = esbuild.buildSync({
    entryPoints: ['functions/api/contact.ts'],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'neutral'
  });
  const mod = { exports: {} };
  const fn = new Function('module', 'exports', result.outputFiles[0].text);
  fn(mod, mod.exports);
  return mod.exports.onRequestPost;
}

const onRequestPost = loadContactHandler();

test('Contact API: rejects invalid name, email, and short message with 422', async () => {
  const req = new Request('https://realbmicalculator.com/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'bad-email', message: 'short' })
  });
  const res = await onRequestPost({ request: req, env: {} });
  assert.strictEqual(res.status, 422);
  const data = await res.json();
  assert.strictEqual(data.success, false);
  assert.ok(typeof data.error === 'string' && data.error.length > 0);
});

test('Contact API: returns 503 with requiresConfig when no relay env vars are set (honest fallback)', async () => {
  const req = new Request('https://realbmicalculator.com/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: 'user@example.com',
      subject: '[Academic Feedback] Test',
      message: 'Testing that missing env returns 503 rather than pretending to deliver.'
    })
  });
  const res = await onRequestPost({ request: req, env: {} });
  assert.strictEqual(res.status, 503);
  const data = await res.json();
  assert.strictEqual(data.success, false);
  assert.strictEqual(data.requiresConfig, true);
  assert.strictEqual(data.supportEmail, 'support@realbmicalculator.com');
});

test('Contact API: delivers via Resend API when RESEND_API_KEY is configured and fetch succeeds', async () => {
  const origFetch = globalThis.fetch;
  let capturedUrl = '';
  let capturedOpts = null;
  globalThis.fetch = async (url, opts) => {
    capturedUrl = String(url);
    capturedOpts = opts;
    return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
  };

  try {
    const req = new Request('https://realbmicalculator.com/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Priya Nair',
        email: 'priya@example.com',
        subject: '[Academic Feedback] Formula & Methodology Inquiry',
        message: 'Checking WHO Asian cutoff reference citation formatting on the site.'
      })
    });
    const res = await onRequestPost({ request: req, env: { RESEND_API_KEY: 're_test_key' } });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(capturedUrl, 'https://api.resend.com/emails');
    const sent = JSON.parse(capturedOpts.body);
    assert.strictEqual(sent.reply_to, 'priya@example.com');
    assert.ok(sent.subject.includes('Academic Feedback'));
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Contact API: silently accepts honeypot spam without calling upstream fetch', async () => {
  const origFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    return new Response('{}', { status: 200 });
  };

  try {
    const req = new Request('https://realbmicalculator.com/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@example.com',
        message: 'Spam message long enough to pass validation.',
        _honey: 'filled-by-bot'
      })
    });
    const res = await onRequestPost({ request: req, env: { RESEND_API_KEY: 're_test_key' } });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(fetchCalled, false);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Contact API: supports multipart/form-data submissions via webhook', async () => {
  const origFetch = globalThis.fetch;
  let capturedUrl = '';
  globalThis.fetch = async (url) => {
    capturedUrl = String(url);
    return new Response('ok', { status: 200 });
  };

  try {
    const fd = new FormData();
    fd.set('name', 'Lucas Meyer');
    fd.set('email', 'lucas@example.de');
    fd.set('subject', '');
    fd.set('message', 'FormData contact submission works cleanly on Cloudflare Pages.');

    const req = new Request('https://realbmicalculator.com/api/contact', {
      method: 'POST',
      body: fd
    });
    const res = await onRequestPost({ request: req, env: { CONTACT_WEBHOOK_URL: 'https://hooks.example.test/contact' } });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(capturedUrl, 'https://hooks.example.test/contact');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('ContactForm built HTML: renders interactive form posting to /api/contact and distinct fallback handling', () => {
  const builtEnContact = path.resolve('dist/en/contact/index.html');
  assert.ok(fs.existsSync(builtEnContact), 'dist/en/contact/index.html must exist');
  const html = fs.readFileSync(builtEnContact, 'utf8');
  assert.ok(html.includes('id="contactForm"'), 'Must render interactive #contactForm');
  assert.ok(html.includes('/api/contact'), 'Must post to /api/contact');
  assert.ok(html.includes('data-delivered-title'), 'Must distinguish delivered confirmation');
  assert.ok(html.includes('data-fallback-title'), 'Must distinguish fallback email option');
});

test('Contact API: delivers natively via Cloudflare SEND_EMAIL binding when configured', async () => {
  let sentPayload = null;
  const mockSendEmail = {
    send: async (payload) => {
      sentPayload = payload;
      return { messageId: 'cf-msg-001' };
    }
  };

  const req = new Request('https://realbmicalculator.com/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Rohan Sharma',
      email: 'rohan@example.com',
      subject: '[Technical Support] Native Email Test',
      message: 'Testing direct Cloudflare native email delivery without any third-party app.'
    })
  });

  const res = await onRequestPost({
    request: req,
    env: {
      SEND_EMAIL: mockSendEmail,
      CONTACT_EMAIL: 'owner@example.com'
    }
  });
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.success, true);
  assert.strictEqual(sentPayload.to, 'owner@example.com');
  assert.strictEqual(sentPayload.from.email, 'contact@realbmicalculator.com');
  assert.strictEqual(sentPayload.replyTo, 'rohan@example.com');
  assert.ok(sentPayload.html.includes('Rohan Sharma'));
});

test('Contact API: delivers natively via Cloudflare Email Sending REST API when CF_EMAIL_TOKEN is configured', async () => {
  const origFetch = globalThis.fetch;
  let capturedUrl = '';
  let capturedOpts = null;
  globalThis.fetch = async (url, opts) => {
    capturedUrl = String(url);
    capturedOpts = opts;
    return new Response(JSON.stringify({
      success: true,
      result: { delivered: ['owner@example.com'], permanent_bounces: [], queued: [] }
    }), { status: 200 });
  };

  try {
    const req = new Request('https://realbmicalculator.com/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'Ananya Verma',
        email: 'ananya@example.com',
        subject: '[Technical Support] REST Native Test',
        message: 'Testing Cloudflare native Email Sending REST API delivery.'
      })
    });

    const res = await onRequestPost({
      request: req,
      env: {
        CF_EMAIL_TOKEN: 'cf_token_test',
        CF_ACCOUNT_ID: 'acc_12345',
        CONTACT_EMAIL: 'owner@example.com'
      }
    });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(capturedUrl, 'https://api.cloudflare.com/client/v4/accounts/acc_12345/email/sending/send');
    const body = JSON.parse(capturedOpts.body);
    assert.strictEqual(body.to, 'owner@example.com');
    assert.strictEqual(body.from.address, 'contact@realbmicalculator.com');
    assert.strictEqual(body.reply_to, 'ananya@example.com');
  } finally {
    globalThis.fetch = origFetch;
  }
});
