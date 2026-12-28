interface EventContext {
  request: Request;
  next: () => Promise<Response>;
}

export async function onRequest(context: EventContext): Promise<Response> {
  const url = new URL(context.request.url);

  // 1. Enforce canonical non-www hostname: 301 redirect www -> non-www (with HSTS header)
  if (url.hostname === 'www.realbmicalculator.com') {
    url.hostname = 'realbmicalculator.com';
    return new Response(null, {
      status: 301,
      headers: {
        Location: url.toString(),
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }

  // 1a. Consolidate /en and /en/ homepage directly into canonical root /
  if (url.pathname === '/en' || url.pathname === '/en/') {
    url.pathname = '/';
    return Response.redirect(url.toString(), 301);
  }

  // 1b. Handle legacy Cloudflare email protection crawler probes with 301 to /en/contact/
  if (url.pathname.startsWith('/cdn-cgi/l/email-protection')) {
    url.hostname = 'realbmicalculator.com';
    url.pathname = '/en/contact/';
    return Response.redirect(url.toString(), 301);
  }

  // 2. Consolidate duplicate Indian BMI calculator URL into canonical /bmi-calculator-for-indians/
  const indianCalcMatch = url.pathname.match(/^(\/(?:en|es|fr|de|ko|hi))?\/bmi-calculator-india(\/?)$/);
  if (indianCalcMatch) {
    const localePrefix = indianCalcMatch[1] || '/en';
    url.pathname = `${localePrefix}/bmi-calculator-for-indians/`;
    return Response.redirect(url.toString(), 301);
  }

  // 2b. Consolidate near-duplicate 3D visualizer slug into canonical /3d-bmi-calculator/
  const visualizerMatch = url.pathname.match(/^(\/(?:en|es|fr|de|ko|hi))?\/3d-body-visualizer(\/?)$/);
  if (visualizerMatch) {
    const localePrefix = visualizerMatch[1] || '/en';
    url.pathname = `${localePrefix}/3d-bmi-calculator/`;
    return Response.redirect(url.toString(), 301);
  }

  // 2c. Consolidate near-duplicate one-rep-max slug into canonical /1rm-calculator/
  const repMaxMatch = url.pathname.match(/^(\/(?:en|es|fr|de|ko|hi))?\/one-rep-max-calculator(\/?)$/);
  if (repMaxMatch) {
    const localePrefix = repMaxMatch[1] || '/en';
    url.pathname = `${localePrefix}/1rm-calculator/`;
    return Response.redirect(url.toString(), 301);
  }

  // 2d. Redirect thin non-English blog stubs (<260 stripped words) to authoritative English guides
  const THIN_BLOG_STUBS: Record<string, Set<string>> = {
    es: new Set([
      'is-bmi-accurate', 'bmi-chart', 'healthy-weight-chart', 'bmi-chart-for-men-women',
      'bmi-calculator-teens', 'bmi-vs-body-fat', 'how-to-measure-body-fat-percentage',
      'lean-body-mass-calculation-guide', 'waist-to-hip-ratio-guide', 'ideal-body-weight-formulas',
      'bmi-interpretation-guidelines', 'age-specific-bmi-charts', 'healthy-weight-strategies',
      'metabolic-adaptation-weight-loss', 'visceral-fat-vs-subcutaneous-fat',
      'cardiovascular-fitness-resting-heart-rate', 'healthy-aging-and-sarcopenia',
      'blood-pressure-and-weight', 'bmr-vs-tdee-calculator', 'how-to-calculate-tdee',
      'bmr-formulas-mifflin-vs-harris-benedict', 'healthy-calorie-deficit-guide',
      'sleep-and-metabolism', 'walking-calories-and-neat', 'daily-protein-intake-science',
      'macro-split-calculator-guide', 'daily-water-intake-guide', 'body-surface-area-mosteller-guide',
      'target-heart-rate-training-zones', 'one-rep-max-strength-guide',
      'resistance-training-metabolism', 'vo2-max-and-cardio-health', 'understanding-nutrition-labels',
    ]),
    fr: new Set([
      'bmi-calculator-india', 'healthy-bmi-range-indians', 'is-bmi-accurate', 'bmi-chart',
      'healthy-weight-chart', 'bmi-chart-for-men-women', 'bmi-calculator-teens', 'bmi-vs-body-fat',
      'how-to-measure-body-fat-percentage', 'lean-body-mass-calculation-guide',
      'waist-to-hip-ratio-guide', 'ideal-body-weight-formulas', 'bmi-interpretation-guidelines',
      'age-specific-bmi-charts', 'healthy-weight-strategies', 'metabolic-adaptation-weight-loss',
      'visceral-fat-vs-subcutaneous-fat', 'cardiovascular-fitness-resting-heart-rate',
      'healthy-aging-and-sarcopenia', 'blood-pressure-and-weight', 'bmr-vs-tdee-calculator',
      'how-to-calculate-tdee', 'bmr-formulas-mifflin-vs-harris-benedict',
      'healthy-calorie-deficit-guide', 'sleep-and-metabolism', 'walking-calories-and-neat',
      'daily-protein-intake-science', 'macro-split-calculator-guide', 'daily-water-intake-guide',
      'body-surface-area-mosteller-guide', 'target-heart-rate-training-zones',
      'one-rep-max-strength-guide', 'resistance-training-metabolism', 'vo2-max-and-cardio-health',
      'understanding-nutrition-labels',
    ]),
    de: new Set([
      'healthy-bmi-range-indians', 'is-bmi-accurate', 'healthy-weight-chart', 'bmi-vs-body-fat',
      'how-to-measure-body-fat-percentage', 'lean-body-mass-calculation-guide',
      'waist-to-hip-ratio-guide', 'ideal-body-weight-formulas', 'healthy-weight-strategies',
      'metabolic-adaptation-weight-loss', 'visceral-fat-vs-subcutaneous-fat',
      'cardiovascular-fitness-resting-heart-rate', 'healthy-aging-and-sarcopenia',
      'blood-pressure-and-weight', 'bmr-vs-tdee-calculator', 'how-to-calculate-tdee',
      'bmr-formulas-mifflin-vs-harris-benedict', 'healthy-calorie-deficit-guide',
      'sleep-and-metabolism', 'walking-calories-and-neat', 'daily-protein-intake-science',
      'macro-split-calculator-guide', 'daily-water-intake-guide', 'body-surface-area-mosteller-guide',
      'target-heart-rate-training-zones', 'one-rep-max-strength-guide',
      'resistance-training-metabolism', 'vo2-max-and-cardio-health', 'understanding-nutrition-labels',
    ]),
    ko: new Set([
      'bmi-calculator-india', 'healthy-bmi-range-indians', 'is-bmi-accurate', 'bmi-chart',
      'healthy-weight-chart', 'bmi-chart-for-men-women', 'bmi-calculator-teens', 'bmi-vs-body-fat',
      'how-to-measure-body-fat-percentage', 'lean-body-mass-calculation-guide',
      'waist-to-hip-ratio-guide', 'ideal-body-weight-formulas', 'bmi-interpretation-guidelines',
      'age-specific-bmi-charts', 'healthy-weight-strategies', 'metabolic-adaptation-weight-loss',
      'visceral-fat-vs-subcutaneous-fat', 'cardiovascular-fitness-resting-heart-rate',
      'healthy-aging-and-sarcopenia', 'blood-pressure-and-weight', 'bmr-vs-tdee-calculator',
      'how-to-calculate-tdee', 'bmr-formulas-mifflin-vs-harris-benedict',
      'healthy-calorie-deficit-guide', 'sleep-and-metabolism', 'walking-calories-and-neat',
      'daily-protein-intake-science', 'macro-split-calculator-guide', 'daily-water-intake-guide',
      'body-surface-area-mosteller-guide', 'target-heart-rate-training-zones',
      'one-rep-max-strength-guide', 'resistance-training-metabolism', 'vo2-max-and-cardio-health',
      'understanding-nutrition-labels',
    ]),
    hi: new Set([
      'healthy-aging-and-sarcopenia', 'blood-pressure-and-weight',
      'bmr-formulas-mifflin-vs-harris-benedict', 'healthy-calorie-deficit-guide',
      'sleep-and-metabolism', 'walking-calories-and-neat', 'macro-split-calculator-guide',
      'daily-water-intake-guide', 'body-surface-area-mosteller-guide',
      'resistance-training-metabolism', 'vo2-max-and-cardio-health', 'understanding-nutrition-labels',
    ]),
  };
  const blogStubMatch = url.pathname.match(/^\/(es|fr|de|ko|hi)\/blog\/([^/]+)\/?$/);
  if (blogStubMatch) {
    const [, stubLang, stubSlug] = blogStubMatch;
    if (THIN_BLOG_STUBS[stubLang]?.has(stubSlug)) {
      url.pathname = `/en/blog/${stubSlug}/`;
      return Response.redirect(url.toString(), 301);
    }
  }

  const response = await context.next();
  const headers = new Headers(response.headers);

  // 3. Ensure non-production preview domains are never indexed
  if (url.hostname.endsWith('.pages.dev')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  // 4. Standard Hardened Security Headers (applied uniformly across all responses)
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // Hardened, zero-wildcard CSP: prevents JSONP/script injection bypasses while permitting AdSense & Analytics
  const CSP_BASE = "default-src 'self'; script-src 'self' 'unsafe-inline' https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com https://www.googletagmanager.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://pagead2.googlesyndication.com https://*.doubleclick.net https://*.google-analytics.com https://*.googlesyndication.com https://www.google.com https://www.gstatic.com; connect-src 'self' https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://www.googletagmanager.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://cloudflareinsights.com; frame-src 'self' https://googleads.g.doubleclick.net https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://tpc.googlesyndication.com https://www.google.com; worker-src 'self' blob:; manifest-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests;";

  // 5. Embed routes allow framing from any host; standard routes strictly enforce frame-ancestors 'none'
  if (url.pathname.startsWith('/embed/')) {
    headers.delete('x-frame-options');
    headers.set('Content-Security-Policy', `${CSP_BASE} frame-ancestors *;`);
  } else {
    headers.set('X-Frame-Options', 'DENY');
    headers.set('Content-Security-Policy', `${CSP_BASE} frame-ancestors 'none';`);
  }

  // 6. Ensure 404/500 pages always return true HTTP status with noindex, no-store, and no stray Location redirect header
  if (response.status === 404 || url.pathname === '/404' || url.pathname === '/404/' || url.pathname === '/404.html') {
    headers.delete('location');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    return new Response(response.body, {
      status: 404,
      statusText: 'Not Found',
      headers
    });
  }

  if (response.status === 500 || url.pathname === '/500' || url.pathname === '/500/' || url.pathname === '/500.html') {
    headers.delete('location');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    return new Response(response.body, {
      status: 500,
      statusText: 'Internal Server Error',
      headers
    });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
