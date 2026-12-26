// Module 3: Body Composition, Fat & Muscle Mass (5 Articles)
import type { BlogArticleData } from './types';

export const bodyCompArticles: Record<string, BlogArticleData> = {
  "bmi-vs-body-fat": {
    "datePublished": "2026-07-01",
    "dateModified": "2026-10-28",
    "title": {
      "en": "BMI vs Body Fat Percentage: Key Differences & Research Meaning",
      "hi": "बीएमआई बनाम बॉडी फैट प्रतिशत: मुख्य अंतर व वैज्ञानिक महत्व",
      "ko": "BMI vs 체지방률: 측정 방식의 근본적 차이와 연구적 해석",
      "de": "BMI vs. Körperfettanteil: Unterschiede & wissenschaftliche Bedeutung",
      "es": "IMC vs Porcentaje de Grasa Corporal: Diferencias y Significado Científico",
      "fr": "IMC vs Pourcentage de Graisse : Différences et Portée Scientifique"
    },
    "category": {
    "en": "Body Composition",
    "hi": "बॉडी कंपोज़िशन",
    "ko": "체성분 분석",
    "de": "Körperzusammensetzung",
    "es": "Composición Corporal",
    "fr": "Composition Corporelle"
  },
    "description": {
      "en": "See how BMI differs from true body fat percent. Learn healthy fat ranges for men and women.",
      "hi": "बॉडी मास इंडेक्स और बॉडी फैट प्रतिशत के बीच का अंतर। दो और चार कंपार्टमेंट मॉडल, सामान्य वजन में छिपा मोटापा (NWO) और दोनों मापों का सही संयोजन।",
      "ko": "체질량지수(BMI)와 체지방률(%BF)의 생리학적 차이점을 완벽 비교합니다. 마른 비만(정상체중 비만)의 위험성과 2구획 및 4구획 신체 구성 분석 모델을 상세 안내합니다.",
      "de": "Der Unterschied zwischen BMI und Körperfett: Erfahren Sie, warum die Waage täuschen kann, was 'Skinny Fat' bedeutet und wie beide Werte kombiniert werden.",
      "es": "Diferencias clave entre el IMC y el porcentaje de grasa corporal: modelos de 2 y 4 compartimentos, obesidad de peso normal (NWO) y rangos saludables por género.",
      "fr": "Comprenez les différences entre l'IMC et la masse grasse réelle : modèles à 2 et 4 compartiments, obésité à poids normal et normes physiologiques."
    },
    "contentHtml": {
      "en": `
      <h2>The Critical Distinction Between Gross Mass and Tissue Composition</h2>
      <p>When tracking health, body recomposition, or weight management, individuals frequently encounter confusion between <strong>Body Mass Index (BMI)</strong> and <strong>Body Fat Percentage (%BF)</strong>. While both metrics serve as valuable health parameters, they measure fundamentally distinct physiological phenomena. BMI is a rapid, non-invasive mathematical ratio evaluating total gravitational mass relative to stature. Body fat percentage, in contrast, divides total mass into physiological compartments, quantifying the exact proportion of adipose tissue relative to metabolically active lean tissue.</p>
      <p>Treating these two metrics interchangeably is one of the most common mistakes in fitness and clinical medicine. A muscular athlete with 10% body fat can register an identical BMI to an inactive adult with 35% body fat. Below, we break down the physiological models of human body composition, compare their clinical diagnostic accuracy, and review how to use both parameters together for optimal health management.</p>

      <h2>The Two-Compartment and Four-Compartment Models of the Human Body</h2>
      <p>In clinical exercise physiology and nutritional science, human body composition is evaluated using compartmental modeling:</p>
      <div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)]">
          <h3 class="text-base font-bold text-[#464feb]">The 2-Compartment (2C) Model</h3>
          <p class="text-sm text-[var(--foreground)] mt-2">The classic physiological model divides total scale weight into two primary components:</p>
          <ul class="text-xs text-[var(--muted-foreground)] space-y-1 mt-2">
            <li><strong>Fat Mass (FM):</strong> All extractable biological lipids, including essential lipids (in bone marrow, nervous system, and cell membranes) and non-essential storage adipose tissue (subcutaneous and visceral).</li>
            <li><strong>Fat-Free Mass (FFM / Lean Body Mass):</strong> Skeletal muscle tissue, vital internal organs (heart, liver, kidneys), bone mineral matrix, and total body water.</li>
          </ul>
        </div>
        <div class="p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)]">
          <h3 class="text-base font-bold text-[#464feb]">The Advanced 4-Compartment (4C) Model</h3>
          <p class="text-sm text-[var(--foreground)] mt-2">The scientific gold standard in clinical research further subdivides Fat-Free Mass into:</p>
          <ul class="text-xs text-[var(--muted-foreground)] space-y-1 mt-2">
            <li><strong>Total Body Water (TBW):</strong> Intracellular and extracellular fluid compartments (~60–70% of FFM).</li>
            <li><strong>Bone Mineral Content (BMC):</strong> Hydroxyapatite calcium phosphate crystal matrix.</li>
            <li><strong>Body Cell Mass (Protein):</strong> Enzymatic, contractile skeletal muscle proteins.</li>
            <li><strong>Total Lipid Mass (Fat):</strong> Adipose storage depots.</li>
          </ul>
        </div>
      </div>

      <h2>Comparative Analysis: BMI vs. Body Fat Percentage</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Evaluation Parameter</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500 font-bold">Body Mass Index (BMI)</th>
              <th class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">Body Fat Percentage (%BF)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6]">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Underlying Measurement</td>
              <td class="p-3 border border-[#e6e6e6]">Total weight divided by height squared (kg/m²)</td>
              <td class="p-3 border border-[#e6e6e6]">Adipose mass divided by total weight &times; 100</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Equipment Required</td>
              <td class="p-3 border border-[#e6e6e6]">Basic scale and stadiometer (tape measure)</td>
              <td class="p-3 border border-[#e6e6e6]">Skinfold calipers, bioimpedance device, or DEXA scanner</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Tissue Differentiation</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500 font-bold">No (treats muscle, fat, and bone identically)</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">Yes (isolates adipose tissue from lean mass)</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Primary Clinical Utility</td>
              <td class="p-3 border border-[#e6e6e6]">Population-level epidemiological screening, rapid risk triage</td>
              <td class="p-3 border border-[#e6e6e6]">Individual metabolic health, sports conditioning, longevity</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Major Diagnostic Blind Spot</td>
              <td class="p-3 border border-[#e6e6e6]">Classifies muscular individuals as overweight/obese; misses sarcopenia</td>
              <td class="p-3 border border-[#e6e6e6]">Requires calibrated equipment; sensitive to hydration fluctuations</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The 'Skinny-Fat' Phenomenon: Normal Weight Obesity (NWO)</h2>
      <p>A dangerous cardiometabolic condition termed <strong>Normal Weight Obesity (NWO)</strong> occurs when an individual maintains a normal BMI (18.5 to 24.9 kg/m²) but carries an excessive proportion of body fat (&gt; 25% in men or &gt; 35% in women) alongside underdeveloped skeletal muscle. Individuals with NWO face a four-fold higher risk of developing metabolic syndrome, systemic low-grade inflammation (elevated hs-CRP), and dyslipidemia compared to lean adults of identical weight.</p>

      <h2>Standard Reference Ranges for Body Fat Percentage</h2>
      <ul class="list-disc pl-5 my-4 space-y-2 text-sm text-[var(--muted-foreground)]">
        <li><strong>Men:</strong> Essential Fat: 2–5% | Athletes: 6–13% | Fitness: 14–17% | Average: 18–24% | Obesity: &ge; 25%</li>
        <li><strong>Women:</strong> Essential Fat: 10–13% | Athletes: 14–20% | Fitness: 21–24% | Average: 25–31% | Obesity: &ge; 32%</li>
      </ul>

      <h2>Scientific References</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Deurenberg P, Weststrate JA, Seidell JC. <em>Body mass index as a measure of body fatness: age- and sex-specific prediction formulas.</em> Br J Nutr 1991; 65(2):105-114. PMID: 2043597.</li>
        <li>Romero-Corral A, et al. <em>Normal weight obesity: a risk factor for cardiometabolic dysregulation and cardiovascular mortality.</em> Eur Heart J 2010; 31(6):737-746. PMID: 19933515.</li>
      </ul>
`,
      "hi": `
      <h2>सकल शारीरिक वजन बनाम ऊतक संरचना: मूलभूत अंतर</h2>
      <p>स्वास्थ्य और फिटनेस की निगरानी करते समय लोग अक्सर <strong>बॉडी मास इंडेक्स (BMI)</strong> और <strong>बॉडी फैट प्रतिशत (%BF)</strong> के बीच भ्रमित हो जाते हैं। यद्यपि दोनों ही स्वास्थ्य के महत्वपूर्ण पैमाने हैं, लेकिन वे शरीर के दो पूरी तरह अलग पहलुओं को मापते हैं। बीएमआई केवल ऊंचाई के अनुपात में कुल वजन का एक गणितीय अनुपात है, जबकि बॉडी फैट प्रतिशत यह स्पष्ट करता है कि उस कुल वजन में कितनी चर्बी (वसा ऊतक) है और कितनी सक्रिय मांसपेशियां व हड्डियां हैं।</p>
      <p>एक भारी मस्कुलर एथलीट जिसका बॉडी फैट केवल 10% है, उसका बीएमआई 28 (ओवरवेट) आ सकता है, जबकि एक सामान्य दिखने वाला व्यक्ति जिसका बीएमआई 22 है, उसके शरीर में 30% से अधिक हानिकारक आंतरिक चर्बी हो सकती है। इसे चिकित्सा में 'थिन-फैट' या सामान्य वजन का मोटापा कहा जाता है।</p>

      <h2>मानव शरीर के 2-कंपार्टमेंट और 4-कंपार्टमेंट वैज्ञानिक मॉडल</h2>
      <p>नैदानिक पोषण विज्ञान में मानव शरीर संरचना को वैज्ञानिक रूप से विभाजित किया जाता है:</p>
      <div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)]">
          <h3 class="text-base font-bold text-[#464feb]">2-कंपार्टमेंट (2C) मॉडल</h3>
          <p class="text-sm text-[var(--foreground)] mt-2">शरीर के कुल वजन को दो मुख्य भागों में बांटा जाता है:</p>
          <ul class="text-xs text-[var(--muted-foreground)] space-y-1 mt-2">
            <li><strong>फैट मास (Fat Mass):</strong> शरीर की आवश्यक वसा (अस्थि मज्जा, तंत्रिका तंत्र) तथा त्वचा के नीचे व पेट में जमा अतिरिक्त चर्बी।</li>
            <li><strong>फैट-फ्री मास (Fat-Free Mass / LBM):</strong> कंकाल की मांसपेशियां, आंतरिक अंग (हृदय, यकृत, वृक्क), हड्डियां और कुल शारीरिक जल।</li>
          </ul>
        </div>
        <div class="p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)]">
          <h3 class="text-base font-bold text-[#464feb]">उन्नत 4-कंपार्टमेंट (4C) मॉडल</h3>
          <p class="text-sm text-[var(--foreground)] mt-2">अनुसंधान का सर्वोच्च मानक जो फैट-फ्री मास को और सूक्ष्म रूप में मापता है:</p>
          <ul class="text-xs text-[var(--muted-foreground)] space-y-1 mt-2">
            <li><strong>कुल शारीरिक जल (TBW):</strong> अंतःकोशिकीय और बाह्यकोशिकीय तरल (~60-70%)।</li>
            <li><strong>अस्थि खनिज घटक (BMC):</strong> कैल्शियम फॉस्फेट क्रिस्टल मैट्रिक्स।</li>
            <li><strong>शारीरिक प्रोटीन:</strong> मांसपेशियों के सिकुड़ने वाले रेशे।</li>
            <li><strong>लिपिड द्रव्यमान:</strong> वसीय ऊतक भंडार।</li>
          </ul>
        </div>
      </div>

      <h2>तुलनात्मक विश्लेषण: बीएमआई बनाम बॉडी फैट प्रतिशत</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">तुलना का आधार</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500 font-bold">बॉडी मास इंडेक्स (BMI)</th>
              <th class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">बॉडी फैट प्रतिशत (%BF)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6]">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">मूल मापन सिद्धांत</td>
              <td class="p-3 border border-[#e6e6e6]">कुल वजन / [ऊंचाई]² (kg/m²)</td>
              <td class="p-3 border border-[#e6e6e6]">(कुल वसा द्रव्यमान / कुल शारीरिक भार) &times; 100</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">मांसपेशी व चर्बी में अंतर</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500 font-bold">नहीं (मांसपेशियों और वसा को एक समान वजन मानता है)</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">हाँ (सक्रिय मांसपेशियों को निष्क्रिय वसा से अलग करता है)</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">प्राथमिक चिकित्सीय उपयोग</td>
              <td class="p-3 border border-[#e6e6e6]">जनसंख्या स्तर पर त्वरित स्वास्थ्य स्क्रीनिंग</td>
              <td class="p-3 border border-[#e6e6e6]">व्यक्तिगत चयापचय स्वास्थ्य, एथलेटिक प्रदर्शन व दीर्घायु</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">सबसे बड़ी सीमा / खामी</td>
              <td class="p-3 border border-[#e6e6e6]">मांसपेशियों वाले लोगों को गलत रूप से मोटा बताता है</td>
              <td class="p-3 border border-[#e6e6e6]">विशेष उपकरणों की आवश्यकता होती है; शरीर में पानी की मात्रा से प्रभावित होता है</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>'स्किनी-फैट' स्थिति: सामान्य वजन का छिपा हुआ मोटापा (NWO)</h2>
      <p><strong>नॉर्मल वेट ओबेसिटी (Normal Weight Obesity, NWO)</strong> एक गंभीर स्थिति है जिसमें व्यक्ति का बीएमआई तो 18.5 से 24.9 के बीच सामान्य दिखता है, लेकिन उसके शरीर में फैट प्रतिशत पुरुषों में 25% और महिलाओं में 35% से अधिक होता है। मांसपेशियों की कमी और आंतरिक अंगों में चर्बी जमा होने से इन लोगों में टाइप-2 डायबिटीज, फैटी लिवर और उच्च रक्तचाप का खतरा सामान्य से चार गुना अधिक होता है।</p>

      <h2>बॉडी फैट प्रतिशत के स्वस्थ नैदानिक मानक</h2>
      <ul class="list-disc pl-5 my-4 space-y-2 text-sm text-[var(--muted-foreground)]">
        <li><strong>पुरुष:</strong> आवश्यक वसा: 2–5% | एथलीट्स: 6–13% | फिटनेस: 14–17% | औसत स्वस्थ: 18–24% | मोटापा: &ge; 25%</li>
        <li><strong>महिलाएं:</strong> आवश्यक वसा: 10–13% | एथलीट्स: 14–20% | फिटनेस: 21–24% | औसत स्वस्थ: 25–31% | मोटापा: &ge; 32%</li>
      </ul>

      <h2>प्रमुख वैज्ञानिक संदर्भ एवं शोध उद्धरण</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Deurenberg P, Weststrate JA, Seidell JC. <em>Body mass index as a measure of body fatness: age- and sex-specific prediction formulas.</em> Br J Nutr 1991; 65(2):105-114. PMID: 2043597.</li>
        <li>Romero-Corral A, et al. <em>Normal weight obesity: a risk factor for cardiometabolic dysregulation and cardiovascular mortality.</em> Eur Heart J 2010; 31(6):737-746. PMID: 19933515.</li>
      </ul>
`,
      "es": `
      <h2>Diferencias Clínicas entre el IMC y el Porcentaje de Grasa Corporal</h2>
      <p>El <strong>Índice de Masa Corporal (IMC)</strong> y el <strong>Porcentaje de Grasa Corporal (%GC)</strong> miden variables fisiológicas radicalmente distintas. Mientras que el IMC evalúa la masa total en función de la altura, el porcentaje de grasa desglosa esa masa en compartimentos fisiológicos: tejido adiposo y masa libre de grasa.</p>
      
      <h2>Modelos de 2 y 4 Compartimentos</h2>
      <p>En fisiología del ejercicio, el modelo de 2 compartimentos (2C) separa la masa grasa (FM) de la masa libre de grasa (FFM: músculo, hueso, órganos y agua). El modelo avanzado de 4 compartimentos (4C) cuantifica con exactitud el agua corporal total, el contenido mineral óseo y la masa celular activa.</p>

      <h2>Tabla Comparativa: IMC vs. Porcentaje de Grasa</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Parámetro</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500 font-bold">IMC (kg/m²)</th>
              <th class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">% Grasa Corporal</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6]">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Diferenciación de Tejidos</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500 font-bold">No distingue masa muscular de grasa</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">Aísla el tejido adiposo activo</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Utilidad Clínica</td>
              <td class="p-3 border border-[#e6e6e6]">Cribado poblacional rápido</td>
              <td class="p-3 border border-[#e6e6e6]">Salud metabólica y rendimiento atlético</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Obesidad de Peso Normal (NWO)</h2>
      <p>La obesidad de peso normal se define por un IMC normal (18.5 a 24.9) acompañado de un porcentaje de grasa elevado (&gt; 25% en hombres, &gt; 35% en mujeres), lo que multiplica por cuatro el riesgo de síndrome metabólico.</p>
`,
      "fr": `
      <h2>Différence Fondamentale entre IMC et Masse Grasse</h2>
      <p>L'<strong>Indice de Masse Corporelle (IMC)</strong> est un ratio mathématique rapide reliant le poids total à la taille au carré, sans distinguer le tissu musculaire de la masse adipeuse. À l'inverse, le <strong>pourcentage de graisse corporelle</strong> quantifie précisément la proportion de lipides stockés par rapport à la masse maigre métaboliquement active.</p>

      <h2>L'Obésité à Poids Normal : Le Danger Invisible</h2>
      <p>L'obésité à poids normal (Normal Weight Obesity) touche les individus dont l'IMC est compris entre 18,5 et 24,9 kg/m² mais dont la masse grasse dépasse 25% chez l'homme ou 35% chez la femme, augmentant considérablement les risques cardiovasculaires et l'inflammation systémique.</p>
`,
      "de": `
      <h2>Der physiologische Unterschied zwischen BMI und Körperfettanteil</h2>
      <p>Während der BMI lediglich das Verhältnis von Gesamtgewicht zu Körpergröße misst, unterscheidet der Körperfettanteil (%KFA) zwischen stoffwechselaktiver fettfreier Masse und Speicherfettgewebe.</p>

      <h2>Normalgewichtige Adipositas ('Skinny-Fat')</h2>
      <p>Personen mit normalem BMI (18,5–24,9 kg/m²), aber hohem Körperfettanteil (&gt; 25 % bei Männern, &gt; 35 % bei Frauen) weisen ein vierfach erhöhtes Risiko für metabolisches Syndrom und Insulinresistenz auf.</p>
`,
      "ko": `
      <h2>BMI와 체지방률의 근본적 생리학적 차이</h2>
      <p>체질량지수(BMI)는 체중과 신장만을 이용한 신속한 비만도 선별 지표이지만, 근육량과 체지방 조직을 직접 구별하지 못합니다. 반면 <strong>체지방률(%BF)</strong>은 체중 중 실제 지방 조직의 비율을 정확히 측정합니다.</p>

      <h2>정상체중 비만(Normal Weight Obesity, 마른 비만)</h2>
      <p>BMI는 18.5~24.9 kg/m²로 정상이지만 체지방률이 남성 25% 초과, 여성 35%를 초과하는 상태를 의미하며, 심대사 질환 및 인슐린 저항성 발생 위험이 현저히 높습니다.</p>
`
    }
  },

  "how-to-measure-body-fat-percentage": {
    "datePublished": "2026-07-15",
    "dateModified": "2026-10-28",
    "title": {
      "en": "How to Measure Body Fat Percentage: DEXA, Calipers & Methods Compared",
      "hi": "बॉडी फैट प्रतिशत कैसे मापें? डेक्सा स्कैन, कैलिपर्स व विधियों की तुलना",
      "ko": "체지방률 측정법 완벽 비교: DEXA 스캔, 캘리퍼, BIA 및 미 해군 공식",
      "de": "Körperfettanteil messen: DEXA, Caliper & BIA im wissenschaftlichen Vergleich",
      "es": "Cómo Medir el Porcentaje de Grasa Corporal: DEXA, Calibradores y Métodos",
      "fr": "Comment Mesurer son Taux de Graisse : DEXA, Pince et Impédance"
    },
    "category": {
    "en": "Body Composition",
    "hi": "बॉडी कंपोज़िशन",
    "ko": "체성분 분석",
    "de": "Körperzusammensetzung",
    "es": "Composición Corporal",
    "fr": "Composition Corporelle"
  },
    "description": {
      "en": "Compare five ways to check body fat. See DEXA scans, calipers, water tests, smart scales, and the US Navy formula.",
      "hi": "बॉडी फैट मापने की 5 प्रमुख विधियों का तुलनात्मक विश्लेषण। जानें डेक्सा स्कैन, हाइड्रोस्टैटिक वेइंग, स्किनफोल्ड कैलिपर्स, नेवी फॉर्मूला और बीआईए स्केल्स की सटीकता।",
      "ko": "체지방률을 측정하는 5가지 과학적 방법(DEXA 스캔, 수중 체중 측정법, 캘리퍼 피하지방 측정, 미 해군 신체둘레 공식, 생체전기임피던스 BIA)의 정확도와 접근성을 전격 비교합니다.",
      "de": "Wissenschaftlicher Vergleich der 5 Methoden zur Körperfettmessung: DEXA, hydrostatisches Wiegen, Hautfalten-Caliper, US-Navy-Formel und Bioimpedanzwaagen.",
      "es": "Comparativa de métodos para medir grasa corporal: DEXA, pesaje hidrostático, plicómetros, método de la Marina de EE. UU. y básculas de bioimpedancia.",
      "fr": "Comparatif scientifique des méthodes de mesure de la graisse corporelle : scanner DEXA, pesée hydrostatique, pince à plis cutanés et balance impédancemètre."
    },
    "contentHtml": {
      "en": `
      <h2>Why Measure Body Fat Percentage Instead of Weight Alone?</h2>
      <p>Two adults with the exact same height and scale weight share an identical Body Mass Index (BMI), yet one may carry 14% body fat from strength training while the other carries 32% body fat with lower skeletal muscle mass. Measuring <strong>body fat percentage</strong> separates essential and stored adipose tissue from bone, organs, water, and muscle, making it far more informative for tracking body recomposition and metabolic risk.</p>
      <p>No single measurement tool fits every budget or situation. Laboratory scans measure bone and soft tissue directly, whereas home methods estimate fat from skinfold thickness, body circumferences, or electrical resistance. Understanding how each method works—and what throws its readings off—prevents chasing noisy daily fluctuations.</p>

      <h2>The 5 Primary Body Fat Measurement Methods Compared</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Method</th>
              <th class="p-3 border border-[#e6e6e6]">Typical Error Margin</th>
              <th class="p-3 border border-[#e6e6e6]">How It Works</th>
              <th class="p-3 border border-[#e6e6e6]">Main Practical Trade-off</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6]">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold text-[#464feb]">DEXA Scan (DXA)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">± 1%–2% (Clinical Reference)</td>
              <td class="p-3 border border-[#e6e6e6]">Dual-energy X-ray beams differentiate bone mineral, lean soft tissue, and fat mass</td>
              <td class="p-3 border border-[#e6e6e6]">Clinic visit required; out-of-pocket imaging fee and very low radiation dose</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Hydrostatic (Underwater) Weighing</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">± 1.5%–2.5%</td>
              <td class="p-3 border border-[#e6e6e6]">Computes whole-body density via water displacement after full exhalation (Siri equation)</td>
              <td class="p-3 border border-[#e6e6e6]">Rarely available outside university labs; sensitive to trapped lung air</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Skinfold Calipers (Jackson-Pollock)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">± 3%–4%</td>
              <td class="p-3 border border-[#e6e6e6]">Measures double-fold subcutaneous fat thickness at 3 or 7 anatomical sites</td>
              <td class="p-3 border border-[#e6e6e6]">Accuracy depends heavily on consistent pinching technique; misses deep visceral fat</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold text-[#464feb]">U.S. Navy Tape Formula</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">± 3%–4%</td>
              <td class="p-3 border border-[#e6e6e6]">Logarithmic equation using height plus neck, abdomen/waist, and hip circumferences</td>
              <td class="p-3 border border-[#e6e6e6]">Free and repeatable at home; sensitive to tape tension and posture</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">Bioelectrical Impedance (BIA Scales)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">± 4%–6%</td>
              <td class="p-3 border border-[#e6e6e6]">Measures resistance to a mild electrical current passing through body water</td>
              <td class="p-3 border border-[#e6e6e6]">Swings sharply with hydration status, salt intake, recent exercise, and meals</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The U.S. Navy Circumference Method: Exact Formulas &amp; Worked Example</h2>
      <p>Developed by Hodgdon and Beckett (1984) at the Naval Health Research Center, the U.S. Navy equation relies on the biological contrast between skeletal frame size (approximated by height and neck circumference) and central/hip fat storage. Using inches for measurements:</p>
      <ul>
        <li><strong>Men (inches):</strong> <code>%BF = 86.010 &times; log10(abdomen - neck) - 70.041 &times; log10(height) + 36.76</code></li>
        <li><strong>Women (inches):</strong> <code>%BF = 163.205 &times; log10(waist + hip - neck) - 97.684 &times; log10(height) - 78.387</code></li>
      </ul>
      <p><strong>Worked Example (Male):</strong> Consider a man who is <strong>70 inches</strong> tall (5 ft 10 in / 177.8 cm) with a <strong>15-inch</strong> neck and a <strong>34-inch</strong> abdomen:</p>
      <ol class="space-y-1.5 my-3">
        <li>Subtract neck from abdomen: <code>34 - 15 = 19 inches</code>.</li>
        <li>Take base-10 logarithms: <code>log10(19) = 1.2788</code> and <code>log10(70) = 1.8451</code>.</li>
        <li>Compute score: <code>(86.010 &times; 1.2788) - (70.041 &times; 1.8451) + 36.76 = 109.99 - 129.23 + 36.76 = <strong>17.5% body fat</strong></code>.</li>
      </ol>
      <p><strong>Worked Example (Female):</strong> A woman measuring <strong>65 inches</strong> tall (165.1 cm) with a <strong>13-inch</strong> neck, <strong>28-inch</strong> waist, and <strong>38-inch</strong> hip calculates <code>28 + 38 - 13 = 53 inches</code>, yielding <code>(163.205 &times; 1.7243) - (97.684 &times; 1.8129) - 78.387 = <strong>25.9% body fat</strong></code>.</p>

      <h2>Standardized Tape Measurement Protocol for Consistent Home Tracking</h2>
      <p>Even the best circumference formula loses precision if you shift tape placement between weeks. Follow these repeatable steps every time:</p>
      <ul class="space-y-1.5 my-3">
        <li><strong>Measure fasted in the morning:</strong> Take readings after using the restroom and before breakfast or exercise so abdominal bloating and fluid shifts remain minimal.</li>
        <li><strong>Neck:</strong> Measure just below the larynx (Adam's apple) with the tape angled slightly downward toward the front while looking straight ahead.</li>
        <li><strong>Waist / Abdomen:</strong> For men using the Navy equation, wrap horizontally across the navel; for women, measure at the narrowest natural waist indentation at the end of a relaxed exhale without sucking in.</li>
        <li><strong>Hips (women):</strong> Stand with feet together and wrap horizontally around the widest protrusion of the glutes.</li>
        <li><strong>Keep tape snug but not indented:</strong> Use a flexible fiberglass tailor's tape resting flat against bare skin—never compress soft tissue.</li>
      </ul>

      <h2>How to Reduce BIA Smart-Scale Noise</h2>
      <p>Bioelectrical impedance scales do not measure fat directly; they measure total body water and infer fat-free mass using proprietary population formulas. If you become slightly dehydrated after a run or low-carb diet, total water drops, impedance rises, and the scale falsely reports an overnight jump in body fat. To track real long-term trends on a BIA scale, weigh under identical hydration conditions once or twice weekly and look at 14-day rolling averages rather than single readings.</p>

      <h2>Frequently Asked Questions</h2>
      <div class="space-y-4 my-4">
        <div>
          <h3 class="text-base font-bold">Why does a smart scale give a different body fat number than the U.S. Navy method?</h3>
          <p>Foot-to-foot BIA scales send current mainly up one leg and down the other, estimating total body composition from lower-body hydration and manufacturer regression curves. Circumference formulas model trunk-to-height proportions directly. Pick one primary method and compare changes over 4–8 weeks rather than mixing numbers across devices.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">Why do women naturally require higher body fat percentages than men?</h3>
          <p>Essential fat—required for hormone synthesis, cell membranes, and reproductive function—averages roughly 2%–5% in men compared with 10%–13% in women. Dropping below essential levels impairs endocrine and bone health.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">How often should I re-measure body fat percentage?</h3>
          <p>Every 2 to 4 weeks is ideal for tape circumferences or skinfold calipers. Meaningful changes in adipose tissue happen gradually; measuring every day mostly reflects water, glycogen, and digestive fluctuations.</p>
        </div>
      </div>

      <h2>Scientific References</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Hodgdon JA, Beckett MB. <em>Prediction of percent body fat for U.S. Navy men and women from body circumferences and height.</em> Naval Health Research Center Report No. 84-11 &amp; 84-29, 1984.</li>
        <li>Jackson AS, Pollock ML. <em>Generalized equations for predicting body density of men.</em> Br J Nutr 1978; 40(3):497-504. PMID: 718832.</li>
        <li>Siri WE. <em>Body composition from fluid spaces and density: analysis of methods.</em> In: Techniques for Measuring Body Composition. National Academy of Sciences, 1961.</li>
      </ul>
`,
      "hi": `
      <h2>बॉडी फैट प्रतिशत मापने की प्रमुख वैज्ञानिक विधियां</h2>
      <p>मानव शरीर में फैट प्रतिशत को सटीक रूप से मापने के लिए खेल विज्ञान और अस्पतालों में विभिन्न तकनीकों का उपयोग किया जाता है। प्रत्येक विधि की सटीकता, लागत और उपलब्धता अलग-अलग होती है।</p>

      <h2>बॉडी फैट मापने की 5 प्रमुख तकनीकों का तुलनात्मक विश्लेषण</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">मापन विधि</th>
              <th class="p-3 border border-[#e6e6e6]">नैदानिक सटीकता</th>
              <th class="p-3 border border-[#e6e6e6]">कार्य सिद्धांत</th>
              <th class="p-3 border border-[#e6e6e6]">मुख्य सीमा व खर्च</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6]">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold text-[#464feb]">डेक्सा स्कैन (DEXA Scan)</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">&plusmn; 1.0–1.5% (स्वर्ण मानक)</td>
              <td class="p-3 border border-[#e6e6e6]">दोहरी ऊर्जा एक्स-रे फोटॉन द्वारा हड्डियों, वसा और मांसपेशियों का त्रि-आयामी विश्लेषण</td>
              <td class="p-3 border border-[#e6e6e6]">उच्च लागत (₹3,000–₹8,000 प्रति स्कैन), विशेष केंद्रों में ही उपलब्ध</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">हाइड्रोस्टैटिक वेइंग (जल विस्थापन)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">&plusmn; 1.5–2.0%</td>
              <td class="p-3 border border-[#e6e6e6]">आर्किमिडीज सिद्धांत द्वारा पानी में वजन मापकर शरीर का घनत्व निकालना</td>
              <td class="p-3 border border-[#e6e6e6]">फेफड़ों की पूरी हवा निकालकर पानी में पूरी तरह डूबना पड़ता है</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">स्किनफोल्ड कैलिपर्स (कैलिपर चिमटी)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">&plusmn; 3.0–3.5%</td>
              <td class="p-3 border border-[#e6e6e6]">शरीर के 3 या 7 विशिष्ट बिंदुओं पर त्वचा के नीचे की वसा की परत की मोटाई मापना</td>
              <td class="p-3 border border-[#e6e6e6]">मापने वाले के कौशल पर निर्भर; पेट की गहरी आंतरिक विसरल चर्बी को नहीं मापता</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold text-[#464feb]">यू.एस. नेवी फॉर्मूला (टेप माप विधि)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">&plusmn; 3.0–4.0%</td>
              <td class="p-3 border border-[#e6e6e6]">गर्दन, कमर, कूल्हे और ऊंचाई के गणितीय लॉगरिदमिक अनुपात पर आधारित</td>
              <td class="p-3 border border-[#e6e6e6]">शून्य खर्च, घर पर आसानी से उपलब्ध; टेप सही जगह लगाना आवश्यक</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-semibold">बायोइलेक्ट्रिकल इम्पीडेंस (BIA स्केल्स)</td>
              <td class="p-3 border border-[#e6e6e6] font-bold">&plusmn; 4.0–6.0%</td>
              <td class="p-3 border border-[#e6e6e6]">शरीर में हानिरहित सूक्ष्म विद्युत तरंग भेजकर जल प्रतिरोध मापना</td>
              <td class="p-3 border border-[#e6e6e6]">पानी पीने की स्थिति, भोजन, कैफीन और पसीने से परिणाम में बहुत उतार-चढ़ाव आता है</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>यू.एस. नेवी फॉर्मूला: घर पर बॉडी फैट मापने का सबसे सटीक तरीका</h2>
      <p>अमेरिकी नौसेना स्वास्थ्य अनुसंधान केंद्र (हॉजडन व बेकेट, 1984) द्वारा विकसित यह सूत्र सेंटीमीटर में मापी गई परिधियों का उपयोग करता है:</p>
      <ul>
        <li><strong>पुरुषों के लिए:</strong> <code>%BF = 86.010 &times; log10(कमर - गर्दन) - 70.041 &times; log10(ऊंचाई) + 36.76</code></li>
        <li><strong>महिलाओं के लिए:</strong> <code>%BF = 163.205 &times; log10(कमर + कूल्हा - गर्दन) - 97.684 &times; log10(ऊंचाई) - 78.387</code></li>
      </ul>
      <p>यह विधि बिना किसी महंगे उपकरण के घर पर बॉडी फैट ट्रैक करने का सबसे विश्वसनीय और वैज्ञानिक तरीका है।</p>

      <h2>वैज्ञानिक संदर्भ</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Hodgdon JA, Beckett PR. <em>Prediction of percent body fat for U.S. Navy men and women from body circumferences and height.</em> Naval Health Research Center 1984.</li>
        <li>Jackson AS, Pollock ML. <em>Generalized equations for predicting body density of men.</em> Br J Nutr 1978; 40(3):497-504.</li>
      </ul>
`,
      "es": `
      <h2>Métodos Clínicos para Medir el Porcentaje de Grasa Corporal</h2>
      <p>Existen cinco modalidades principales: el <strong>escáner DEXA</strong> (patrón oro hospitalario, precisión &plusmn; 1.5%), el <strong>pesaje hidrostático</strong> subacuático, los <strong>plicómetros de pliegues cutáneos</strong> (Jackson-Pollock), el <strong>método de la Marina de EE. UU.</strong> (basado en circunferencias de cuello, cintura y cadera) y las <strong>básculas de bioimpedancia (BIA)</strong>.</p>
`,
      "fr": `
      <h2>Comment Mesurer son Taux de Graisse Corporelle</h2>
      <p>Le <strong>scanner DEXA</strong> constitue la référence médicale absolue. Pour un suivi régulier à domicile sans frais, la <strong>méthode de la Navy américaine</strong> (mesure du tour de cou, de taille et de hanches) offre une excellente précision clinique (&plusmn; 3%).</p>
`,
      "de": `
      <h2>Methoden zur Bestimmung des Körperfettanteils im Vergleich</h2>
      <p>DEXA-Scans gelten als klinischer Goldstandard. Für den Alltag stellt die <strong>US-Navy-Umfangsmethode</strong> (Taille, Nacken, Hüfte) die verlässlichste, kostenfreie Alternative zu fehleranfälligen Bioimpedanzwaagen dar.</p>
`,
      "ko": `
      <h2>체지방률 정밀 측정 5대 방식 종합 비교</h2>
      <p>병원 임상 기준인 <strong>DEXA 스캔</strong>(오차 &plusmn; 1.5%)이 가장 정확하며, 가정에서는 수분량에 따라 오차가 큰 BIA 체중계보다 <strong>미 해군 둘레 공식(목, 허리, 엉덩이 둘레)</strong>을 활용하는 것이 신뢰도가 높습니다.</p>
`
    }
  },

  "lean-body-mass-calculation-guide": {
    "datePublished": "2026-08-01",
    "dateModified": "2026-10-28",
    "title": {
      "en": "Lean Body Mass (LBM) Guide: Boer, James & Hume Formulas Compared",
      "hi": "लीन बॉडी मास (LBM) गाइड: बोअर, जेम्स व ह्यूम फॉर्मूलों की तुलना",
      "ko": "제지방량(LBM) 계산 가이드: Boer, James, Hume 공식과 기초대사량의 관계",
      "de": "Lean Body Mass (LBM) berechnen: Boer, James & Hume Formeln",
      "es": "Masa Magra Corporal (LBM): Fórmulas de Boer, James y Hume",
      "fr": "Masse Maigre (LBM) : Comparatif des Formules Boer, James et Hume"
    },
    "category": {
    "en": "Body Composition",
    "hi": "बॉडी कंपोज़िशन",
    "ko": "체성분 분석",
    "de": "Körperzusammensetzung",
    "es": "Composición Corporal",
    "fr": "Composition Corporelle"
  },
    "description": {
      "en": "Learn how to find your lean body mass. Compare the Boer, James, and Hume math formulas step by step.",
      "hi": "लीन बॉडी मास (LBM) की प्रमाण-आधारित गाइड। बोअर, जेम्स और ह्यूम सूत्रों की तुलना, चरणबद्ध गणना और कैच-मैकआर्डल सूत्र द्वारा बीएमआर का निर्धारण।",
      "ko": "제지방량(LBM)을 산출하는 3대 공식(Boer, James, Hume)의 장단점과 Katch-McArdle 기초대사량 공식을 심층 분석합니다.",
      "de": "Leitfaden zur fettfreien Magermasse (LBM): Boer, James und Hume Formeln im Vergleich sowie die Katch-McArdle-Stoffwechselgleichung.",
      "es": "Guía basada en evidencia de masa magra corporal (LBM): comparativa de las fórmulas de Boer, James y Hume, y cómo calcular el metabolismo basal con Katch-McArdle.",
      "fr": "Guide de référence de la masse maigre (LBM) : formules de Boer, James et Hume, calcul pas à pas et lien avec le métabolisme de base (Katch-McArdle)."
    },
    "contentHtml": {
      "en": `
      <h2>What Is Lean Body Mass (LBM) and Why Does It Matter?</h2>
      <p><strong>Lean Body Mass (LBM)</strong> represents the combined weight of every non-adipose compartment in the body: skeletal muscle, vital organs (heart, liver, kidneys, brain), bone mineral matrix, connective tissue, and total body water (note that strict "Fat-Free Mass" excludes tiny amounts of essential lipids in nerve and organ membranes, whereas in practical nutrition and anthropometry the two terms are commonly used interchangeably).</p>
      <p>Because adipose tissue has very low metabolic activity per kilogram compared with organs and skeletal muscle, knowing your LBM is much more useful than scale weight alone. It guides daily protein targets, explains resting energy expenditure differences between muscular and sedentary people of identical weight, and anchors pharmacokinetic fluid normalization.</p>

      <h2>Boer, James &amp; Hume LBM Equations Compared</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Formula</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500">Men Equation (W in kg, H in cm)</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500">Women Equation (W in kg, H in cm)</th>
              <th class="p-3 border border-[#e6e6e6]">Primary Use &amp; Behavior</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono text-xs">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-[#464feb]">Boer Formula (1984)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">0.407 &times; W + 0.267 &times; H - 19.2</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">0.252 &times; W + 0.473 &times; H - 48.3</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Fluid-volume &amp; GFR normalization; remains stable across heavier weights</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">James Formula (1976)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">1.10 &times; W - 128 &times; (W / H)²</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">1.07 &times; W - 148 &times; (W / H)²</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Classic metabolic baseline; quadratic term skews downward at very high BMI</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">Hume Formula (1966)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">0.32810 &times; W + 0.33929 &times; H - 29.5336</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">0.29569 &times; W + 0.41813 &times; H - 43.2933</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Total body water modeling (Journal of Clinical Pathology 1966)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Worked Calculation &amp; Why Formulas Diverge at Higher Weight</h2>
      <p>Take an adult male weighing <strong>75 kg</strong> at <strong>175 cm</strong> (5 ft 9 in):</p>
      <ul class="space-y-1.5 my-3">
        <li><strong>Boer (1984):</strong> <code>(0.407 &times; 75) + (0.267 &times; 175) - 19.2 = 30.525 + 46.725 - 19.2 = <strong>58.1 kg</strong></code> (58.05 kg exact)</li>
        <li><strong>James (1976):</strong> <code>(1.10 &times; 75) - 128 &times; (75 / 175)² = 82.5 - 23.51 = <strong>59.0 kg</strong></code></li>
        <li><strong>Hume (1966):</strong> <code>(0.32810 &times; 75) + (0.33929 &times; 175) - 29.5336 = 24.61 + 59.38 - 29.53 = <strong>54.4 kg</strong></code></li>
      </ul>
      <p>Notice what happens if the same 175 cm individual weighs <strong>130 kg</strong> (BMI 42.4 kg/m²): Boer estimates <strong>80.4 kg</strong> of lean mass (reflecting extra structural bone, blood volume, and leg musculature carried at heavier weight), whereas James drops to <strong>72.4 kg</strong> because its negative squared <code>(W/H)²</code> term penalizes very high weights disproportionately. This is why modern clinical and fluid-normalization benchmarks commonly favor the Boer formula across wide BMI ranges.</p>

      <h2>Linking Lean Body Mass to Calories &amp; Daily Protein</h2>
      <p>Once you have an LBM estimate—either from height/weight equations above or more accurately from <code>Scale Weight &times; (1 - Body Fat % / 100)</code>—you can apply two practical calculations:</p>
      <ol class="space-y-2 my-3">
        <li><strong>Katch-McArdle BMR Formula:</strong> Estimates resting expenditure directly from lean mass rather than total weight: <code>BMR (kcal/day) = 370 + (21.6 &times; LBM in kg)</code>. For 58.1 kg of LBM: <code>370 + (21.6 &times; 58.1) = <strong>1,625 kcal/day</strong></code> (or 1,624 kcal/day using unrounded 58.05 kg). This is particularly useful for lean strength athletes whose total weight underestimates their metabolic mass.</li>
        <li><strong>Protein Sizing Without Over-Dosing Fat Mass:</strong> General resistance-training protein targets (1.6 g/kg total weight) work well at moderate body fat, but for someone carrying significant excess adiposity (35%+ body fat), multiplying total weight can overshoot practical protein needs. Sizing protein closer to 1.8–2.2 g per kg of estimated LBM keeps intake tied to active lean tissue.</li>
      </ol>

      <h2>Frequently Asked Questions</h2>
      <div class="space-y-4 my-4">
        <div>
          <h3 class="text-base font-bold">Does gaining water weight or muscle glycogen count as Lean Body Mass?</h3>
          <p>Yes. Because LBM includes intracellular and extracellular water as well as stored muscle glycogen (each gram of glycogen binds roughly 3 grams of water), high-carbohydrate meals, creatine supplementation, or dehydration can shift measured LBM on DEXA or BIA scans by 1–2 kg even without true muscle protein growth.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">Are Boer and Hume accurate for competitive bodybuilders?</h3>
          <p>Height-and-weight LBM equations assume typical population muscle-to-fat proportions. An athlete carrying unusually high skeletal muscle at 8%–10% body fat will be underestimated by Boer, James, and Hume. When body fat percentage is known from calipers, U.S. Navy tape, or DEXA, computing <code>Weight &times; (1 - %BF/100)</code> is much closer to true LBM.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">Can you lose fat while keeping Lean Body Mass intact?</h3>
          <p>Maintaining a moderate calorie deficit (300–500 kcal/day), eating adequate daily protein, and performing progressive resistance training two to three times per week strongly preserve skeletal muscle mass during fat loss.</p>
        </div>
      </div>

      <h2>Scientific References</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Boer P. <em>Estimated lean body mass as an index for normalization of body fluid volumes in humans.</em> Am J Physiol 1984; 247(4 Pt 2):F632-F635. PMID: 6496691.</li>
        <li>Hume R. <em>Prediction of lean body mass from height and weight.</em> J Clin Pathol 1966; 19(4):389-391. PMID: 5929341.</li>
        <li>Mifflin MD, St Jeor ST, et al. <em>A new predictive equation for resting energy expenditure in healthy individuals.</em> Am J Clin Nutr 1990; 51(2):241-247. PMID: 2305711.</li>
      </ul>
`,
      "hi": `
      <h2>लीन बॉडी मास (LBM) का चिकित्सीय व चयापचय महत्व</h2>
      <p><strong>लीन बॉडी मास (Lean Body Mass / LBM)</strong>—जिसे फैट-फ्री मास भी कहा जाता है—शरीर के वसा रहित संपूर्ण भार को दर्शाता है। इसमें कंकाल की मांसपेशियां, महत्वपूर्ण आंतरिक अंग (हृदय, यकृत, वृक्क, मस्तिष्क), हड्डियों का खनिज ढांचा और शरीर का समस्त जल शामिल होता है। कुल शारीरिक भार की तुलना में लीन बॉडी मास ही यह तय करता है कि आपका शरीर आराम की स्थिति में कितनी कैलोरी जलाता है (BMR) और रक्त शर्करा का कितनी कुशलता से निस्तारण करता है।</p>

      <h2>तीन प्रमुख नैदानिक लीन बॉडी मास सूत्र</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">वैज्ञानिक सूत्र</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500">पुरुष समीकरण (वजन kg, कद cm)</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500">महिला समीकरण (वजन kg, कद cm)</th>
              <th class="p-3 border border-[#e6e6e6]">नैदानिक उपयोग</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono text-xs">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-[#464feb]">बोअर फॉर्मूला (Boer 1984)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">0.407 &times; W + 0.267 &times; H - 19.2</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">0.252 &times; W + 0.473 &times; H - 48.3</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">अस्पतालों में दवा की खुराक व किडनी फिल्ट्रेशन का आकलन</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">जेम्स फॉर्मूला (James 1976)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">1.10 &times; W - 128 &times; (W / H)²</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">1.07 &times; W - 148 &times; (W / H)²</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">एनेस्थीसिया क्लीयरेंस और आधारभूत मेटाबॉलिज्म</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">ह्यूम फॉर्मूला (Hume 1966)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">0.3281 &times; W + 0.33929 &times; H - 29.5336</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">0.29569 &times; W + 0.41813 &times; H - 43.2933</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">फार्माकोकाइनेटिक्स व शारीरिक जल आयतन मॉडलिंग</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>कैच-मैकआर्डल सूत्र: लीन बॉडी मास से बीएमआर निकालना</h2>
      <p>पारंपरिक सूत्र पूरे वजन के आधार पर कैलोरी निकालते हैं, जिससे अधिक वसा वाले लोगों का कैलोरी लक्ष्य गलत हो जाता है। <strong>कैच-मैकआर्डल (Katch-McArdle) समीकरण</strong> केवल सक्रिय मांसपेशियों और अंगों के वजन पर आधारित है:</p>
      <div class="my-4 p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)] font-mono text-sm">
        <code>BMR (kcal/दिन) = 370 + (21.6 &times; लीन बॉडी मास kg में)</code>
      </div>
      <p>उदाहरण के लिए, 60 kg लीन मास वाले व्यक्ति का न्यूनतम दैनिक कैलोरी खर्च <code>370 + (21.6 &times; 60) = 1,666 kcal/दिन</code> होगा।</p>

      <h2>मांसपेशियों की सुरक्षा क्यों जरूरी है?</h2>
      <ul>
        <li><strong>मेटाबॉलिज्म की सुरक्षा:</strong> मांसपेशियां आराम की अवस्था में वसा की तुलना में 3 गुना अधिक कैलोरी खर्च करती हैं। डाइटिंग के दौरान मांसपेशियां घटने से मेटाबॉलिज्म धीमा हो जाता है।</li>
        <li><strong>ग्लूकोज नियंत्रण:</strong> भोजन के बाद 80% से अधिक ग्लूकोज कंकाल की मांसपेशियों में ही अवशोषित होता है। अधिक लीन मास डायबिटीज से सीधी सुरक्षा देता है।</li>
        <li><strong>बुढ़ापे में कमजोरी से बचाव (Sarcopenia):</strong> पर्याप्त मांसपेशियां उम्र बढ़ने पर हड्डियों को टूटने से बचाती हैं और संतुलन बनाए रखती हैं।</li>
      </ul>

      <h2>वैज्ञानिक संदर्भ</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Boer P. <em>Estimated lean body mass as an index for normalization of body fluid volumes in humans.</em> Am J Physiol 1984; 247:F632-F636. PMID: 6496691.</li>
        <li>Katch FI, McArdle WD. <em>Nutrition, Weight Control, and Exercise.</em> Boston: Houghton Mifflin, 1977.</li>
      </ul>
`,
      "es": `
      <h2>Importancia Clínica de la Masa Magra Corporal (LBM)</h2>
      <p>La masa magra engloba todos los tejidos libres de grasa (músculo, hueso, órganos y agua). Las fórmulas clínicas de <strong>Boer (1984)</strong>, <strong>James (1976)</strong> y <strong>Hume (1966)</strong> permiten estimarla con precisión matemática para dosificación hospitalaria y cálculo metabólico mediante la fórmula de <strong>Katch-McArdle</strong> (BMR = 370 + 21.6 &times; LBM en kg).</p>
`,
      "fr": `
      <h2>Rôle Métabolique de la Masse Maigre (LBM)</h2>
      <p>La masse maigre représente le déterminant majeur de la dépense énergétique de repos. L'équation de Boer (1984) et la formule métabolique de Katch-McArdle permettent d'adapter les apports caloriques et protéiques au profil musculaire réel de chaque individu.</p>
`,
      "de": `
      <h2>Klinische Bedeutung der fettfreien Magermasse (LBM)</h2>
      <p>Die Formeln nach Boer, James und Hume berechnen die fettfreie Masse als Grundlage für Arzneimitteldosierungen und die Katch-McArdle-Formel zur präzisen Bestimmung des Grundumsatzes.</p>
`,
      "ko": `
      <h2>제지방량(LBM) 산출 공식과 대사적 가치</h2>
      <p>Boer(1984), James(1976), Hume(1966) 공식은 체중과 신장을 통해 제지방량을 산출하며, 이를 바탕으로 한 Katch-McArdle 공식은 근육량 중심의 가장 정확한 기초대사량을 도출합니다.</p>
`
    }
  },

  "waist-to-hip-ratio-guide": {
    "datePublished": "2026-08-15",
    "dateModified": "2026-10-28",
    "title": {
      "en": "Waist-to-Hip Ratio Guide: Measuring Protocol & Heart Risk Thresholds",
      "hi": "कमर-कूल्हा अनुपात (WHR) गाइड: मापन प्रोटोकॉल व हृदय जोखिम सीमाएं",
      "ko": "허리-엉덩이 둘레 비율(WHR) 가이드: WHO 측정 프로토콜 및 심혈관 위험도",
      "de": "Taille-Hüft-Verhältnis (WHR): Messung & kardiovaskuläre Grenzwerte",
      "es": "Relación Cintura-Cadera (RCC): Protocolo de Medición y Riesgo Cardíaco",
      "fr": "Ratio Taille-Hanches (RTH) : Protocole de Mesure et Risques Cardiaques"
    },
    "category": {
    "en": "Body Composition",
    "hi": "बॉडी कंपोज़िशन",
    "ko": "체성분 분석",
    "de": "Körperzusammensetzung",
    "es": "Composición Corporal",
    "fr": "Composition Corporelle"
  },
    "description": {
      "en": "Check your waist-to-hip ratio using WHO tape rules. Spot belly fat and heart health risk by sex.",
      "hi": "कमर-कूल्हा अनुपात (WHR) की आधिकारिक गाइड। डब्ल्यूएचओ मापन तकनीक, पेट की चर्बी (एंड्रॉइड) बनाम कूल्हे की चर्बी (गाइनॉइड) और हृदय रोग की सीमाएं।",
      "ko": "세계보건기구(WHO) 공인 허리-엉덩이 둘레 비율(WHR) 가이드. 사과형(내장지방)과 서양배형(피하지방) 체형 구분법과 성별 심혈관 질환 위험 기준치를 확인하세요.",
      "de": "Leitfaden zum Taille-Hüft-Verhältnis (WHR): WHO-Messanleitung, viszerales Bauchfett vs. subkutanes Hüftfett und kardiovaskuläre Risikoschwellen.",
      "es": "Guía de la relación cintura-cadera (RCC): protocolo oficial de la OMS, grasa androide vs ginoide y valores de corte para hombres y mujeres.",
      "fr": "Guide du ratio taille-hanches (RTH) : protocole officiel de l'OMS, différenciation graisse androïde vs ginoïde et seuils de risque coronarien."
    },
    "contentHtml": {
      "en": `
      <h2>Why Waist-to-Hip Ratio Captures Risk That BMI Misses</h2>
      <p>Body Mass Index evaluates total mass relative to height, yet two adults with the same BMI can carry completely different health profiles depending on where adipose tissue sits. Subcutaneous fat stored around the hips and thighs behaves quite differently from metabolically active <strong>visceral fat</strong> packed around abdominal organs like the liver and pancreas.</p>
      <p>The <strong>Waist-to-Hip Ratio (WHR)</strong> quantifies that distribution simply as <code>Waist Circumference &divide; Hip Circumference</code>. Higher ratios point toward central ("android" or apple-shaped) fat accumulation, while lower ratios reflect gluteofemoral ("gynoid" or pear-shaped) storage.</p>

      <h2>WHO Standardized Tape Measurement Protocol</h2>
      <p>Accurate comparison against World Health Organization (WHO) cutoffs requires consistent anatomical landmarks rather than guessing by belt size (pants sit below the anatomical waist):</p>
      <ol class="space-y-1.5 my-3">
        <li><strong>Stand upright and relaxed:</strong> Measure on bare skin with feet close together and weight evenly balanced.</li>
        <li><strong>Find the anatomical waist:</strong> Locate the midpoint between the bottom edge of your lowest palpable rib and the top ridge of your hip bone (iliac crest). Wrap a flexible tape horizontally around this level and take the reading at the end of a normal, relaxed exhale without pulling the tape tight into the skin.</li>
        <li><strong>Measure the widest hip circumference:</strong> Wrap the tape horizontally around the maximum protrusion of the buttocks while keeping the tape parallel to the floor.</li>
        <li><strong>Divide waist by hip:</strong> Both numbers must share the same unit (cm or inches).</li>
      </ol>

      <h2>Official WHO Waist-to-Hip Ratio Thresholds &amp; Complementary Metrics</h2>
      <p>In its 2011 expert consultation report on waist circumference and waist-to-hip ratio, the World Health Organization defined substantially increased risk of metabolic complications (type 2 diabetes and cardiovascular disease) at <strong>WHR &ge; 0.90 for men</strong> and <strong>WHR &ge; 0.85 for women</strong>. Many health screenings group lower thresholds as below:</p>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Metabolic Risk Category</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500 font-bold">Men WHR</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500 font-bold">Women WHR</th>
              <th class="p-3 border border-[#e6e6e6]">Practical Interpretation</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-emerald-600 font-bold">Lower Risk</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">&lt; 0.90</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">&lt; 0.80</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Lower central visceral fat relative to hip frame</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-amber-600 font-bold">Borderline / Moderate Band</td>
              <td class="p-3 border border-[#e6e6e6] text-amber-600 font-bold">0.90 – 0.99 (WHO cutoff &ge; 0.90)</td>
              <td class="p-3 border border-[#e6e6e6] text-amber-600 font-bold">0.80 – 0.84</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">In men, &ge; 0.90 already triggers WHO substantially increased risk</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-rose-600 font-bold">Substantially Elevated Risk</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-600 font-bold">&ge; 1.00</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-600 font-bold">&ge; 0.85</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Strong central adiposity signal warranting cardiometabolic checkup</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Worked Example: Same BMI, Very Different WHR</h2>
      <p>Suppose two women both stand <strong>165 cm</strong> tall and weigh <strong>67 kg</strong> (identical BMI of <strong>24.6 kg/m²</strong>, just inside the standard adult healthy bracket):</p>
      <ul class="space-y-1.5 my-3">
        <li><strong>Person A:</strong> Waist <strong>76 cm</strong>, Hips <strong>98 cm</strong> &rarr; <code>WHR = 76 / 98 = <strong>0.78</strong></code> (well below the WHO 0.85 risk threshold; waist-to-height ratio 0.46).</li>
        <li><strong>Person B:</strong> Waist <strong>88 cm</strong>, Hips <strong>94 cm</strong> &rarr; <code>WHR = 88 / 94 = <strong>0.94</strong></code> (exceeds the WHO 0.85 threshold despite a "normal" BMI; waist-to-height ratio 0.53).</li>
      </ul>
      <p>BMI alone fails to flag Person B's central adiposity. Pairing WHR (or waist-to-height ratio, where &lt; 0.50 is a general target across sexes) catches central fat risk early.</p>

      <h2>What the INTERHEART Study Demonstrated Globally</h2>
      <p>Evidence from the large international <strong>INTERHEART case-control study</strong> (Yusuf et al., <em>The Lancet</em> 2005; 27,098 participants across 52 countries: 12,461 myocardial infarction cases and 14,637 controls) showed that abdominal obesity captured by waist-to-hip ratio was a much stronger and more consistent predictor of heart attack risk across men, women, and diverse ethnic groups than BMI. Once adjusted for WHR and standard risk factors, the modest association between BMI and heart attack was no longer statistically significant.</p>

      <h2>Limitations of WHR &amp; Practical Tracking Tips</h2>
      <p>Because WHR is a ratio, it can stay unchanged if both waist and hips expand equally—or rise slightly if someone builds or loses glute mass while waist stays steady. Therefore, always record your <strong>raw waist circumference in centimeters or inches alongside WHR</strong> every 4 weeks so you see whether waist size itself is shrinking.</p>

      <h2>Frequently Asked Questions</h2>
      <div class="space-y-4 my-4">
        <div>
          <h3 class="text-base font-bold">Should I use Waist-to-Hip Ratio or Waist-to-Height Ratio?</h3>
          <p>Both outperform BMI alone for central fat screening. WHR has decades of cardiovascular trial data (including WHO 2011 cutoffs and INTERHEART), while waist-to-height ratio (&lt; 0.50 target) needs only one circumference measurement and applies uniformly across heights. Tracking raw waist plus WHR gives clear context.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">Can spot-reduction exercises lower my WHR?</h3>
          <p>Abdominal exercises strengthen core musculature, but local fat cannot be burned selectively from the waist. Sustained modest calorie deficits, aerobic activity, sleep hygiene, and resistance training gradually reduce visceral adipose stores system-wide.</p>
        </div>
      </div>

      <h2>Scientific References</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>World Health Organization. <em>Waist circumference and waist-hip ratio: report of a WHO expert consultation.</em> Geneva: WHO, 2011.</li>
        <li>Yusuf S, Hawken S, Ounpuu S, et al. <em>Obesity and the risk of myocardial infarction in 27,000 participants from 52 countries: a case-control study.</em> The Lancet 2005; 366(9497):1640-1649. PMID: 16271645.</li>
        <li>Ashwell M, Gibson S. <em>Waist-to-height ratio as an indicator of early health risk: simpler and more predictive than using a matrix based on BMI and waist circumference.</em> BMJ Open 2016; 6(3):e010159. PMID: 26975935.</li>
      </ul>
`,
      "hi": `
      <h2>कमर-कूल्हा अनुपात (WHR): मापन प्रोटोकॉल और हृदय स्वास्थ्य</h2>
      <p>बॉडी मास इंडेक्स केवल ऊंचाई के अनुपात में कुल वजन बताता है, लेकिन यह नहीं बता पाता कि चर्बी शरीर के किस हिस्से में जमा है। कार्डियोलॉजी में यह सिद्ध हो चुका है कि <strong>चर्बी का वितरण कुल वजन से कहीं अधिक महत्वपूर्ण है</strong>। <strong>कमर-कूल्हा अनुपात (Waist-to-Hip Ratio / WHR)</strong> पेट की आंतरिक चर्बी (एंड्रॉइड/सेब जैसी आकृति) और कूल्हों की चर्बी (गाइनॉइड/नाशपाती जैसी आकृति) के बीच अंतर करने का सबसे सटीक पैमाना है।</p>

      <h2>डब्ल्यूएचओ मापन प्रोटोकॉल (टेप से सही माप कैसे लें?)</h2>
      <ol class="space-y-2 my-4">
        <li><strong>कमर का घेरा:</strong> सीधे खड़े होकर सामान्य रूप से सांस बाहर छोड़ें। अपनी सबसे निचली पसली और कूल्हे की हड्डी के ठीक बीच के सबसे संकरे हिस्से पर लचीला टेप लपेटें।</li>
        <li><strong>कूल्हे का घेरा:</strong> नितंबों (हिप्स) के सबसे चौड़े हिस्से पर टेप को जमीन के बिल्कुल समानांतर रखते हुए मापें।</li>
        <li><strong>अनुपात की गणना:</strong> <code>WHR = कमर का माप / कूल्हे का माप</code> (दोनों माप एक ही इकाई में होने चाहिए, जैसे सेंटीमीटर)।</li>
      </ol>

      <h2>विश्व स्वास्थ्य संगठन (WHO) द्वारा निर्धारित जोखिम सीमाएं</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">हृदय-संवहनी जोखिम स्तर</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500 font-bold">पुरुष WHR सीमा</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500 font-bold">महिला WHR सीमा</th>
              <th class="p-3 border border-[#e6e6e6]">नैदानिक स्वास्थ्य प्रभाव</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-emerald-600 font-bold">कम जोखिम (स्वस्थ गाइनॉइड)</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">&le; 0.90</td>
              <td class="p-3 border border-[#e6e6e6] text-emerald-600 font-bold">&le; 0.80</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">विसरल फैट का सुरक्षित स्तर; न्यूनतम हृदय रोग जोखिम</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-amber-600 font-bold">मध्यम जोखिम</td>
              <td class="p-3 border border-[#e6e6e6] text-amber-600 font-bold">0.91 – 0.99</td>
              <td class="p-3 border border-[#e6e6e6] text-amber-600 font-bold">0.81 – 0.84</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">पेट में चर्बी का संचय शुरू; खानपान व व्यायाम में सुधार आवश्यक</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-rose-600 font-bold">उच्च जोखिम (एंड्रॉइड मोटापा)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-600 font-bold">&ge; 1.00</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-600 font-bold">&ge; 0.85</td>
              <td class="p-3 border border-[#e6e6e6] font-sans text-rose-600">टाइप-2 डायबिटीज, स्ट्रोक और दिल के दौरे का अत्यधिक जोखिम</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>प्रसिद्ध इंटरहार्ट (INTERHEART) अध्ययन के निष्कर्ष</h2>
      <p>52 देशों के 27,000 से अधिक लोगों पर किए गए प्रतिष्ठित <em>The Lancet</em> के <strong>INTERHEART अध्ययन</strong> ने साबित किया कि दिल के दौरे की भविष्यवाणी करने में बीएमआई की तुलना में कमर-कूल्हा अनुपात कहीं अधिक शक्तिशाली है। शीर्ष 20% WHR वाले व्यक्तियों में दिल का दौरा पड़ने की संभावना सामान्य से <strong>3 गुना अधिक</strong> पाई गई। पेट की भीतरी चर्बी सीधे पोर्टल वेन द्वारा लिवर में फ्री फैटी एसिड छोड़ती है, जिससे धमनियों में सूजन और ब्लॉकेज तेजी से बढ़ता है।</p>

      <h2>वैज्ञानिक संदर्भ</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>World Health Organization. <em>Waist circumference and waist-hip ratio: report of a WHO expert consultation.</em> Geneva: WHO, 2011.</li>
        <li>Yusuf S, et al. <em>Obesity and the risk of myocardial infarction in 27,000 participants from 52 countries.</em> The Lancet 2005; 366:1640-1649. PMID: 16271645.</li>
      </ul>
`,
      "es": `
      <h2>Protocolo Oficial de la Relación Cintura-Cadera (RCC)</h2>
      <p>La relación cintura-cadera es el estándar epidemiológico para diferenciar la distribución androide (abdominal) de la ginoide (glúteos y muslos). El estudio internacional INTERHEART (The Lancet) demostró que la obesidad abdominal evaluada por la RCC predice el riesgo de infarto de miocardio con mucha mayor precisión que el IMC.</p>
      <p><strong>Criterios de riesgo de la OMS:</strong> Riesgo elevado a partir de <strong>&ge; 0.90 en hombres</strong> y <strong>&ge; 0.85 en mujeres</strong>.</p>
`,
      "fr": `
      <h2>Protocole Officiel du Ratio Taille-Hanches (RTH)</h2>
      <p>L'étude internationale INTERHEART a prouvé que la graisse abdominale viscérale mesurée par le ratio taille-hanches explique plus de 24% des premiers infarctus du myocarde dans le monde. L'OMS fixe le seuil d'alerte cardiovasculaire à <strong>0,90 chez l'homme</strong> et <strong>0,85 chez la femme</strong>.</p>
`,
      "de": `
      <h2>Taille-Hüft-Verhältnis (WHR): Risikoschwellen nach WHO</h2>
      <p>Die renommierte INTERHEART-Studie belegte, dass das Taille-Hüft-Verhältnis Herzinfarkte dreifach genauer vorhersagt als der BMI. Werte ab <strong>0,90 bei Männern</strong> und <strong>0,85 bei Frauen</strong> kennzeichnen behandlungsbedürftiges viszerales Bauchfett.</p>
`,
      "ko": `
      <h2>허리-엉덩이 둘레 비율(WHR)과 심근경색 위험도</h2>
      <p>52개국 2만 7천 명을 대상으로 한 란셋(Lancet) INTERHEART 연구는 복부 비만을 나타내는 WHR이 단순 BMI보다 심근경색을 3배 더 정확히 예측함을 입증했습니다. WHO 기준치는 <strong>남성 0.90 이하</strong>, <strong>여성 0.80 이하</strong>가 정상입니다.</p>
`
    }
  },

  "ideal-body-weight-formulas": {
    "datePublished": "2026-09-01",
    "dateModified": "2026-10-28",
    "title": {
      "en": "Ideal Body Weight Formulas: Devine, Robinson, Miller & Hamwi Compared",
      "hi": "आदर्श शारीरिक वजन (IBW) फॉर्मूले: डिवाइन, रॉबिन्सन, मिलर व हामवी की तुलना",
      "ko": "이상 체중(IBW) 공식 비교: Devine, Robinson, Miller 및 Hamwi 완벽 분석",
      "de": "Idealgewicht-Formeln im Vergleich: Devine, Robinson, Miller & Hamwi",
      "es": "Fórmulas de Peso Corporal Ideal: Devine, Robinson, Miller y Hamwi",
      "fr": "Formules du Poids Idéal : Comparatif Devine, Robinson, Miller et Hamwi"
    },
    "category": {
    "en": "Body Composition",
    "hi": "बॉडी कंपोज़िशन",
    "ko": "체성분 분석",
    "de": "Körperzusammensetzung",
    "es": "Composición Corporal",
    "fr": "Composition Corporelle"
  },
    "description": {
      "en": "Compare four ideal body weight formulas side by side. See Devine, Robinson, Miller, and Hamwi targets.",
      "hi": "चार प्रमुख आदर्श वजन (IBW) फॉर्मूलों की वैज्ञानिक तुलना। डिवाइन, रॉबिन्सन, मिलर और हामवी समीकरणों के माध्यम से संदर्भ वजन की गणना समझें।",
      "ko": "4대 이상 체중(IBW) 공식(Devine, Robinson, Miller, Hamwi)의 산출식과 신체 구성을 반영한 조정 체중(AdjBW)의 과학적 비교 분석.",
      "de": "Wissenschaftlicher Vergleich der 4 Idealgewicht-Formeln: Devine, Robinson, Miller und Hamwi sowie die Anwendung des Referenzgewichts.",
      "es": "Comparativa científica de las cuatro fórmulas de peso ideal: Devine, Robinson, Miller y Hamwi, y cómo calcular el peso corporal de referencia.",
      "fr": "Comparatif scientifique des 4 formules de poids idéal (Devine, Robinson, Miller, Hamwi) et calcul du poids de référence selon la composition corporelle."
    },
    "contentHtml": {
      "en": `
      <h2>Why Ideal Body Weight Equations Still Exist Alongside BMI</h2>
      <p>Body Mass Index defines a broad healthy weight span covering roughly 15 to 22 kilograms for an average adult height. That range works well for population health screening, but pharmacokinetics, hospital dietetics, and mechanical ventilation protocols often require a single height-based reference weight—commonly called <strong>Ideal Body Weight (IBW)</strong> or <strong>Predicted Body Weight (PBW)</strong>—that ignores excess fat tissue.</p>
      <p>Because organs and lungs scale tightly with skeletal stature rather than adipose gain, Pai and Paloucek (2000) documented how historical height-weight actuarial tables evolved into simple bedside rules of thumb (50 kg + 2.3 kg per inch above 5 feet for men) and regression equations like Devine and Robinson.</p>

      <h2>The Four Major Ideal Body Weight Formulas Compared</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">Formula</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500">Men (Height &gt; 5 ft / 60 in)</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500">Women (Height &gt; 5 ft / 60 in)</th>
              <th class="p-3 border border-[#e6e6e6]">Origin &amp; Context</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono text-xs">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-[#464feb]">Devine (1974)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">50.0 kg + 2.3 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">45.5 kg + 2.3 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Gentamicin pharmacokinetics; matches ARDSnet PBW baseline</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">Robinson (1983)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">52.0 kg + 1.9 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">49.0 kg + 1.7 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Refined via Metropolitan Life regression data for drug dosing</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">Miller (1983)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">56.2 kg + 1.41 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">53.1 kg + 1.36 kg &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Flatter slope; produces higher IBW estimates for shorter adults</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">Hamwi (1964)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">106 lbs + 6 lbs &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">100 lbs + 5 lbs &times; (in - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">Quick clinical dietetics rule of thumb (~48.1 kg / ~45.4 kg base)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Worked Calculation Comparison Across All Four Equations</h2>
      <p>Notice how closely the equations align near average heights, yet diverge slightly at shorter or taller statures:</p>
      <ul class="space-y-1.5 my-3">
        <li><strong>Man at 5 ft 9 in (69 inches / 175 cm — 9 inches over 5 ft):</strong>
          Devine = <code>50.0 + (2.3 &times; 9) = <strong>70.7 kg</strong></code>;
          Robinson = <code>52.0 + (1.9 &times; 9) = <strong>69.1 kg</strong></code>;
          Miller = <code>56.2 + (1.41 &times; 9) = <strong>68.9 kg</strong></code>;
          Hamwi = <code>106 + (6 &times; 9) = 160 lbs (<strong>72.6 kg</strong>)</code>.</li>
        <li><strong>Woman at 5 ft 4 in (64 inches / 163 cm — 4 inches over 5 ft):</strong>
          Devine = <code>45.5 + (2.3 &times; 4) = <strong>54.7 kg</strong></code>;
          Robinson = <code>49.0 + (1.7 &times; 4) = <strong>55.8 kg</strong></code>;
          Miller = <code>53.1 + (1.36 &times; 4) = <strong>58.5 kg</strong></code>;
          Hamwi = <code>100 + (5 &times; 4) = 120 lbs (<strong>54.4 kg</strong>)</code>.</li>
      </ul>

      <h2>Adjusted Body Weight &amp; Predicted Body Weight in Practice</h2>
      <p>Pure IBW ignores excess tissue perfusion completely, which can under-estimate clearance for certain moderately water-soluble compounds or calorie estimates in heavy individuals. Pharmacologists therefore use <strong>Adjusted Body Weight (AdjBW)</strong> when actual body weight exceeds IBW by 20%–30% or more:</p>
      <div class="my-4 p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)] font-mono text-sm">
        <code>Adjusted Body Weight (kg) = IBW + 0.40 &times; (Actual Weight - IBW)</code>
      </div>
      <p><strong>Worked AdjBW Example:</strong> A 5 ft 9 in man (Devine IBW = 70.7 kg) weighing 100 kg has an AdjBW of <code>70.7 + 0.40 &times; (100 - 70.7) = 70.7 + 11.72 = <strong>82.4 kg</strong></code>.</p>
      <p>Meanwhile, in critical care lung-protective ventilation, the landmark <strong>ARDS Network trial</strong> (<em>NEJM</em> 2000; 861 patients) used Predicted Body Weight (50.0 + 2.3 &times; [height in - 60] for men; 45.5 + 2.3 &times; [height in - 60] for women) to set ventilator tidal volumes at <strong>6 mL/kg PBW</strong> rather than 12 mL/kg. Mortality dropped from 39.8% in the traditional-volume group to 31.0% in the lower-volume group (P = 0.007), demonstrating why scaling airway volume by height instead of fat mass saves lives.</p>

      <h2>Limitations for Athletes &amp; Adults Under 5 Feet Tall</h2>
      <p>First, IBW formulas were never designed as aesthetic weight targets; muscular athletes frequently carry 10–15 kg above Devine IBW with low body fat and robust cardiovascular fitness. Second, because every classic formula begins at 60 inches (5 ft), subtracting inches below 5 ft can produce unrealistically low weights in shorter women (&lt; 152 cm), making the healthy WHO BMI range (18.5–24.9 kg/m², or 18.5–22.9 kg/m² for Asian/Indian adults) much better suited for everyday personal goals.</p>

      <h2>Frequently Asked Questions</h2>
      <div class="space-y-4 my-4">
        <div>
          <h3 class="text-base font-bold">Which IBW formula is considered the most accurate for personal weight goals?</h3>
          <p>Pai and Paloucek (2000) concluded that Devine, Robinson, and Miller yield closely aligned clinical estimates because all descend from historical actuarial mortality tables. For personal lifestyle goals rather than clinical dosing, viewing the full healthy BMI weight range for your height gives a far healthier target than aiming at one rigid kilogram number.</p>
        </div>
        <div>
          <h3 class="text-base font-bold">Why does Devine IBW differ from the middle of the healthy BMI range?</h3>
          <p>Devine's equation increases weight linearly per inch, whereas BMI scales weight with height squared (height²). As a result, Devine tends to sit near BMI 22–23 for average-height men, slightly lower for shorter women, and leans lower at very tall statures (&gt; 190 cm).</p>
        </div>
      </div>

      <h2>Scientific References</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Pai MP, Paloucek FP. <em>The origin of the "ideal" body weight equations.</em> Ann Pharmacother 2000; 34(9):1066-1069. PMID: 10981254.</li>
        <li>Robinson JD, Lupkiewicz SM, Palenik L, Lopez LM, Ariet M. <em>Determination of ideal body weight for drug dosage calculations.</em> Am J Hosp Pharm 1983; 40(6):1016-1019. PMID: 6869387.</li>
        <li>The Acute Respiratory Distress Syndrome Network. <em>Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome.</em> N Engl J Med 2000; 342(18):1301-1308. PMID: 10793162.</li>
      </ul>
`,
      "hi": `
      <h2>आदर्श शारीरिक वजन (IBW) का इतिहास और चिकित्सीय महत्व</h2>
      <p>क्लिनिकल मेडिसिन, आईसीयू क्रिटिकल केयर और फार्माकोलॉजी में डॉक्टरों को किसी मरीज के <strong>आदर्श शारीरिक वजन (Ideal Body Weight / IBW)</strong> की सटीक गणना करनी होती है। जहां बीएमआई लगभग 15 से 20 किलोग्राम की एक विस्तृत वजन सीमा देता है, वहीं अस्पताल में वेंटिलेटर की सेटिंग्स, कीमोथेरेपी और एंटीबायोटिक्स (जैसे वैनकोमाइसिन व जेंटामाइसिन) की सटीक खुराक तय करने के लिए मरीज के फेफड़ों और सक्रिय अंगों के आधार पर एक निश्चित वजन आंकड़े की आवश्यकता होती है।</p>

      <h2>आदर्श वजन के चार प्रमुख ऐतिहासिक और नैदानिक सूत्र</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-[#e6e6e6] bg-[var(--card)] p-4">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-[#e6e6e6] bg-[#f5f5f5] font-bold text-[#1f2937]">
              <th class="p-3 border border-[#e6e6e6]">सूत्र का नाम</th>
              <th class="p-3 border border-[#e6e6e6] text-blue-500">पुरुष समीकरण (5 फीट से अधिक ऊंचाई पर)</th>
              <th class="p-3 border border-[#e6e6e6] text-rose-500">महिला समीकरण (5 फीट से अधिक ऊंचाई पर)</th>
              <th class="p-3 border border-[#e6e6e6]">प्रमुख चिकित्सीय उपयोग</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e6e6e6] font-mono text-xs">
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold text-[#464feb]">डिवाइन फॉर्मूला (Devine 1974)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">50.0 kg + 2.3 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">45.5 kg + 2.3 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">विश्वव्यापी आईसीयू मानक, वेंटिलेटर टाइडल वॉल्यूम (ARDSnet)</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">रॉबिन्सन फॉर्मूला (Robinson 1983)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">52.0 kg + 1.9 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">49.0 kg + 1.7 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">नैदानिक पोषण और आहार योजना निर्धारण</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">मिलर फॉर्मूला (Miller 1983)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">56.2 kg + 1.41 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">53.1 kg + 1.36 kg &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">कम ऊंचाई वाले वयस्कों के लिए संशोधित वक्र</td>
            </tr>
            <tr>
              <td class="p-3 border border-[#e6e6e6] font-sans font-semibold">हामवी फॉर्मूला (Hamwi 1964)</td>
              <td class="p-3 border border-[#e6e6e6] text-blue-500">106 lbs + 6 lbs &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] text-rose-500">100 lbs + 5 lbs &times; (इंच - 60)</td>
              <td class="p-3 border border-[#e6e6e6] font-sans">अमेरिकी क्लिनिकल डायटेटिक्स में व्यापक रूप से प्रचलित</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>मोटे व्यक्तियों के लिए समायोजित शारीरिक वजन (Adjusted Body Weight)</h2>
      <p>जब किसी मरीज का वास्तविक वजन उसके आदर्श वजन से 20% अधिक या बीएमआई 30 से अधिक होता है, तो दवा की खुराक कुल वजन पर देने से विषाक्तता (toxicity) हो सकती है। इसलिए फार्माकोलॉजिस्ट <strong>एडजस्टेड बॉडी वेट (AdjBW)</strong> की गणना करते हैं:</p>
      <div class="my-4 p-4 rounded-xl border border-[#e6e6e6] bg-[var(--card)] font-mono text-sm">
        <code>एडजस्टेड वजन (kg) = IBW + 0.40 &times; (वास्तविक वजन - IBW)</code>
      </div>
      <p>उदाहरण के लिए, यदि 70 किग्रा आदर्श वजन वाले व्यक्ति का वास्तविक वजन 120 किग्रा है, तो उसका समायोजित वजन <code>70 + 0.4 &times; (120 - 70) = 90.0 किग्रा</code> होगा, जिसका उपयोग एंटीबायोटिक खुराक के लिए किया जाता है।</p>

      <h2>आईसीयू में वेंटिलेटर सेटिंग्स: फेफड़ों की सुरक्षा</h2>
      <p>तीव्र श्वसन संकट (ARDS) के दौरान, प्रसिद्ध ARDS Network परीक्षण ने साबित किया कि मैकेनिकल वेंटिलेटर को वास्तविक वजन के बजाय <strong>आदर्श वजन के प्रति किलोग्राम केवल 6 मिलीलीटर टाइडल वॉल्यूम</strong> पर सेट किया जाना चाहिए। वजन बढ़ने पर फेफड़े बड़े नहीं होते; वास्तविक वजन पर वेंटिलेटर चलाने से फेफड़ों की वायु-थैलियां फट सकती हैं (barotrauma)।</p>

      <h2>वैज्ञानिक संदर्भ</h2>
      <ul class="text-xs text-[var(--muted-foreground)] space-y-1">
        <li>Devine BJ. <em>Gentamicin therapy.</em> Drug Intell Clin Pharm 1974; 8:650-655.</li>
        <li>The ARDS Network. <em>Ventilation with lower tidal volumes for acute lung injury and ARDS.</em> N Engl J Med 2000; 342:1301-1308. PMID: 10793162.</li>
      </ul>
`,
      "es": `
      <h2>Fórmulas Clínicas de Peso Corporal Ideal (IBW)</h2>
      <p>Las fórmulas de <strong>Devine (1974)</strong>, <strong>Robinson (1983)</strong>, <strong>Miller (1983)</strong> y <strong>Hamwi (1964)</strong> son la referencia en farmacocinética para calcular la dosis de antibióticos y el volumen corriente en ventilación mecánica (ARDSnet: 6 mL/kg de peso ideal, no real). En pacientes con obesidad, se aplica el <strong>peso corporal ajustado (AdjBW = IBW + 0.40 &times; [Peso Real - IBW])</strong>.</p>
`,
      "fr": `
      <h2>Formules du Poids Idéal Médical (IBW)</h2>
      <p>La formule de Devine (1974) est le standard mondial en réanimation pour le réglage des volumes des respirateurs artificiels et l'ajustement posologique des médicaments à marge thérapeutique étroite.</p>
`,
      "de": `
      <h2>Klinische Idealgewichtsformeln im Vergleich</h2>
      <p>Die Devine-Formel dient seit 1974 als intensivmedizinischer Standard für Beatmungsvolumina (6 ml/kg Idealgewicht) und das korrigierte Körpergewicht bei Adipositas.</p>
`,
      "ko": `
      <h2>임상 투약 및 중환자 관리를 위한 이상 체중(IBW)</h2>
      <p>Devine(1974), Robinson(1983), Miller(1983), Hamwi(1964) 공식 중 Devine 공식이 인공호흡기 설정(이상 체중 kg당 6mL) 및 비만 환자의 조정 체중(AdjBW) 산출에 표준으로 사용됩니다.</p>
`
    }
  }
};
