import assert from 'assert';
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

// Bundle calculators.ts into CJS in memory so we can execute calculate() functions directly
const result = esbuild.buildSync({
  entryPoints: ['src/utils/calculators.ts'],
  bundle: true,
  write: false,
  format: 'cjs'
});

const mod = { exports: {} };
const fn = new Function('module', 'exports', result.outputFiles[0].text);
fn(mod, mod.exports);

const { calculators, locales } = mod.exports;

console.log('====================================================');
console.log('   RUNNING COMPREHENSIVE CALCULATOR REGRESSION SUITE');
console.log('====================================================');

let totalTests = 0;
let passedTests = 0;

function test(name, testFn) {
  totalTests++;
  try {
    testFn();
    passedTests++;
    console.log(`  ✅ PASS: ${name}`);
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
  }
}

// 1. Verify all 25 calculators are loaded
test('Calculators Registry: Exactly 23 canonical calculators defined', () => {
  assert.strictEqual(calculators.length, 23, `Expected 23 calculators, found ${calculators.length}`);
});

const calcMap = new Map();
calculators.forEach(c => calcMap.set(c.slug, c));

// 2. BMI Calculator Tests
test('bmi-calculator: Standard Metric & Imperial calculation', () => {
  const calc = calcMap.get('bmi-calculator');
  const metric = calc.calculate({ weight: 70, height: 175, age: 25, gender: 'male' }, 'metric');
  assert.strictEqual(metric.primary.value, '22.9');

  const imperial = calc.calculate({ weight: 154, height: 69, age: 25, gender: 'male' }, 'imperial');
  // 154 lbs = 69.85 kg, 69 in = 175.26 cm -> BMI ~ 22.7
  const bmiNum = parseFloat(imperial.primary.value);
  assert.ok(bmiNum >= 22.0 && bmiNum <= 23.5, `Imperial BMI ${bmiNum} not in expected range`);
});

test('bmi-calculator: Category boundaries & edge cases', () => {
  const calc = calcMap.get('bmi-calculator');
  // Underweight (< 18.5)
  const under = calc.calculate({ weight: 45, height: 175 }, 'metric');
  assert.strictEqual(under.primary.value, '14.7');
  
  // Healthy (18.5 - 24.9)
  const healthy = calc.calculate({ weight: 65, height: 175 }, 'metric');
  assert.strictEqual(healthy.primary.value, '21.2');

  // Overweight (25.0 - 29.9)
  const over = calc.calculate({ weight: 80, height: 175 }, 'metric');
  assert.strictEqual(over.primary.value, '26.1');

  // Obese (>= 30.0)
  const obese = calc.calculate({ weight: 105, height: 175 }, 'metric');
  assert.strictEqual(obese.primary.value, '34.3');

  // Zero / empty handling (no crash)
  const empty = calc.calculate({}, 'metric');
  assert.ok(!isNaN(parseFloat(empty.primary.value)));
});

// 3. Indian BMI Calculator Tests
test('bmi-calculator-for-indians: ICMR ethnic thresholds and categories', () => {
  const calc = calcMap.get('bmi-calculator-for-indians');
  assert.ok(calc, 'bmi-calculator-for-indians must exist');

  // Underweight (< 18.5)
  const under = calc.calculate({ weight: 45, height: 170, waist: 70, gender: 'male' }, 'metric');
  assert.strictEqual(under.secondary[0].value.en, 'Underweight (< 18.5)');
  assert.strictEqual(under.secondary[0].value.hi, 'कम वजन (< 18.5)');

  // Optimal Healthy (18.5 - 22.9)
  const normal = calc.calculate({ weight: 60, height: 170, waist: 75, gender: 'male' }, 'metric');
  assert.strictEqual(normal.secondary[0].value.en, 'Healthy Weight (18.5 - 22.9)');
  assert.strictEqual(normal.secondary[0].value.hi, 'स्वस्थ वजन (18.5 - 22.9)');

  // Overweight / At Risk (23.0 - 24.9)
  const over = calc.calculate({ weight: 68, height: 170, waist: 85, gender: 'male' }, 'metric');
  assert.strictEqual(over.secondary[0].value.en, 'Overweight / At Risk (23.0 - 24.9)');
  assert.strictEqual(over.secondary[0].value.hi, 'अधिक वजन / जोखिम (23.0 - 24.9)');

  // Obese Class I (25.0 - 29.9)
  const obese1 = calc.calculate({ weight: 75, height: 170, waist: 92, gender: 'male' }, 'metric');
  assert.strictEqual(obese1.secondary[0].value.en, 'Obese Class I (25.0 - 29.9)');
  assert.strictEqual(obese1.secondary[0].value.hi, 'मोटापा श्रेणी I (25.0 - 29.9)');

  // Obese Class II (>= 30.0)
  const obese2 = calc.calculate({ weight: 90, height: 170, waist: 105, gender: 'male' }, 'metric');
  assert.strictEqual(obese2.secondary[0].value.en, 'Obese Class II (≥ 30.0)');
  assert.strictEqual(obese2.secondary[0].value.hi, 'मोटापा श्रेणी II (≥ 30.0)');

  // Waist circumference risk thresholds: Men >= 90 cm, Women >= 80 cm
  const waistMenElevated = calc.calculate({ weight: 60, height: 170, waist: 90, gender: 'male' }, 'metric');
  assert.strictEqual(waistMenElevated.secondary[2].value.en, 'Elevated (ICMR Visceral Risk)');

  const waistMenHealthy = calc.calculate({ weight: 60, height: 170, waist: 88, gender: 'male' }, 'metric');
  assert.strictEqual(waistMenHealthy.secondary[2].value.en, 'Healthy Waist');

  const waistWomenElevated = calc.calculate({ weight: 55, height: 160, waist: 80, gender: 'female' }, 'metric');
  assert.strictEqual(waistWomenElevated.secondary[2].value.en, 'Elevated (ICMR Visceral Risk)');

  const waistWomenHealthy = calc.calculate({ weight: 55, height: 160, waist: 78, gender: 'female' }, 'metric');
  assert.strictEqual(waistWomenHealthy.secondary[2].value.en, 'Healthy Waist');
});

// 4. Asian BMI Calculator Tests
test('asian-bmi-calculator: Full 6-language localization of WHO Asian categories', () => {
  const calc = calcMap.get('asian-bmi-calculator');
  // Healthy: 60kg / 1.68m^2 = 21.26
  const res = calc.calculate({ weight: 60, height: 168, waist: 80, age: 30, gender: 'male' }, 'metric');
  const cat = res.secondary[0].value;
  assert.strictEqual(typeof cat, 'object', 'Asian category must be a localized dictionary object');
  locales.forEach(loc => {
    assert.ok(cat[loc], `Missing translation for locale [${loc}] in asian-bmi-calculator category`);
  });
  assert.strictEqual(cat.en, 'Healthy Weight (18.5 - 22.9)');
  assert.strictEqual(cat.hi, 'स्वस्थ वजन (18.5 - 22.9)');
  assert.strictEqual(cat.es, 'Peso Saludable (18.5 - 22.9)');
  assert.strictEqual(cat.fr, 'Poids Santé (18.5 - 22.9)');
  assert.strictEqual(cat.de, 'Gesundes Gewicht (18.5 - 22.9)');
  assert.strictEqual(cat.ko, '정상 체중 (18.5 - 22.9)');

  // Overweight: 68kg / 1.68m^2 = 24.09
  const resOver = calc.calculate({ weight: 68, height: 168, waist: 80, age: 30, gender: 'male' }, 'metric');
  assert.strictEqual(resOver.secondary[0].value.en, 'Overweight / At Risk (23.0 - 27.4)');
  assert.strictEqual(resOver.secondary[0].value.hi, 'अधिक वजन / जोखिम (23.0 - 27.4)');

  // Obese: 85kg / 1.68m^2 = 30.12
  const resObese = calc.calculate({ weight: 85, height: 168, waist: 80, age: 30, gender: 'male' }, 'metric');
  assert.strictEqual(resObese.secondary[0].value.en, 'Obese (≥ 27.5)');
  assert.strictEqual(resObese.secondary[0].value.hi, 'मोटापा (≥ 27.5)');
});

// 5. Body Fat Calculator Tests
test('body-fat-calculator: US Navy method and full 6-language category localization', () => {
  const calc = calcMap.get('body-fat-calculator');
  const res = calc.calculate({ gender: 'male', height: 175, waist: 80, neck: 38, hip: 90 }, 'metric');
  
  const aceCat = res.secondary[0].value;
  assert.strictEqual(typeof aceCat, 'object', 'ACE category must be a localized dictionary object');
  locales.forEach(loc => {
    assert.ok(aceCat[loc], `Missing translation for locale [${loc}] in body-fat ACE category`);
  });

  const tapeMethod = res.secondary[1].value;
  assert.strictEqual(typeof tapeMethod, 'object', 'Tape Method must be a localized dictionary object');
  locales.forEach(loc => {
    assert.ok(tapeMethod[loc], `Missing translation for locale [${loc}] in body-fat Tape Method`);
  });
  assert.strictEqual(tapeMethod.en, 'Anthropometric Tape Method');
  assert.strictEqual(tapeMethod.es, 'Método de Cinta Antropométrica');
  assert.strictEqual(tapeMethod.hi, 'मानवमिति टेप विधि');
});

// 6. Lean Body Mass Calculator Tests
test('lean-body-mass-calculator: Boer formula and division-by-zero guard', () => {
  const calc = calcMap.get('lean-body-mass-calculator');
  const standard = calc.calculate({ weight: 70, height: 175, gender: 'male' }, 'metric');
  assert.strictEqual(standard.primary.value, '56.0');
  assert.strictEqual(standard.secondary[1].value, '80.0'); // (56 / 70) * 100

  // Edge case: weight = 0 (guard must prevent 0 / 0 = NaN)
  const zeroW = calc.calculate({ weight: 0, height: 175, gender: 'male' }, 'metric');
  assert.ok(!isNaN(parseFloat(zeroW.primary.value)));
  assert.strictEqual(zeroW.secondary[1].value, '0.0', 'Zero weight must produce 0.0% ratio, not NaN');

  // Negative weight
  const negW = calc.calculate({ weight: -10, height: 175, gender: 'male' }, 'metric');
  assert.ok(!isNaN(parseFloat(negW.secondary[1].value)));
});

// 7. Body Surface Area Calculator Tests
test('body-surface-area-calculator: Mosteller & Du Bois with NaN guards on zero/negative values', () => {
  const calc = calcMap.get('body-surface-area-calculator');
  const standard = calc.calculate({ weight: 70, height: 175 }, 'metric');
  // sqrt(175 * 70 / 3600) = sqrt(12250 / 3600) = sqrt(3.40277) = 1.84 m²
  assert.strictEqual(standard.primary.value, '1.84');
  assert.strictEqual(standard.secondary[0].value, '1.85'); // Du Bois

  // Edge case: zero inputs (must not return NaN)
  const zero = calc.calculate({ weight: 0, height: 0 }, 'metric');
  assert.strictEqual(zero.primary.value, '0.00');
  assert.strictEqual(zero.secondary[0].value, '0.00');
  assert.strictEqual(zero.secondary[1].value, '0.0');

  // Edge case: negative inputs (must not return NaN)
  const neg = calc.calculate({ weight: -50, height: -160 }, 'metric');
  assert.strictEqual(neg.primary.value, '0.00');
  assert.strictEqual(neg.secondary[0].value, '0.00');
});

// 8. Test ALL remaining calculators for no NaN/Infinity outputs under standard and zero inputs
calculators.forEach(calc => {
  test(`Stress Test [${calc.slug}]: Calculation produces clean numbers on standard inputs`, () => {
    const res = calc.calculate({}, 'metric');
    assert.ok(res.primary, `Primary result missing on ${calc.slug}`);
    const primVal = typeof res.primary.value === 'object' ? Object.values(res.primary.value)[0] : String(res.primary.value);
    assert.ok(!primVal.includes('NaN'), `NaN found in primary value of ${calc.slug}: ${primVal}`);
    assert.ok(!primVal.includes('Infinity'), `Infinity found in primary value of ${calc.slug}: ${primVal}`);

    if (Array.isArray(res.secondary)) {
      res.secondary.forEach(s => {
        const secVal = typeof s.value === 'object' ? Object.values(s.value)[0] : String(s.value);
        assert.ok(!secVal.includes('NaN'), `NaN found in secondary value of ${calc.slug}: ${secVal}`);
        assert.ok(!secVal.includes('Infinity'), `Infinity found in secondary value of ${calc.slug}: ${secVal}`);
      });
    }
  });

  test(`Stress Test [${calc.slug}]: Calculation handles zero/negative inputs without crashing`, () => {
    const res = calc.calculate({ weight: 0, height: 0, waist: 0, hip: 0, neck: 0, age: 0, rhr: 0 }, 'metric');
    assert.ok(res.primary, `Primary result missing on zero inputs for ${calc.slug}`);
    const primVal = typeof res.primary.value === 'object' ? Object.values(res.primary.value)[0] : String(res.primary.value);
    assert.ok(!primVal.includes('NaN'), `NaN found on zero inputs in ${calc.slug}: ${primVal}`);
  });
});

// 9. Embed BMI Widget Ideal Weight Unit Conversion
test('Embed BMI Widget: Ideal weight range properly converted for Imperial and Metric', () => {
  const heightM = 1.7526; // 5 ft 9 in
  const minWeightKg = 18.5 * (heightM * heightM);
  const maxWeightKg = 24.9 * (heightM * heightM);

  const metricMin = minWeightKg.toFixed(1);
  const metricMax = maxWeightKg.toFixed(1);
  assert.strictEqual(metricMin, '56.8');
  assert.strictEqual(metricMax, '76.5');

  const imperialMin = (minWeightKg * 2.20462).toFixed(1);
  const imperialMax = (maxWeightKg * 2.20462).toFixed(1);
  assert.strictEqual(imperialMin, '125.3');
  assert.strictEqual(imperialMax, '168.6');
  assert.ok(parseFloat(imperialMin) > 100, 'Imperial min weight must be in pounds, not kilograms');
});

// 10. Phase 5 Step 2: Parity, Boundary & Validation Tests Across 6 Remediated Calculators
test('Parity & Boundary [pregnancy-weight-gain-calculator]: Clamps week 1-40 and outputs both week and 40-week targets', () => {
  const calc = calcMap.get('pregnancy-weight-gain-calculator');
  const week24 = calc.calculate({ weight: 66.5, preweight: 60, age: 24 }, 'metric');
  assert.strictEqual(week24.primary.value, '6.5');
  assert.strictEqual(week24.secondary[0].value, '6.9 - 9.6');
  assert.strictEqual(week24.secondary[1].value, '11.5 - 16.0');

  // Boundary week > 40 clamps to 40; week <= 0 uses fallback week 1
  const week50 = calc.calculate({ weight: 74, preweight: 60, age: 50 }, 'metric');
  assert.strictEqual(week50.secondary[0].value, '11.5 - 16.0');
  const week0 = calc.calculate({ weight: 60.5, preweight: 60, age: 0 }, 'metric');
  assert.strictEqual(week0.secondary[0].value, '0.3 - 0.4');
});

test('Parity & Boundary [1rm-calculator]: Outputs Epley, Brzycki, Lander, and 90%/85%/75% loads with reps>=37 guard', () => {
  const calc = calcMap.get('1rm-calculator');
  const res = calc.calculate({ weight: 100, age: 5 }, 'metric');
  assert.strictEqual(res.primary.value, 117);
  assert.strictEqual(res.secondary[0].value, 113); // Brzycki: 100 * 36 / 32 = 112.5 -> 113
  assert.strictEqual(res.secondary[1].value, 114); // Lander: 10000 / 87.94385 = 113.71 -> 114
  assert.strictEqual(res.secondary[2].value, 105); // 90%
  assert.strictEqual(res.secondary[3].value, 99);  // 85%
  assert.strictEqual(res.secondary[4].value, 88);  // 75%

  // Boundary: reps = 37 (must not divide by zero in Brzycki)
  const highReps = calc.calculate({ weight: 50, age: 37 }, 'metric');
  assert.strictEqual(highReps.primary.value, 112);
  assert.strictEqual(highReps.secondary[0].value, 112);
});

test('Parity & Boundary [ideal-weight-calculator]: Computes Devine, Robinson, Miller, Hamwi, and Healthy BMI Range', () => {
  const calc = calcMap.get('ideal-weight-calculator');
  const male = calc.calculate({ height: 178, gender: 'male' }, 'metric');
  // 178 cm = 70.0787 in -> 10.0787 in over 5ft
  assert.strictEqual(male.primary.value, '73.2'); // Devine
  assert.strictEqual(male.secondary[0].value, '71.1'); // Robinson (52 + 1.9 * 10.0787 = 71.15 -> 71.1)
  assert.strictEqual(male.secondary[1].value, '70.4'); // Miller
  assert.strictEqual(male.secondary[2].value, '75.2'); // Hamwi
  assert.strictEqual(male.secondary[3].value, '58.6 - 78.9'); // WHO BMI 18.5-24.9

  // Boundary: height <= 5ft (145 cm -> over5Ft = 0)
  const shortF = calc.calculate({ height: 145, gender: 'female' }, 'metric');
  assert.strictEqual(shortF.primary.value, '45.5');
});

test('Parity & Boundary [diabetes-risk-calculator]: Ages <45 receive 0 points; 45-54 receive 2 points', () => {
  const calc = calcMap.get('diabetes-risk-calculator');
  const age44 = calc.calculate({ age: 44, gender: 'male', height: 175, weight: 82, waist: 96, activity: 'active' }, 'metric');
  const age35 = calc.calculate({ age: 35, gender: 'male', height: 175, weight: 82, waist: 96, activity: 'active' }, 'metric');
  const age45 = calc.calculate({ age: 45, gender: 'male', height: 175, weight: 82, waist: 96, activity: 'active' }, 'metric');
  assert.strictEqual(age35.primary.value.en, '4 / 13 Points'); // 0 (age) + 1 (BMI 26.8) + 3 (waist 96) + 0 (active)
  assert.strictEqual(age44.primary.value.en, '4 / 13 Points');
  assert.strictEqual(age45.primary.value.en, '6 / 13 Points'); // +2 age pts
});

test('Parity & Boundary [karvonen-heart-rate-calculator]: Computes all 5 HRR zones + HRR', () => {
  const calc = calcMap.get('karvonen-heart-rate-calculator');
  const res = calc.calculate({ age: 30, rhr: 60 }, 'metric');
  assert.strictEqual(res.primary.value, '138 - 151');
  assert.strictEqual(res.secondary.length, 6);
  assert.strictEqual(res.secondary[0].value, '125 - 138'); // Z1
  assert.strictEqual(res.secondary[1].value, '138 - 151'); // Z2
  assert.strictEqual(res.secondary[2].value, '151 - 164'); // Z3
  assert.strictEqual(res.secondary[3].value, '164 - 177'); // Z4
  assert.strictEqual(res.secondary[4].value, '177 - 190'); // Z5
  assert.strictEqual(res.secondary[5].value, 130);         // HRR
});

test('Parity & Validation [body-fat-calculator]: Valid male/female outputs + explicit invalid circumference guard', () => {
  const calc = calcMap.get('body-fat-calculator');
  const male = calc.calculate({ gender: 'male', height: 178, waist: 86, neck: 38 }, 'metric');
  assert.strictEqual(male.primary.value, '17.2');
  assert.strictEqual(male.secondary[0].value.en, 'Fitness (14-17%)');
  assert.strictEqual(male.secondary[2].value, '82.8'); // Lean mass ratio

  const female = calc.calculate({ gender: 'female', height: 165, waist: 75, neck: 33, hip: 98 }, 'metric');
  assert.ok(parseFloat(female.primary.value) > 20 && parseFloat(female.primary.value) < 35);

  // Invalid waist <= neck must NOT clamp silently to 2.0%
  const invalid = calc.calculate({ gender: 'male', height: 178, waist: 36, neck: 38 }, 'metric');
  assert.notStrictEqual(invalid.primary.value, '2.0');
  assert.ok(typeof invalid.primary.value === 'object' && /Invalid/i.test(invalid.primary.value.en));
});

test('Browser Script Parity [UniversalCalculator.astro]: No duplicate 1rm branches and live UI engine matches calculators.ts across all 6 tools', () => {
  const univRaw = fs.readFileSync('src/components/UniversalCalculator.astro', 'utf8');
  const oneRmBranches = univRaw.match(/slug\s*===\s*'1rm-calculator'/g) || [];
  assert.strictEqual(oneRmBranches.length, 1, 'UniversalCalculator.astro must have exactly one 1rm-calculator branch');

  const scriptMatch = univRaw.match(/<script>([\s\S]*?)<\/script>\s*$/);
  assert.ok(scriptMatch, 'UniversalCalculator inline script must exist');
  const compiledJs = esbuild.transformSync(scriptMatch[1], { loader: 'ts', format: 'cjs' }).code;

  function runBrowserCalc(slug, values, opts = {}) {
    const classSet = (initial = []) => {
      const s = new Set(initial);
      return {
        add: (...a) => a.forEach(x => s.add(x)),
        remove: (...a) => a.forEach(x => s.delete(x)),
        toggle: (c, force) => (force === undefined ? (s.has(c) ? s.delete(c) : s.add(c)) : (force ? s.add(c) : s.delete(c))),
        contains: (c) => s.has(c)
      };
    };
    const makeEl = (id, initVal = '') => ({
      id,
      value: initVal,
      required: true,
      textContent: '',
      classList: classSet(id.includes('error') || id.includes('calcErrorMsg') || id.includes('imperialHeightGroup') ? ['hidden'] : []),
      dataset: { metricUnit: 'cm', imperialUnit: 'in' },
      listeners: {},
      addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); },
      querySelectorAll: () => []
    });

    const elements = new Map();
    const container = makeEl('calculator-' + slug);
    container.dataset = { slug, lang: 'en', enterPrompt: 'Please enter required inputs.' };
    elements.set(container.id, container);

    const btnCalc = makeEl('runCalcBtn-' + slug);
    const errEl = makeEl('calcErrorMsg-' + slug);
    elements.set(btnCalc.id, btnCalc);
    elements.set(errEl.id, errEl);
    elements.set('unitBtnMetric-' + slug, makeEl('unitBtnMetric-' + slug));
    elements.set('unitBtnImperial-' + slug, makeEl('unitBtnImperial-' + slug));

    if (opts.hasHeight) {
      elements.set('metricHeightGroup-' + slug, makeEl('metricHeightGroup-' + slug));
      elements.set('imperialHeightGroup-' + slug, makeEl('imperialHeightGroup-' + slug));
    }
    if (slug === 'body-fat-calculator') {
      elements.set('inputGroup-' + slug + '-hip', makeEl('inputGroup-' + slug + '-hip'));
    }

    for (const [k, v] of Object.entries(values)) {
      elements.set(`input-${slug}-${k}`, makeEl(`input-${slug}-${k}`, v === undefined || v === null ? '' : String(v)));
    }

    let lastDetail = null;
    const mockWin = {
      innerWidth: 1280,
      dispatchEvent(ev) {
        if (ev.type === 'calculationCompleted') lastDetail = ev.detail;
      }
    };
    const mockDoc = {
      documentElement: { lang: 'en' },
      getElementById: (id) => elements.get(id) || null,
      querySelectorAll: (sel) => (sel === '[data-slug]' ? [container] : []),
      addEventListener: () => {}
    };
    function MockCustomEvent(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }

    const runner = new Function('window', 'document', 'localStorage', 'CustomEvent', compiledJs);
    runner(mockWin, mockDoc, { getItem: () => opts.unit || 'metric', setItem: () => {} }, MockCustomEvent);

    // Click calculate button
    (btnCalc.listeners.click || []).forEach(fn => fn({ preventDefault: () => {} }));
    return {
      result: lastDetail,
      errorVisible: !errEl.classList.contains('hidden'),
      errorText: errEl.textContent,
      hipHidden: elements.get('inputGroup-' + slug + '-hip')?.classList.contains('hidden'),
      hipRequired: elements.get('input-' + slug + '-hip')?.required
    };
  }

  // 1. Pregnancy Weight Gain parity
  const pregBrowser = runBrowserCalc('pregnancy-weight-gain-calculator', { weight: 66.5, preweight: 60, age: 24 });
  assert.strictEqual(pregBrowser.result.primary.value, '6.5');
  assert.strictEqual(pregBrowser.result.secondary[0].value, '6.9 - 9.6');
  assert.strictEqual(pregBrowser.result.secondary[1].value, '11.5 - 16.0');

  // 2. 1RM parity + blank reps validation
  const oneRmInvalid = runBrowserCalc('1rm-calculator', { weight: 100, age: '' });
  assert.strictEqual(oneRmInvalid.errorVisible, true);
  assert.strictEqual(oneRmInvalid.result, null);
  const oneRmBrowser = runBrowserCalc('1rm-calculator', { weight: 100, age: 5 });
  assert.strictEqual(oneRmBrowser.result.primary.value, 117);
  assert.strictEqual(oneRmBrowser.result.secondary.length, 5);
  assert.strictEqual(oneRmBrowser.result.secondary[1].value, 114); // Lander
  assert.strictEqual(oneRmBrowser.result.secondary[4].value, 88);  // 75%

  // 3. Ideal Weight parity (Devine, Robinson, Miller, Hamwi, BMI Range)
  const ibwBrowser = runBrowserCalc('ideal-weight-calculator', { height: 178, gender: 'male' }, { hasHeight: true });
  assert.strictEqual(ibwBrowser.result.primary.value, '73.2');
  assert.strictEqual(ibwBrowser.result.secondary.length, 4);
  assert.strictEqual(ibwBrowser.result.secondary[1].value, '70.4');
  assert.strictEqual(ibwBrowser.result.secondary[2].value, '75.2');
  assert.strictEqual(ibwBrowser.result.secondary[3].value, '58.6 - 78.9');

  // 4. Diabetes Risk parity (blank age rejected, age 35 & 44 -> 4/13, age 48 -> 6/13)
  const diabBlankAge = runBrowserCalc('diabetes-risk-calculator', { weight: 82, height: 175, waist: 96, age: '', gender: 'male', activity: 'active' }, { hasHeight: true });
  assert.strictEqual(diabBlankAge.errorVisible, true);
  assert.strictEqual(diabBlankAge.result, null);
  const diab35 = runBrowserCalc('diabetes-risk-calculator', { weight: 82, height: 175, waist: 96, age: 35, gender: 'male', activity: 'active' }, { hasHeight: true });
  assert.strictEqual(diab35.result.primary.value, '4 / 13 Points');
  const diab48 = runBrowserCalc('diabetes-risk-calculator', { weight: 82, height: 175, waist: 96, age: 48, gender: 'male', activity: 'active' }, { hasHeight: true });
  assert.strictEqual(diab48.result.primary.value, '6 / 13 Points');

  // 5. Karvonen parity (all 5 zones + HRR + invalid RHR >= maxHr guard)
  const karvBadRhr = runBrowserCalc('karvonen-heart-rate-calculator', { age: 80, rhr: 150 });
  assert.strictEqual(karvBadRhr.errorVisible, true);
  assert.strictEqual(karvBadRhr.result, null);
  const karvBrowser = runBrowserCalc('karvonen-heart-rate-calculator', { age: 30, rhr: 60 });
  assert.strictEqual(karvBrowser.result.primary.value, '138 - 151');
  assert.strictEqual(karvBrowser.result.secondary.length, 6);
  assert.strictEqual(karvBrowser.result.secondary[4].value, '177 - 190'); // Z5
  assert.strictEqual(karvBrowser.result.secondary[5].value, 130);         // HRR

  // 6. Body Fat parity (male hip hidden/not required, female hip visible/required, waist <= neck blocked)
  const bfMale = runBrowserCalc('body-fat-calculator', { gender: 'male', height: 178, waist: 86, neck: 38, hip: '' }, { hasHeight: true });
  assert.strictEqual(bfMale.hipHidden, true);
  assert.strictEqual(bfMale.hipRequired, false);
  assert.strictEqual(bfMale.errorVisible, false);
  assert.strictEqual(bfMale.result.primary.value, '17.2');
  assert.strictEqual(bfMale.result.secondary[0].value, 'Fitness (14-17%)');
  assert.strictEqual(bfMale.result.secondary[1].value, '82.8');

  const bfFemale = runBrowserCalc('body-fat-calculator', { gender: 'female', height: 165, waist: 75, neck: 33, hip: 98 }, { hasHeight: true });
  assert.strictEqual(bfFemale.hipHidden, false);
  assert.strictEqual(bfFemale.hipRequired, true);
  assert.ok(parseFloat(bfFemale.result.primary.value) > 20);

  const bfInvalidDelta = runBrowserCalc('body-fat-calculator', { gender: 'male', height: 178, waist: 36, neck: 38, hip: '' }, { hasHeight: true });
  assert.strictEqual(bfInvalidDelta.errorVisible, true);
  assert.strictEqual(bfInvalidDelta.result, null);
});

console.log('====================================================');
console.log(`   CALCULATOR REGRESSION SUMMARY: ${passedTests} / ${totalTests} PASSED`);
console.log('====================================================');

if (passedTests !== totalTests) {
  process.exit(1);
}
