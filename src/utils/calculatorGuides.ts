import type { Locale, InputField } from './calculators';

export interface VariableGuideItem {
  id: string;
  name: string;
  description: string;
  metricUnit: string;
  imperialUnit: string;
}

export interface DomainInterpretationGuide {
  domain: string;
  sectionTitle: string;
  sectionSubtitle: string;
  interpretationTitle: string;
  interpretationText: string;
  limitationsTitle: string;
  limitationsText: string;
  medicalNoticeTitle: string;
  medicalNoticeText: string;
}

const UI_TITLES: Record<Locale, { varTitle: string; varSubtitle: string; metricLabel: string; imperialLabel: string }> = {
  en: {
    varTitle: 'Input Variables & Measurement Units',
    varSubtitle: 'Measurement units and simple guidelines for this calculator.',
    metricLabel: 'Metric',
    imperialLabel: 'Imperial'
  },
  es: {
    varTitle: 'Variables de Entrada y Unidades de Medida',
    varSubtitle: 'Parámetros de medición estandarizados y conversiones de unidades empleados en este cálculo.',
    metricLabel: 'Métrico',
    imperialLabel: 'Imperial'
  },
  fr: {
    varTitle: 'Variables d’Entrée et Unités de Mesure',
    varSubtitle: 'Paramètres de mesure standardisés et conversions d’unités utilisés par ce calculateur.',
    metricLabel: 'Métrique',
    imperialLabel: 'Impérial'
  },
  de: {
    varTitle: 'Eingabevariablen & Maßeinheiten',
    varSubtitle: 'Standardisierte Messparameter und Einheitenumrechnungen dieses Rechners.',
    metricLabel: 'Metrisch',
    imperialLabel: 'Imperial'
  },
  ko: {
    varTitle: '입력 변수 및 측정 단위 가이드',
    varSubtitle: '본 계산기에 적용되는 표준 측정 파라미터 및 단위 변환 기준입니다.',
    metricLabel: '미터법',
    imperialLabel: '야드파운드법'
  },
  hi: {
    varTitle: 'इनपुट चर एवं मापन इकाइयाँ',
    varSubtitle: 'इस कैलकुलेटर द्वारा उपयोग किए जाने वाले मानकीकृत मापन पैरामीटर और इकाई रूपांतरण।',
    metricLabel: 'मीट्रिक',
    imperialLabel: 'इंपीरियल'
  }
};

const VARIABLE_DEFINITIONS: Record<string, Record<Locale, { name: string; desc: string; metric: string; imperial: string }>> = {
  weight: {
    en: { name: 'Body Weight', desc: 'Total body weight measured on a scale in light clothing without shoes.', metric: 'Kilograms (kg)', imperial: 'Pounds (lbs)' },
    es: { name: 'Peso Corporal', desc: 'Masa total medida en báscula con ropa ligera y descalzo.', metric: 'Kilogramos (kg)', imperial: 'Libras (lbs)' },
    fr: { name: 'Poids Corporel', desc: 'Masse corporelle totale mesurée avec des vêtements légers et sans chaussures.', metric: 'Kilogrammes (kg)', imperial: 'Livres (lbs)' },
    de: { name: 'Körpergewicht', desc: 'Gesamte Körpermasse, gewogen in leichter Kleidung ohne Schuhe.', metric: 'Kilogramm (kg)', imperial: 'Pfund (lbs)' },
    ko: { name: '체중', desc: '가벼운 옷차림과 맨발 상태에서 측정한 체중계 총 질량입니다.', metric: '킬로그램 (kg)', imperial: '파운드 (lbs)' },
    hi: { name: 'शरीर का वजन', desc: 'हल्के कपड़ों में बिना जूते के मापा गया कुल शारीरिक वजन।', metric: 'किलोग्राम (kg)', imperial: 'पाउंड (lbs)' }
  },
  height: {
    en: { name: 'Stature / Height', desc: 'Standing height measured from the soles of your feet to the top of your head.', metric: 'Centimeters (cm)', imperial: 'Feet & Inches (ft/in)' },
    es: { name: 'Estatura / Altura', desc: 'Distancia vertical desde la planta de los pies hasta la coronilla en posición erguida.', metric: 'Centímetros (cm)', imperial: 'Pies y Pulgadas (ft/in)' },
    fr: { name: 'Taille / Stature', desc: 'Distance verticale de la plante des pieds au sommet du crâne, en position debout.', metric: 'Centimètres (cm)', imperial: 'Pieds et Pouces (ft/in)' },
    de: { name: 'Körpergröße', desc: 'Vertikaler Abstand von den Fußsohlen bis zum Scheitel bei aufrechter Haltung.', metric: 'Zentimeter (cm)', imperial: 'Fuß & Zoll (ft/in)' },
    ko: { name: '신장 (키)', desc: '곧은 자세로 발바닥부터 정수리까지 수직으로 측정한 체격입니다.', metric: '센티미터 (cm)', imperial: '피트 & 인치 (ft/in)' },
    hi: { name: 'ऊंचाई / कद', desc: 'सीधे खड़े होने पर पैरों के तलवों से लेकर सिर के शीर्ष तक की ऊर्ध्वाधर माप।', metric: 'सेंटीमीटर (cm)', imperial: 'फीट और इंच (ft/in)' }
  },
  age: {
    en: { name: 'Age', desc: 'Age in completed years. Used to adjust calorie needs and health metrics for your life stage.', metric: 'Years', imperial: 'Years' },
    es: { name: 'Edad Cronológica', desc: 'Años cumplidos, necesarios para coeficientes metabólicos ajustados por edad.', metric: 'Años (entero)', imperial: 'Años (entero)' },
    fr: { name: 'Âge Chronologique', desc: 'Années révolues, requises pour les coefficients métaboliques ajustés selon l’âge.', metric: 'Années (entier)', imperial: 'Années (entier)' },
    de: { name: 'Lebensalter', desc: 'Vollendete Lebensjahre, erforderlich für alterskorrigierte Stoffwechselkoeffizienten.', metric: 'Jahre (Ganzzahl)', imperial: 'Jahre (Ganzzahl)' },
    ko: { name: '만 나이', desc: '연령별 대사율 계수 산출 및 성장 기준선 평가에 사용되는 만 나이입니다.', metric: '세 (정수)', imperial: '세 (정수)' },
    hi: { name: 'आयु', desc: 'पूर्ण किए गए जीवन वर्ष, जो आयु-समायोजित चयापचय गुणांक के लिए आवश्यक हैं।', metric: 'वर्ष (पूर्णांक)', imperial: 'वर्ष (पूर्णांक)' }
  },
  gender: {
    en: { name: 'Biological Sex', desc: 'Used to set sex-specific calorie burn, fat baselines, and lean body mass ranges.', metric: 'Male / Female', imperial: 'Male / Female' },
    es: { name: 'Género Biológico', desc: 'Requerido porque el perfil biológico determina la proporción de grasa esencial y la tasa metabólica basal.', metric: 'Masculino / Femenino', imperial: 'Masculino / Femenino' },
    fr: { name: 'Profil Biologique', desc: 'Nécessaire car le profil biologique influence la masse grasse essentielle et le métabolisme de base.', metric: 'Homme / Femme', imperial: 'Homme / Femme' },
    de: { name: 'Biologisches Geschlecht', desc: 'Erforderlich, da das biologische Geschlecht den essenziellen Fettanteil und den Grundumsatz bestimmt.', metric: 'Männlich / Weiblich', imperial: 'Männlich / Weiblich' },
    ko: { name: '생물학적 성별', desc: '필수 체지방 비율 및 기초 대사량 계수가 성별에 따라 다르므로 계산에 적용됩니다.', metric: '남성 / 여성', imperial: '남성 / 여성' },
    hi: { name: 'जैविक लिंग', desc: 'आवश्यक क्योंकि जैविक लिंग आवश्यक वसा अनुपात और बेसल मेटाबोलिक दर को प्रभावित करता है।', metric: 'पुरुष / महिला', imperial: 'पुरुष / महिला' }
  },
  waist: {
    en: { name: 'Waist Circumference', desc: 'Waist circumference measured at the narrowest point above your hip bone.', metric: 'Centimeters (cm)', imperial: 'Inches (in)' },
    es: { name: 'Circunferencia de Cintura', desc: 'Medida en el punto medio entre el borde inferior de la última costilla palpable y la cresta ilíaca.', metric: 'Centímetros (cm)', imperial: 'Pulgadas (in)' },
    fr: { name: 'Tour de Taille', desc: 'Mesuré à mi-chemin entre le bord inférieur de la dernière côte palpable et la crête iliaque.', metric: 'Centimètres (cm)', imperial: 'Pouces (in)' },
    de: { name: 'Taillenumfang', desc: 'Gemessen in der Mitte zwischen dem unteren Rippenrand und der Oberkante des Beckenkamms.', metric: 'Zentimeter (cm)', imperial: 'Zoll (in)' },
    ko: { name: '허리둘레', desc: '가장 아래 갈비뼈 밑단과 골반 장골능 사이의 중간 지점을 수평으로 측정합니다.', metric: '센티미터 (cm)', imperial: '인치 (in)' },
    hi: { name: 'कमर की परिधि', desc: 'अंतिम पसली के निचले सिरे और कूल्हे की हड्डी के शीर्ष के मध्य बिंदु पर मापी गई परिधि।', metric: 'सेंटीमीटर (cm)', imperial: 'इंच (in)' }
  },
  hip: {
    en: { name: 'Hip Circumference', desc: 'Hip circumference measured around the widest point of your hips.', metric: 'Centimeters (cm)', imperial: 'Inches (in)' },
    es: { name: 'Circunferencia de Cadera', desc: 'Medida horizontalmente en el punto de máxima prominencia de los glúteos.', metric: 'Centímetros (cm)', imperial: 'Pulgadas (in)' },
    fr: { name: 'Tour de Hanches', desc: 'Mesuré horizontalement au niveau de la circonférence maximale des fessiers.', metric: 'Centimètres (cm)', imperial: 'Pouces (in)' },
    de: { name: 'Hüftumfang', desc: 'Horizontal an der breitesten Stelle des Gesäßes gemessen.', metric: 'Zentimeter (cm)', imperial: 'Zoll (in)' },
    ko: { name: '엉덩이둘레', desc: '둔부에서 가장 둘레가 넓은 돌출 부위를 수평으로 측정합니다.', metric: '센티미터 (cm)', imperial: '인치 (in)' },
    hi: { name: 'कूल्हे की परिधि', desc: 'नितंबों के सबसे चौड़े हिस्से पर क्षैतिज रूप से मापी गई माप।', metric: 'सेंटीमीटर (cm)', imperial: 'इंच (in)' }
  },
  neck: {
    en: { name: 'Neck Circumference', desc: 'Neck circumference measured just below the Adam’s apple.', metric: 'Centimeters (cm)', imperial: 'Inches (in)' },
    es: { name: 'Circunferencia de Cuello', desc: 'Medida justo debajo de la manzana de Adán, perpendicular al eje longitudinal del cuello.', metric: 'Centímetros (cm)', imperial: 'Pulgadas (in)' },
    fr: { name: 'Tour de Cou', desc: 'Mesuré juste sous la pomme d’Adam, perpendiculairement à l’axe du cou.', metric: 'Centimètres (cm)', imperial: 'Pouces (in)' },
    de: { name: 'Halsumfang', desc: 'Direkt unterhalb des Kehlkopfs rechtwinklig zur Längsachse des Halses gemessen.', metric: 'Zentimeter (cm)', imperial: 'Zoll (in)' },
    ko: { name: '목둘레', desc: '후두 융기(목젖) 바로 아래 부위를 목 축에 수직으로 측정합니다.', metric: '센티미터 (cm)', imperial: '인치 (in)' },
    hi: { name: 'गर्दन की परिधि', desc: 'कंठ (एडम्स एप्पल) के ठीक नीचे गर्दन के अक्ष के लंबवत मापी गई परिधि।', metric: 'सेंटीमीटर (cm)', imperial: 'इंच (in)' }
  },
  activity: {
    en: { name: 'Physical Activity Level (PAL)', desc: 'Daily physical movement and weekly workouts used to scale your calorie burn.', metric: 'Multiplier (1.2 to 1.725)', imperial: 'Multiplier (1.2 to 1.725)' },
    es: { name: 'Nivel de Actividad Física (PAL)', desc: 'Multiplicador que pondera el movimiento laboral y el ejercicio estructurado semanal.', metric: 'Multiplicador (1.2 a 1.725)', imperial: 'Multiplicador (1.2 a 1.725)' },
    fr: { name: 'Niveau d’Activité Physique (NAP)', desc: 'Facteur multiplicateur évaluant l’activité professionnelle et les séances de sport.', metric: 'Facteur (1,2 à 1,725)', imperial: 'Facteur (1,2 à 1,725)' },
    de: { name: 'Körperliche Aktivität (PAL)', desc: 'Multiplikator zur Erfassung der beruflichen und sportlichen Energieverbrennung.', metric: 'Faktor (1,2 bis 1,725)', imperial: 'Faktor (1,2 bis 1,725)' },
    ko: { name: '신체 활동 수준 (PAL 계수)', desc: '일상 직업 활동량 및 규칙적인 주간 운동 강도를 반영하는 대사 계수입니다.', metric: '계수 (1.2 ~ 1.725)', imperial: '계수 (1.2 ~ 1.725)' },
    hi: { name: 'शारीरिक गतिविधि स्तर (PAL)', desc: 'दैनिक कार्य और व्यायाम की ऊर्जा खपत का मूल्यांकन करने वाला गुणक।', metric: 'गुणक (1.2 से 1.725)', imperial: 'गुणक (1.2 से 1.725)' }
  },
  goal: {
    en: { name: 'Metabolic Goal', desc: 'Your weight goal: calorie deficit for fat loss, maintenance, or surplus for muscle.', metric: 'Caloric Delta (kcal/day)', imperial: 'Caloric Delta (kcal/day)' },
    es: { name: 'Objetivo Metabólico', desc: 'Establece el balance calórico deseado: déficit (-500 kcal), mantenimiento (0) o superávit (+500 kcal).', metric: 'Delta Calórico (kcal/día)', imperial: 'Delta Calórico (kcal/día)' },
    fr: { name: 'Objectif Métabolique', desc: 'Définit le bilan énergétique ciblé : déficit (-500 kcal), maintien (0) ou surplus (+500 kcal).', metric: 'Delta Énergétique (kcal/jour)', imperial: 'Delta Énergétique (kcal/jour)' },
    de: { name: 'Kalorisches Ziel', desc: 'Definiert die Energiebilanz: Kaloriendefizit (-500 kcal), Erhalt (0) oder Kalorienüberschuss (+500 kcal).', metric: 'Delta (kcal/Tag)', imperial: 'Delta (kcal/Tag)' },
    ko: { name: '체중 관리 목표', desc: '감량(-500 kcal 적자), 유지(균형), 증량(+500 kcal 잉여) 목표에 맞춘 일일 열량 조정치입니다.', metric: '열량 증감치 (kcal/일)', imperial: '열량 증감치 (kcal/일)' },
    hi: { name: 'चयापचय लक्ष्य', desc: 'कैलोरी संतुलन निर्धारित करता है: वजन घटाना (-500 किलोकैलोरी), स्थिर रखना (0), या वजन बढ़ाना (+500)।', metric: 'दैनिक परिवर्तन (kcal/दिन)', imperial: 'दैनिक परिवर्तन (kcal/दिन)' }
  },
  rhr: {
    en: { name: 'Resting Heart Rate (RHR)', desc: 'Resting pulse in beats per minute, measured right after waking in bed.', metric: 'Beats per minute (bpm)', imperial: 'Beats per minute (bpm)' },
    es: { name: 'Frecuencia Cardíaca en Reposo', desc: 'Pulsaciones por minuto en reposo total, preferentemente al despertar antes de levantarse.', metric: 'Latidos por minuto (lpm)', imperial: 'Latidos por minuto (lpm)' },
    fr: { name: 'Fréquence Cardiaque au Repos (FCR)', desc: 'Battements par minute au repos complet, idéalement mesurés au réveil avant le lever.', metric: 'Battements par minute (bpm)', imperial: 'Battements par minute (bpm)' },
    de: { name: 'Ruhepuls (RHR)', desc: 'Herzschläge pro Minute in völliger körperlicher Ruhe, optimal morgens direkt nach dem Erwachen.', metric: 'Schläge pro Minute (S/min)', imperial: 'Schläge pro Minute (S/min)' },
    ko: { name: '안정 시 심박수 (RHR)', desc: '신체적 휴식 상태에서 1분간 측정한 맥박 수로, 기상 직후 침대에서 측정하는 것이 가장 정확합니다.', metric: '분당 심박수 (bpm)', imperial: '분당 심박수 (bpm)' },
    hi: { name: 'विश्राम हृदय गति (RHR)', desc: 'पूर्ण विश्राम की स्थिति में प्रति मिनट हृदय की धड़कन, विशेष रूप से सुबह जागने पर मापी गई।', metric: 'धड़कन प्रति मिनट (bpm)', imperial: 'धड़कन प्रति मिनट (bpm)' }
  },
  preweight: {
    en: { name: 'Pre-Pregnancy Weight', desc: 'Maternal baseline body weight prior to conception, used to establish recommended gestational weight gain brackets.', metric: 'Kilograms (kg)', imperial: 'Pounds (lbs)' },
    es: { name: 'Peso Previo al Embarazo', desc: 'Peso materno antes de la gestación para definir el rango de ganancia ponderal recomendado según la ACOG.', metric: 'Kilogramos (kg)', imperial: 'Libras (lbs)' },
    fr: { name: 'Poids Pré-Grossesse', desc: 'Poids maternel avant la conception permettant de définir la prise de poids recommandée selon l’ACOG.', metric: 'Kilogrammes (kg)', imperial: 'Livres (lbs)' },
    de: { name: 'Vor-Schwangerschaftsgewicht', desc: 'Körpergewicht vor der Empfängnis zur Festlegung der empfohlenen Gewichtszunahme nach IOM/ACOG.', metric: 'Kilogramm (kg)', imperial: 'Pfund (lbs)' },
    ko: { name: '임신 전 체중', desc: '임신 전 산모의 기준 체중으로, 임신 기간 권장 체중 증가 범위를 분류하는 기준이 됩니다.', metric: '킬로그램 (kg)', imperial: '파운드 (lbs)' },
    hi: { name: 'गर्भावस्था पूर्व वजन', desc: 'गर्भाधान से पहले माता का मूल शारीरिक वजन, जो गर्भावस्था में अनुशंसित वजन वृद्धि सीमा तय करता है।', metric: 'किलोग्राम (kg)', imperial: 'पाउंड (lbs)' }
  }
};

const LIFT_VARIABLE_DEFINITIONS: Record<string, Record<Locale, { name: string; desc: string; metric: string; imperial: string }>> = {
  weight: {
    en: { name: 'Weight Lifted (Barbell Load)', desc: 'Total barbell, dumbbell, or machine weight lifted for all completed reps.', metric: 'Kilograms (kg)', imperial: 'Pounds (lbs)' },
    es: { name: 'Carga Levantada (Peso en Barra)', desc: 'La resistencia externa total desplazada en la barra o máquina durante las repeticiones completadas.', metric: 'Kilogramos (kg)', imperial: 'Libras (lbs)' },
    fr: { name: 'Charge Soulevée (Barre)', desc: 'La charge externe totale déplacée sur la barre ou la machine pour les répétitions réalisées.', metric: 'Kilogrammes (kg)', imperial: 'Livres (lbs)' },
    de: { name: 'Bewältigtes Hantelgewicht', desc: 'Die gesamte externe Last auf der Hantel oder Maschine für die absolvierten Wiederholungen.', metric: 'Kilogramm (kg)', imperial: 'Pfund (lbs)' },
    ko: { name: '리프팅 수행 중량 (바벨 부하)', desc: '완수한 반복 횟수 동안 바벨, 덤벨 또는 머신으로 들어올린 순수 외부 저항 중량입니다.', metric: '킬로그램 (kg)', imperial: '파운드 (lbs)' },
    hi: { name: 'उठाया गया भार (बारबेल लोड)', desc: 'पूरी की गई पुनरावृत्तियों के लिए बारबेल या मशीन पर उठाया गया कुल बाहरी वजन।', metric: 'किलोग्राम (kg)', imperial: 'पाउंड (lbs)' }
  },
  age: {
    en: { name: 'Repetitions Completed', desc: 'Number of clean repetitions completed with good form before fatigue.', metric: 'Rep count (integer)', imperial: 'Rep count (integer)' },
    es: { name: 'Repeticiones Realizadas', desc: 'Número de repeticiones consecutivas ejecutadas con técnica estricta hasta el fallo técnico momentáneo (rango ideal: 2 a 10 reps).', metric: 'Número de repeticiones', imperial: 'Número de repeticiones' },
    fr: { name: 'Répétitions Complétées', desc: 'Nombre de répétitions consécutives effectuées avec une technique rigoureuse jusqu’à l’échec technique (plage idéale : 2 à 10 reps).', metric: 'Nombre de répétitions', imperial: 'Nombre de répétitions' },
    de: { name: 'Absolvierte Wiederholungen', desc: 'Anzahl der aufeinanderfolgenden Wiederholungen mit sauberer technischer Ausführung bis zur lokalen Muskelermüdung (optimal: 2–10 Wdh).', metric: 'Wiederholungsanzahl', imperial: 'Wiederholungsanzahl' },
    ko: { name: '완수한 반복 횟수 (Reps)', desc: '정확한 자세를 유지하며 일시적 기술적 한계점까지 완수한 연속 반복 횟수입니다 (최적 권장 구간: 2~10회).', metric: '반복 횟수 (정수)', imperial: '반복 횟수 (정수)' },
    hi: { name: 'पूरी की गई पुनरावृत्तियां (Reps)', desc: 'सटीक तकनीक के साथ मांसपेशियों की थकान तक पूरी की गई लगातार पुनरावृत्तियों की संख्या (इष्टतम सीमा: 2-10 रेप्स)।', metric: 'रेप्स संख्या (पूर्णांक)', imperial: 'रेप्स संख्या (पूर्णांक)' }
  }
};

export function getInputVariablesGuide(inputs: InputField[] = [], lang: Locale, slug: string = '', toolTitle?: string) {
  const ui = UI_TITLES[lang] || UI_TITLES.en;
  const is1RM = slug === '1rm-calculator';
  const isBmiDomain = [
    'bmi-calculator', 
    '3d-bmi-calculator', 
    'bmi-calculator-for-indians', 
    'asian-bmi-calculator', 
    'bmi-chart'
  ].includes(slug);

  const items: VariableGuideItem[] = inputs.map(input => {
    if (slug === 'bmi-chart') {
      const chartVarDefs: Record<string, Record<Locale, { name: string; desc: string }>> = {
        weight: {
          en: { name: 'Measured Body Weight', desc: 'Locate this measurement column along the horizontal weight axis of the lookup table. Metric kilograms or imperial pounds.' },
          es: { name: 'Peso Corporal Medido', desc: 'Ubica esta columna de medición a lo largo del eje horizontal de peso de la tabla. Kilogramos o libras.' },
          fr: { name: 'Poids Corporel Mesuré', desc: 'Repérez cette colonne de mesure sur l\'axe horizontal de poids du tableau. Kilogrammes ou livres.' },
          de: { name: 'Gemessenes Körpergewicht', desc: 'Finden Sie diese Messspalte entlang der horizontalen Gewichtsachse der Referenztabelle. Kilogramm oder Pfund.' },
          ko: { name: '측정 체중 열', desc: '차트 가로축에서 본인의 측정 체중 열을 탐색합니다. 미터법(kg) 또는 야드파운드법(lbs).' },
          hi: { name: 'मापा गया शारीरिक वजन', desc: 'तालिका की क्षैतिज वजन धुरी पर इस माप कॉलम का पता लगाएं। मीट्रिक किलोग्राम या पाउंड।' }
        },
        height: {
          en: { name: 'Standing Stature (Height)', desc: 'Locate this measurement row along the vertical stature axis of the lookup matrix. Metric centimeters or imperial feet/inches.' },
          es: { name: 'Estatura de Pie (Altura)', desc: 'Ubica esta fila de medición a lo largo del eje vertical de estatura de la matriz. Centímetros o pies/pulgadas.' },
          fr: { name: 'Taille Debout (Stature)', desc: 'Repérez cette ligne de mesure le long de l\'axe vertical de taille de la matrice. Centimètres ou pieds/pouces.' },
          de: { name: 'Körpergröße im Stehen', desc: 'Finden Sie diese Messzeile entlang der vertikalen Größenachse der Referenzmatrix. Zentimeter oder Fuß/Zoll.' },
          ko: { name: '측정 신장 행', desc: '차트 세로축에서 본인의 측정 신장 행을 확인합니다. 미터법(cm) 또는 피트/인치.' },
          hi: { name: 'खड़े होने पर कद (ऊंचाई)', desc: 'मैट्रिक्स की लंबवत कद धुरी पर इस माप पंक्ति का पता लगाएं। मीट्रिक सेंटीमीटर या फीट/इंच।' }
        },
        age: {
          en: { name: 'Chronological Age Bracket', desc: 'Guides demographic context across age-specific charts. Standard adult cutoff grids apply 20+, whereas seniors 65+ often reference higher protective ranges.' },
          es: { name: 'Grupo de Edad Cronológica', desc: 'Aporta contexto demográfico en tablas por edad. Los cortes estándar aplican a partir de 20 años; mayores de 65 años suelen usar rangos protectores más altos.' },
          fr: { name: 'Tranche d\'Âge Chronologique', desc: 'Fournit le contexte démographique sur les grilles par âge. Les seuils adultes s\'appliquent dès 20 ans ; les seniors (65+) bénéficient de tranches légèrement supérieures.' },
          de: { name: 'Altersgruppe', desc: 'Dient der demografischen Einordnung in altersspezifischen Tabellen. Standardgrenzwerte gelten ab 20 Jahren; für Senioren (65+) gelten oft höhere Schutzbereiche.' },
          ko: { name: '연령대 기준선', desc: '연령별 비교 차트에서 인구통계학적 참고 기준을 제공합니다. 표준 성인 표는 만 20세 이상에 적용되며, 65세 이상 노년층은 완화된 기준을 참조합니다.' },
          hi: { name: 'आयु वर्ग संदर्भ', desc: 'आयु-विशिष्ट चार्ट में जनसांख्यिकीय संदर्भ प्रदान करता है। मानक वयस्क कटऑफ 20+ वर्ष पर लागू होते हैं, जबकि बुजुर्ग (65+) थोड़े अधिक सुरक्षात्मक रेंज का उपयोग करते हैं।' }
        },
        gender: {
          en: { name: 'Biological Sex Reference', desc: 'Provides biological context for body composition and adipose distribution. Standard WHO height-weight lookup grids apply uniformly across adult sexes.' },
          es: { name: 'Referencia de Sexo Biológico', desc: 'Aporta contexto biológico sobre composición y distribución adiposa. Las cuadrículas de la OMS aplican de manera uniforme para ambos sexos adultos.' },
          fr: { name: 'Sexe Biologique de Référence', desc: 'Fournit le contexte biologique de répartition des graisses. Les grilles de l\'OMS s\'appliquent de manière identique pour les deux sexes adultes.' },
          de: { name: 'Biologisches Geschlecht', desc: 'Liefert biologischen Kontext zur Fettverteilung. Die Standard-Referenzraster der WHO gelten für erwachsene Männer und Frauen gleichermaßen.' },
          ko: { name: '생물학적 성별 구분', desc: '체지방 분포 특성에 대한 생물학적 맥락을 제공합니다. WHO 표준 성인 신장-체중 조회 격자는 남녀 공통으로 적용됩니다.' },
          hi: { name: 'जैविक लिंग संदर्भ', desc: 'शारीरिक संरचना और वसा वितरण के लिए जैविक संदर्भ प्रदान करता है। डब्ल्यूएचओ मानक वयस्क लुकअप ग्रिड सभी वयस्कों पर समान रूप से लागू होते हैं।' }
        }
      };

      const def = chartVarDefs[input.id]?.[lang] || chartVarDefs[input.id]?.en;
      if (def) {
        const stdDef = VARIABLE_DEFINITIONS[input.id]?.[lang] || VARIABLE_DEFINITIONS[input.id]?.en || { metric: '', imperial: '' };
        return {
          id: input.id,
          name: def.name,
          description: def.desc,
          metricUnit: stdDef.metric,
          imperialUnit: stdDef.imperial
        };
      }
    }

    // Tailor age and gender explanations accurately for BMI calculators
    if (isBmiDomain && input.id === 'age') {
      const ageBmiDesc: Record<Locale, string> = {
        en: 'Age is collected for educational context and interpretation. Age is not part of the BMI equation.',
        es: 'La edad se recopila para contexto educativo e interpretación. No forma parte de la ecuación del IMC.',
        fr: 'L’âge est recueilli à des fins de contexte éducatif et d’interprétation. Il ne fait pas partie de l’équation de l’IMC.',
        de: 'Das Alter dient dem pädagogischen Kontext und der Referenzinterpretation. Das Alter ist kein Bestandteil der BMI-Gleichung.',
        ko: '연령은 교육적 맥락 및 기준선 해석을 위해 수집됩니다. 연령은 BMI 계산 공식 자체에는 영향을 주지 않습니다.',
        hi: 'आयु शैक्षिक संदर्भ और व्याख्या के लिए एकत्र की जाती है। आयु बीएमआई समीकरण का हिस्सा नहीं है।'
      };
      const def = VARIABLE_DEFINITIONS.age[lang] || VARIABLE_DEFINITIONS.age.en;
      return {
        id: input.id,
        name: def.name,
        description: ageBmiDesc[lang] || ageBmiDesc.en,
        metricUnit: def.metric,
        imperialUnit: def.imperial
      };
    }

    if (isBmiDomain && input.id === 'gender') {
      const genderBmiDesc: Record<Locale, string> = {
        en: 'Gender may be used for educational interpretation and related health references. It does not affect the BMI calculation itself.',
        es: 'El género se puede utilizar para interpretación educativa y referencias de salud. No afecta el cálculo del IMC en sí.',
        fr: 'Le genre peut être utilisé pour l’interprétation éducative et les références de santé. Il n’affecte pas le calcul de l’IMC lui-même.',
        de: 'Das Geschlecht kann für die Interpretation und gesundheitliche Referenzen herangezogen werden. Es hat keinen Einfluss auf die eigentliche BMI-Berechnung.',
        ko: '성별은 교육적 해석 및 관련 건강 기준을 위해 참조될 수 있으며, BMI 계산 공식 자체에는 영향을 주지 않습니다.',
        hi: 'लिंग का उपयोग शैक्षिक व्याख्या और संबंधित स्वास्थ्य संदर्भों के लिए किया जा सकता है। यह स्वयं बीएमआई गणना को प्रभावित नहीं करता है।'
      };
      const def = VARIABLE_DEFINITIONS.gender[lang] || VARIABLE_DEFINITIONS.gender.en;
      return {
        id: input.id,
        name: def.name,
        description: genderBmiDesc[lang] || genderBmiDesc.en,
        metricUnit: def.metric,
        imperialUnit: def.imperial
      };
    }

    if (slug === 'protein-intake-calculator' && input.id === 'goal') {
      const proteinGoalDefs: Record<Locale, { name: string; desc: string; metric: string; imperial: string }> = {
        en: {
          name: 'Dietary & Fitness Goal',
          desc: 'Your body composition goal: Maintenance (1.6 g/kg), Weight Loss (2.0 g/kg to protect muscle during a deficit), or Weight Gain (2.2 g/kg for hypertrophy).',
          metric: 'Target Factor (g/kg/day)',
          imperial: 'Target Factor (g/lb/day)'
        },
        es: {
          name: 'Objetivo Físico y Dietético',
          desc: 'Meta de composición corporal: Mantenimiento (1.6 g/kg), Pérdida de Peso (2.0 g/kg para preservar masa muscular) o Ganancia de Peso (2.2 g/kg para hipertrofia).',
          metric: 'Factor Objetivo (g/kg/día)',
          imperial: 'Factor Objetivo (g/lb/día)'
        },
        fr: {
          name: 'Objectif Physique et Diététique',
          desc: 'Objectif de composition corporelle : Maintien (1,6 g/kg), Perte de Poids (2,0 g/kg pour préserver le muscle) ou Prise de Masse (2,2 g/kg pour l’hypertrophie).',
          metric: 'Facteur Cible (g/kg/jour)',
          imperial: 'Facteur Cible (g/lb/jour)'
        },
        de: {
          name: 'Trainings- & Ernährungsziel',
          desc: 'Individuelles Ziel: Gewichtserhalt (1,6 g/kg), Fettabbau (2,0 g/kg zum Muskelschutz) oder Muskelaufbau (2,2 g/kg für Hypertrophie).',
          metric: 'Zielwert (g/kg/Tag)',
          imperial: 'Zielwert (g/lb/Tag)'
        },
        ko: {
          name: '운동 및 식단 관리 목표',
          desc: '체성분 목표: 체중 유지(1.6 g/kg), 감량(다이어트 중 근손실 방지 2.0 g/kg), 근육 증량(근비대 극대화 2.2 g/kg).',
          metric: '목표 계수 (g/kg/일)',
          imperial: '목표 계수 (g/lb/일)'
        },
        hi: {
          name: 'फिटनेस एवं आहार लक्ष्य',
          desc: 'शारीरिक लक्ष्य: वजन बनाए रखना (1.6 ग्राम/किग्रा), वजन घटाना (मांसपेशियों की सुरक्षा हेतु 2.0 ग्राम/किग्रा), या वजन बढ़ाना (मांसपेशी निर्माण हेतु 2.2 ग्राम/किग्रा)।',
          metric: 'लक्षित गुणक (ग्राम/किग्रा/दिन)',
          imperial: 'लक्षित गुणक (ग्राम/पाउंड/दिन)'
        }
      };
      const def = proteinGoalDefs[lang] || proteinGoalDefs.en;
      return {
        id: input.id,
        name: def.name,
        description: def.desc,
        metricUnit: def.metric,
        imperialUnit: def.imperial
      };
    }

    const sourceDefs = is1RM && LIFT_VARIABLE_DEFINITIONS[input.id] 
      ? LIFT_VARIABLE_DEFINITIONS 
      : VARIABLE_DEFINITIONS;
      
    const def = sourceDefs[input.id]?.[lang] || sourceDefs[input.id]?.en;
    if (def) {
      return {
        id: input.id,
        name: def.name,
        description: def.desc,
        metricUnit: def.metric,
        imperialUnit: def.imperial
      };
    }
    const labelText = typeof input.label === 'object' ? (input.label[lang] || input.label.en || input.id) : String(input.label);
    return {
      id: input.id,
      name: labelText,
      description: labelText,
      metricUnit: 'Standard units',
      imperialUnit: 'Standard units'
    };
  });

  const dynamicSubtitle = toolTitle ? ({
    en: `Measurement units and simple input rules for ${toolTitle}.`,
    es: `Parámetros de medición estandarizados y conversiones de unidades empleados en ${toolTitle}.`,
    fr: `Paramètres de mesure standardisés et conversions d’unités utilisés pour ${toolTitle}.`,
    de: `Standardisierte Messparameter und Einheitenumrechnungen für ${toolTitle}.`,
    ko: `${toolTitle}에 적용되는 표준 측정 파라미터 및 단위 변환 기준입니다.`,
    hi: `${toolTitle} द्वारा उपयोग किए जाने वाले मानकीकृत मापन पैरामीटर और इकाई रूपांतरण।`
  }[lang] || ui.varSubtitle) : ui.varSubtitle;

  return {
    title: ui.varTitle,
    subtitle: dynamicSubtitle,
    metricLabel: ui.metricLabel,
    imperialLabel: ui.imperialLabel,
    items
  };
}

export function getToolInterpretationAndLimitations(slug: string, lang: Locale): DomainInterpretationGuide {
  const isIndianRegional = ['bmi-calculator-for-indians', 'bmi-calculator-india'].includes(slug);
  const isRegional = slug === 'asian-bmi-calculator';
  const isHydration = slug === 'water-intake-calculator';
  const isCalorieDeficit = slug === 'calorie-calculator';
  const isTdee = slug === 'tdee-calculator';
  const isThreeDBmi = slug === '3d-bmi-calculator';
  const isBmiChart = slug === 'bmi-chart';
  const isBmr = slug === 'bmr-calculator';
  const isMetabolic = slug === 'maintenance-calorie-calculator';
  const isMacro = slug === 'macro-calculator';
  const isIdealWeight = slug === 'ideal-weight-calculator';
  const isLbm = slug === 'lean-body-mass-calculator';
  const isHealthyWeight = slug === 'healthy-weight-by-height';
  const isBodyComp = slug === 'body-fat-calculator';
  const isWHR = slug === 'waist-to-hip-ratio-calculator';
  const isBsa = slug === 'body-surface-area-calculator';
  const isKarvonen = slug === 'karvonen-heart-rate-calculator';
  const isHrZones = slug === 'heart-rate-zone-calculator';
  const isStrength = slug === '1rm-calculator';
  const isDiabetes = slug === 'diabetes-risk-calculator';
  const isPregnancy = slug === 'pregnancy-weight-gain-calculator';
  const isSpecialty = ['protein-intake-calculator'].includes(slug);

  let domain = 'bmi';
  if (isBmiChart) domain = 'bmiChart';
  else if (isThreeDBmi) domain = 'threeDBmi';
  else if (isBmr) domain = 'bmr';
  else if (isIndianRegional) domain = 'indianRegional';
  else if (isRegional) domain = 'regional';
  else if (isHydration) domain = 'hydration';
  else if (isMacro) domain = 'macro';
  else if (isCalorieDeficit) domain = 'calorieDeficit';
  else if (isTdee) domain = 'tdee';
  else if (isIdealWeight) domain = 'idealWeight';
  else if (isLbm) domain = 'lbm';
  else if (isHealthyWeight) domain = 'healthyWeight';
  else if (isMetabolic) domain = 'metabolic';
  else if (isBsa) domain = 'bsa';
  else if (isWHR) domain = 'whr';
  else if (isBodyComp) domain = 'bodycomp';
  else if (isKarvonen) domain = 'cardio';
  else if (isHrZones) domain = 'hrzones';
  else if (isStrength) domain = 'strength';
  else if (isDiabetes) domain = 'diabetes';
  else if (isPregnancy) domain = 'pregnancy';
  else if (isSpecialty) domain = 'specialty';

  const GUIDES: Record<string, Record<Locale, DomainInterpretationGuide>> = {
    whr: {
      en: {
        domain: 'whr',
        sectionTitle: 'Waist-to-Hip Ratio & Fat Distribution Guide',
        sectionSubtitle: 'Understanding body shape, visceral adiposity, and cardiovascular health risks.',
        interpretationTitle: 'Apple vs. Pear Body Shape & Fat Distribution',
        interpretationText: 'Waist-to-Hip Ratio (WHR) shows where your body stores fat. Lower scores mean a "pear" body shape. Here, fat stays around the hips and thighs. This fat carries lower health risks. Higher scores mean an "apple" body shape. This means fat gathers deep in the belly around your organs. Under WHO guidelines, a ratio above 0.85 for women or 0.90 for men signals higher risks for heart disease and blood sugar issues.',
        limitationsTitle: 'Measurement Technique, Skeletal Structure & Pregnancy',
        limitationsText: 'WHR compares two body sizes. It does not measure total body fat directly. People with wider hip bones naturally get lower scores. Narrow hips can create higher scores even with low body fat. WHR is not meant for pregnancy. For the best result, measure your waist at your natural narrow point. Measure your hips around the widest part of your glutes.',
        medicalNoticeTitle: 'Cardiometabolic Screening Notice',
        medicalNoticeText: 'WHR is a primary screening index for metabolic risk, not a diagnostic medical test. Combine WHR insights with blood pressure checks, fasting blood glucose tests, and lipid panels under medical supervision.'
      },
      es: {
        domain: 'whr',
        sectionTitle: 'Índice Cintura-Cadera y Distribución de Grasa Corporal',
        sectionSubtitle: 'Comprenda la forma corporal (manzana vs. pera), la grasa visceral y el riesgo cardiovascular.',
        interpretationTitle: 'Morfología en Manzana vs. Pera y Adiposidad Visceral',
        interpretationText: 'El Índice Cintura-Cadera (ICC) evalúa la localización del tejido adiposo en lugar del peso total. Los valores bajos reflejan un patrón ginoide o en forma de pera, con almacenamiento subcutáneo en caderas y muslos (grasa femoroglútea), el cual resulta metabólicamente protector. Valores elevados indican un patrón androide o en forma de manzana, característico de la obesidad central con acumulación de grasa visceral alrededor de órganos vitales. Según la OMS, un ICC superior a 0.85 en mujeres o a 0.90 en hombres se asocia a un riesgo significativamente mayor de resistencia a la insulina y patología cardiovascular.',
        limitationsTitle: 'Estructura Ósea, Técnica de Medición y Embarazo',
        limitationsText: 'El ICC es una proporción relativa, no una medición de grasa total. Personas con pelvis ancha pueden presentar índices bajos a pesar de un perímetro abdominal elevado, mientras que personas con caderas estrechas pueden registrar valores altos con poca grasa. No es aplicable durante el embarazo. Mida la cintura en el punto medio entre la última costilla y la cresta ilíaca al final de una espiración normal.',
        medicalNoticeTitle: 'Aviso de Cribado Cardiometabólico',
        medicalNoticeText: 'El ICC es un indicador epidemiológico de riesgo cardiovascular, no un diagnóstico definitivo. Complemente este cálculo con análisis de lípidos, glucemia en ayunas y presión arterial.'
      },
      fr: {
        domain: 'whr',
        sectionTitle: 'Rapport Taille-Hanches et Distribution des Graisses',
        sectionSubtitle: 'Comprendre la morphologie (pomme vs poire), la graisse viscérale et les risques cardiovasculaires.',
        interpretationTitle: 'Morphologie en Pomme vs Poire et Graisse Viscérale',
        interpretationText: 'Le Rapport Taille-Hanches (RTH) évalue la répartition régionale de la masse grasse plutôt que le poids brut. Un RTH bas caractérise une silhouette gynoïde ou en poire, où la graisse est stockée sous la peau au niveau des hanches et des cuisses (graisse fémoro-fessière), protectrice sur le plan métabolique. Un RTH élevé traduit une silhouette androïde ou en pomme, révélant une obésité abdominale centrale avec excès de graisse viscérale autour des organes. Selon l\'OMS, un ratio supérieur à 0,85 chez la femme ou à 0,90 chez l\'homme indique un risque cardiométabolique et diabétique accru.',
        limitationsTitle: 'Morphologie Squelettique, Mesures et Grossesse',
        limitationsText: 'Le RTH évalue un rapport géométrique et non le pourcentage de graisse absolu. Un bassin large réduit mécaniquement le ratio, tandis qu\'un bassin étroit peut le surévaluer. Le RTH est inapplicable durant la grossesse. Pour une mesure fiable, placez le ruban à mi-distance entre la dernière côte palpable et la crête iliaque en fin d\'expiration normale.',
        medicalNoticeTitle: 'Information Médicale Cardiométabolique',
        medicalNoticeText: 'Le RTH est un indice de dépistage préventif. Consultez votre médecin pour compléter ce bilan par une mesure de la tension artérielle, de la glycémie à jeun et du profil lipidique.'
      },
      de: {
        domain: 'whr',
        sectionTitle: 'Taille-Hüft-Verhältnis & Fettverteilungsmuster',
        sectionSubtitle: 'Körpertypen (Apfel- vs. Birnenform), viszerales Bauchfett und kardiovaskuläre Risiken verstehen.',
        interpretationTitle: 'Apfel- vs. Birnenform & Viszerale Adipositas',
        interpretationText: 'Das Taille-Hüft-Verhältnis (THV/WHR) erfasst die Verteilung des Fettgewebes anstelle des reinen Gesamtgewichts. Ein niedriges THV kennzeichnet den gynoiden Körpertyp (Birnenform), bei dem Fett vorwiegend subkutan an Hüften und Oberschenkeln gespeichert wird – was metabolisch neutral bis schützend wirkt. Ein hohes THV signalisiert den androiden Körpertyp (Apfelform) mit viszeralem Fettgewebe um die Bauchorgane. Nach WHO-Kriterien bedeutet ein THV von über 0,85 bei Frauen oder über 0,90 bei Männern ein deutlich erhöhtes Risiko für Insulinresistenz, Bluthochdruck und Herz-Kreislauf-Erkrankungen.',
        limitationsTitle: 'Knochenbau, Messtechnik und Schwangerschaft',
        limitationsText: 'Das THV spiegelt ein geometrisches Verhältnis wider, keinen absoluten Körperfettanteil. Ein breiter Beckenknochen führt rechnerisch zu niedrigeren Werten, während schmale Hüften den Wert erhöhen können. In der Schwangerschaft ist das THV nicht aussagekräftig. Messen Sie die Taille am Mittelpunkt zwischen unterstem Rippenbogen und Beckenkamm am Ende einer normalen Ausatmung.',
        medicalNoticeTitle: 'Kardiometabolistischer Screening-Hinweis',
        medicalNoticeText: 'Das THV dient der epidemiologischen Früherkennung von Bauchfett-Risiken. Lassen Sie Ihr Gesamtrisiko durch Blutdruck-, Nüchternblutzucker- und Lipidkontrollen beim Arzt abklären.'
      },
      ko: {
        domain: 'whr',
        sectionTitle: '허리-엉덩이 비율(WHR) 및 체지방 분포 가이드',
        sectionSubtitle: '사과형 vs 배형 체형, 복부 내장지방 축적 및 심혈관 대사 질환 위험을 안내합니다.',
        interpretationTitle: '사과형 vs 배형 체형과 복부 내장지방의 임상적 의미',
        interpretationText: '허리-엉덩이 비율(WHR)은 단순 체중이 아닌 체지방의 신체 부위별 분포를 정밀하게 평가합니다. 낮은 WHR 수치는 둔부와 대퇴부 피하에 지방이 저장되는 배형(gynoid, 여성형) 체형을 나타내며 대사적으로 비교적 안전합니다. 반면 높은 WHR 수치는 복부 장기 주변에 내장지방이 과다 축적되는 사과형(android, 남성형) 중심성 비만을 나타냅니다. 세계보건기구(WHO) 기준에 따르면 여성 0.85 초과, 남성 0.90 초과 시 인슐린 저항성, 제2형 당뇨병, 고혈압 및 심혈관 질환 발병 위험이 현저히 증가합니다.',
        limitationsTitle: '골격 구조 편차, 계측 오차 및 임신 중 제한',
        limitationsText: 'WHR은 비율 지표이므로 절대적인 총 체지방률을 직접 측정하지는 못합니다. 골반 골격이 선천적으로 넓은 사람은 상대적으로 수치가 낮게 나오고, 골반이 좁은 체형은 수치가 높게 나타날 수 있습니다. 임신 중에는 자궁 팽창으로 적용할 수 없습니다. 정확한 측정을 위해 마지막 갈비뼈 밑단과 골반 장골능 능선 중간 지점에서 정상 호기(숨을 내쉰 상태) 시 수평으로 허리둘레를 측정하세요.',
        medicalNoticeTitle: '심혈관 대사 건강 안내',
        medicalNoticeText: 'WHR은 복부 비만에 따른 대사 위험을 선별하는 지표입니다. 정확한 건강 상태 진단을 위해 혈압, 공복 혈당, 중성지방 및 콜레스테롤 검사를 정기적으로 병행하시기 바랍니다.'
      },
      hi: {
        domain: 'whr',
        sectionTitle: 'कमर-से-कूल्हा अनुपात (WHR) एवं वसा वितरण गाइड',
        sectionSubtitle: 'सेब बनाम नाशपाती शारीरिक आकार, आंतरिक पेट की चर्बी और हृदय जोखिम को समझें।',
        interpretationTitle: 'सेब बनाम नाशपाती शरीर का आकार एवं विसरल फैट',
        interpretationText: 'कमर-से-कूल्हा अनुपात (WHR) कुल वजन के बजाय यह मापता है कि शरीर में वसा कहां जमा हो रही है। कम WHR मान नाशपाती के आकार (गायनोइड पैटर्न) को दर्शाता है, जहां वसा मुख्य रूप से कूल्हों और जांघों पर त्वचा के नीचे जमा होती है, जो चयापचय दृष्टि से सुरक्षित मानी जाती है। उच्च WHR मान सेब के आकार (एंड्रॉइड पैटर्न) को दर्शाता है, जो पेट के आंतरिक अंगों के आसपास हानिकारक आंतरिक वसा (विसरल फैट) के संचय का संकेत है। विश्व स्वास्थ्य संगठन (WHO) के अनुसार, महिलाओं के लिए 0.85 से अधिक और पुरुषों के लिए 0.90 से अधिक WHR इंसुलिन प्रतिरोध, उच्च रक्तचाप और हृदय रोगों के जोखिम को काफी बढ़ा देता है।',
        limitationsTitle: 'शारीरिक संरचना, मापन तकनीक एवं गर्भावस्था की सीमाएं',
        limitationsText: 'WHR एक अनुपात है, यह कुल वसा प्रतिशत नहीं मापता। चौड़े कूल्हे की हड्डियों वाले व्यक्तियों में यह अनुपात स्वाभाविक रूप से कम आ सकता है, जबकि संकरे कूल्हों वाले व्यक्तियों में वसा कम होने पर भी अनुपात अधिक दिख सकता है। गर्भावस्था के दौरान यह लागू नहीं होता। सटीक माप के लिए अंतिम पसली और कूल्हे की हड्डी के मध्य बिंदु पर सामान्य सांस छोड़ने के बाद कमर मापें।',
        medicalNoticeTitle: 'हृदय-चयापचय स्वास्थ्य सूचना',
        medicalNoticeText: 'WHR पेट की चर्बी के जोखिम की प्रारंभिक जांच के लिए है, किसी डॉक्टर के स्वतंत्र निदान का विकल्प नहीं। इसके साथ रक्तचाप, फास्टिंग ब्लड शुगर और लिपिड प्रोफाइल की नियमित जांच कराएं।'
      }
    },
    bsa: {
      en: {
        domain: 'bsa',
        sectionTitle: 'Body Surface Area & Health Guide',
        sectionSubtitle: 'How skin surface area relates to body size, heart work, and daily energy needs.',
        interpretationTitle: 'Mosteller Formula & Body Size Benchmarks',
        interpretationText: 'Body Surface Area (BSA) measures the outside surface of your body in square meters (m²). Typical averages are about 1.90 m² for men and 1.60 m² for women. In medicine, BSA relates to blood flow, heart output, and heat loss. It often gives a clearer benchmark than scale weight alone.',
        limitationsTitle: 'Body Shape Differences & Safe Limits',
        limitationsText: 'BSA formulas use average body shapes. Results differ with high body fat, fluid retention, or limb loss. Doctors use BSA to help calculate medicine amounts in clinics. This online calculator is for learning only. Never use it to adjust medicine doses on your own.',
        medicalNoticeTitle: 'Clinical Medication & Dosing Safety Notice',
        medicalNoticeText: 'This tool provides learning estimates only. Never adjust medication doses or medical treatments without direct guidance from your doctor.'
      },
      es: {
        domain: 'bsa',
        sectionTitle: 'Superficie Corporal y Fisiología Clínica',
        sectionSubtitle: 'Cómo la superficie corporal (BSA) estandariza el metabolismo, el índice cardíaco y la dosificación.',
        interpretationTitle: 'Fórmula de Mosteller y Normalización Fisiológica',
        interpretationText: 'La Superficie Corporal (BSA) cuantifica el área externa total del organismo en metros cuadrados (m²). La media de referencia ronda 1.90 m² en hombres y 1.60 m² en mujeres (con 1.73 m² como estándar en depuración renal). En fisiología clínica, la BSA se correlaciona con mayor precisión que el peso con el volumen sanguíneo circulante y el gasto cardíaco.',
        limitationsTitle: 'Contexto Clínico y Limitaciones Farmacológicas',
        limitationsText: 'Las ecuaciones de BSA son aproximaciones geométricas. Pueden existir discrepancias en casos de obesidad mórbida o retención hídrica masiva (anasarca, ascitis). Aunque se utiliza para dosificar fármacos oncológicos, esta herramienta no debe emplearse con fines terapéuticos independientes.',
        medicalNoticeTitle: 'Aviso de Seguridad y Dosificación Clínica',
        medicalNoticeText: 'Esta herramienta ofrece estimaciones puramente educativas. Nunca modifique dosis de medicamentos, quimioterapia ni tratamientos clínicos sin la supervisión directa de su médico especialista.'
      },
      fr: {
        domain: 'bsa',
        sectionTitle: 'Surface Corporelle et Guide de Physiologie Clinique',
        sectionSubtitle: 'Comprendre comment la surface corporelle (BSA) standardise le métabolisme, l\'index cardiaque et l\'élimination.',
        interpretationTitle: 'Formule de Mosteller et Normalisation Physiologique',
        interpretationText: 'La Surface Corporelle (BSA) mesure l\'aire externe totale du corps humain en mètres carrés (m²). La moyenne standard est d\'environ 1,90 m² chez l\'homme adulte et 1,60 m² chez la femme adulte (avec 1,73 m² comme norme universelle de référence en clairance rénale). En physiologie clinique, la surface corporelle est bien plus corrélée au volume sanguin, au débit cardiaque (Index Cardiaque = Débit ÷ BSA) et au métabolisme de base que le poids corporel brut.',
        limitationsTitle: 'Contexte Clinique et Limites Pharmacologiques',
        limitationsText: 'Les formules mathématiques de BSA reposent sur une géométrie anatomique théorique. Des écarts peuvent survenir chez les sujets atteints d\'obésité massive, d\'œdèmes majeurs (ascite, anasarque) ou d\'amputations. Bien que la BSA serve en oncologie et néphrologie pour calibrer certains traitements à marge étroite, cet outil ne doit en aucun cas servir à l\'autothérapie.',
        medicalNoticeTitle: 'Avertissement Médical et Posologie',
        medicalNoticeText: 'Ce calculateur propose une estimation éducative. Ne modifiez jamais une posologie médicamenteuse ou un protocole de chimiothérapie sans la supervision directe de votre équipe médicale oncologique.'
      },
      de: {
        domain: 'bsa',
        sectionTitle: 'Körperoberfläche & Klinische Physiologie',
        sectionSubtitle: 'Wie die Körperoberfläche (KOF/BSA) Stoffwechselrate, Herzindex und pharmakologische Skalierung standardisiert.',
        interpretationTitle: 'Mosteller-Formel & Physiologische Normalisierung',
        interpretationText: 'Die Körperoberfläche (KOF oder BSA) erfasst die gesamte äußere Körperhülle in Quadratmetern (m²). Der weltweite Referenzmittelwert liegt bei ca. 1,90 m² für Männer und 1,60 m² für Frauen (wobei 1,73 m² als universeller Standardwert in der Nephrologie gilt). In der klinischen Physiologie korreliert die KOF enger mit Blutvolumen, Herzzeitvolumen (Herzindex = HZV ÷ KOF) und Grundumsatz als das reine Körpergewicht, da Wärmeverlust und Organleistung an die Oberfläche gekoppelt sind.',
        limitationsTitle: 'Klinischer Kontext & Pharmakologische Grenzen',
        limitationsText: 'Mathematische KOF-Formeln basieren auf standardisierten Körperproportionen. Bei extremer Adipositas, ausgeprägten Ödemen (Aszites, Anasarka) oder Amputationen können Abweichungen auftreten. Obwohl Onkologen und Nierenfachärzte die KOF zur Dosierung engmaschiger Medikamente heranziehen, darf dieser Rechner niemals zur eigenmächtigen Dosierungsanpassung genutzt werden.',
        medicalNoticeTitle: 'Hinweis zu Medikamentendosierung & Klinischer Sicherheit',
        medicalNoticeText: 'Dieses Werkzeug dient ausschließlich der physiologischen Orientierung. Verändern Sie keinesfalls eigenständig Medikamentendosierungen, Chemotherapien oder klinische Behandlungen ohne direkte Anweisung Ihres Onkologen oder Facharztes.'
      },
      ko: {
        domain: 'bsa',
        sectionTitle: '체표면적(BSA) 및 임상 생리학 가이드',
        sectionSubtitle: '체표면적이 대사율, 심박출 지수(Cardiac Index) 및 약동학적 표준화에 어떻게 활용되는지 안내합니다.',
        interpretationTitle: 'Mosteller 공식과 생리학적 표준화 원리',
        interpretationText: '체표면적(Body Surface Area, BSA)은 인체 외피의 총면적을 제곱미터(m²) 단위로 계측한 지표입니다. 성인 남성의 평균 체표면적은 약 1.90 m², 성인 여성은 약 1.60 m²이며, 신장내과 사구체여과율(eGFR) 표준화에는 1.73 m²가 범용 기준선으로 사용됩니다. 임상 생리학에서 체표면적은 단순 체중보다 순환 혈액량, 심박출 지수(심박출량 ÷ BSA), 기초대사량과 훨씬 더 밀접한 상관관계를 가집니다.',
        limitationsTitle: '임상적 적용 맥락 및 약리학적 한계점',
        limitationsText: '수학적 BSA 공식은 일반적인 신체 해부학적 비례를 전제로 합니다. 고도 비만 환자(지방 조직 증가율이 표면적 확장률을 초과함), 중증 체액 저류(복수, 전신 부종) 또는 사지 절단 환자의 경우 공식 추정치와 실제 면적 간에 편차가 발생할 수 있습니다. 항암 화학요법 등의 투약 용량 결정에 사용되나, 온라인 도구를 자가 투약 기준으로 삼아서는 절대 안 됩니다.',
        medicalNoticeTitle: '임상 투약 안전 주의 안내',
        medicalNoticeText: '본 계산기는 생리학적 교육 참고 목적으로만 제공됩니다. 종양내과 전문의나 담당 의료진의 정밀한 처방 없이 항암제 또는 전문 의약품의 용량을 임의로 산정하거나 조정하지 마십시오.'
      },
      hi: {
        domain: 'bsa',
        sectionTitle: 'शारीरिक सतह क्षेत्र (BSA) एवं नैदानिक शरीर क्रिया विज्ञान',
        sectionSubtitle: 'समझें कि BSA चयापचय दर, कार्डियक इंडेक्स और नैदानिक मानकों को कैसे मानकीकृत करता है।',
        interpretationTitle: 'मोस्टेलर फॉर्मूला एवं शारीरिक मानकीकरण',
        interpretationText: 'शारीरिक सतह क्षेत्र (BSA) वर्ग मीटर (m²) में मानव शरीर की कुल बाहरी सतह को मापता है। वैश्विक मानक औसत वयस्क पुरुषों के लिए लगभग 1.90 m² और महिलाओं के लिए 1.60 m² है (गुर्दे की जांच में 1.73 m² को सार्वभौमिक संदर्भ माना जाता है)। नैदानिक शरीर क्रिया विज्ञान में, BSA केवल वजन की तुलना में रक्त की मात्रा, कार्डियक इंडेक्स (कार्डियक आउटपुट ÷ BSA) और बेसल मेटाबोलिक दर से अधिक निकटता से संबंधित है।',
        limitationsTitle: 'नैदानिक संदर्भ एवं औषधीय सीमाएं',
        limitationsText: 'गणितीय BSA सूत्र मानक शारीरिक ज्यामिति मानते हैं। अत्यधिक मोटापे, गंभीर सूजन (एडिमा/जलोदर) या अंग विच्छेदन के मामलों में भिन्नता हो सकती है। यद्यपि कैंसर विशेषज्ञ कीमोथेरेपी दवाओं के सटीक निर्धारण के लिए BSA का उपयोग करते हैं, इस ऑनलाइन कैलकुलेटर का उपयोग कभी भी स्वयं दवा की खुराक तय करने के लिए नहीं किया जाना चाहिए।',
        medicalNoticeTitle: 'नैदानिक दवा खुराक एवं सुरक्षा सूचना',
        medicalNoticeText: 'यह उपकरण केवल शैक्षिक संदर्भ के लिए है। अपने पंजीकृत ऑन्कोलॉजिस्ट या डॉक्टर के प्रत्यक्ष परामर्श के बिना कभी भी किसी दवा, कीमोथेरेपी या उपचार की खुराक को स्वयं समायोजित न करें।'
      }
    },
    macro: {
      en: {
        domain: 'macro',
        sectionTitle: 'Daily Macro Split & Nutrition Guide',
        sectionSubtitle: 'How protein, carb, and fat balances affect your body shape, fullness, and daily energy.',
        interpretationTitle: 'Fullness, Energy & How Your Body Uses Food',
        interpretationText: 'Total calories set your weight changes. Macros decide whether you lose fat or keep muscle. Protein keeps you full and protects lean muscle. Your body also burns calories just digesting protein. Carbs provide quick fuel for workouts and daily tasks. Healthy fats support hormones and help you absorb key vitamins.',
        limitationsTitle: 'Food Quality & Daily Habits',
        limitationsText: 'Macro goals are helpful guides, not strict rules. Food quality matters just as much as daily numbers. Eat plenty of fiber, vegetables, and whole foods. Carb needs depend on how much you move each day. Track your weight and energy for three weeks before making changes.',
        medicalNoticeTitle: 'Clinical & Nutritional Supervision Notice',
        medicalNoticeText: 'These macro numbers are for healthy adults. People with kidney issues, liver conditions, or diabetes should talk to a doctor or dietitian before trying high-protein or keto diets.'
      },
      es: {
        domain: 'macro',
        sectionTitle: 'Distribución de Macronutrientes y Partición Nutricional',
        sectionSubtitle: 'Cómo influyen las proporciones de macronutrientes en la composición corporal, la saciedad y el rendimiento.',
        interpretationTitle: 'Efecto Térmico de los Alimentos, Saciedad y Partición Energética',
        interpretationText: 'Si bien el balance calórico total determina el cambio de peso, la distribución de macronutrientes modula si la pérdida procede de tejido adiposo o masa muscular magra. La proteína posee el mayor Efecto Térmico de los Alimentos (ETA ~20%–30%), disipando una cuarta parte de su valor calórico en la digestión y estimulando hormonas de saciedad (PYY, GLP-1). Los carbohidratos reponen el glucógeno muscular y hepático para entrenamientos intensos y protegen la masa muscular. Las grasas dietéticas son indispensables para la síntesis de hormonas esteroideas, la absorción de vitaminas liposolubles (A, D, E, K) y la integridad de las membranas celulares.',
        limitationsTitle: 'Adherencia Dietética, Calidad de los Alimentos y Tolerancia Individual',
        limitationsText: 'Las metas en gramos de macronutrientes son una referencia inicial fundamentada en la evidencia. La calidad nutricional es primordial: priorice alimentos mínimamente procesados, fibra dietética (mínimo 14 g por cada 1.000 kcal) y densidad de micronutrientes. Asimismo, la tolerancia a los carbohidratos depende de la sensibilidad a la insulina y el volumen de entrenamiento. Evalúe su rendimiento y peso durante 2 a 4 semanas antes de reajustar carbohidratos y grasas.',
        medicalNoticeTitle: 'Aviso de Supervisión Clínica y Nutricional',
        medicalNoticeText: 'Estas recomendaciones son educativas para adultos sanos. Personas con enfermedad renal crónica, patologías hepáticas o diabetes deben consultar a un dietista colegiado o médico antes de adoptar dietas hiperproteicas o cetogénicas.'
      },
      fr: {
        domain: 'macro',
        sectionTitle: 'Répartition des Macronutriments et Partition Énergétique',
        sectionSubtitle: 'Comment les ratios nutritionnels influencent la composition corporelle, la satiété et la performance.',
        interpretationTitle: 'Effet Thermique des Aliments, Satiété et Rôle Physiologique',
        interpretationText: 'Si le bilan calorique régit la variation de masse corporelle, la répartition en macronutriments détermine si la perte pondérale cible le tissu adipeux ou préserve la masse musculaire. Les protéines présentent l’Effet Thermique des Aliments (ETA ~20 % à 30 %) le plus élevé, stimulant les peptides de satiété (PYY, GLP-1) pour réguler l’appétit. Les glucides reconstituent les réserves de glycogène musculaire indispensables aux efforts intenses et évitent le catabolisme musculaire. Les lipides alimentaires sont essentiels à la synthèse des hormones stéroïdiennes, à l’absorption des vitamines liposolubles (A, D, E, K) et à la structure membranaire.',
        limitationsTitle: 'Adhésion au Régime, Qualité Nutritionnelle et Tolérance Métabolique',
        limitationsText: 'Les objectifs en grammes constituent un point de départ fondé sur des preuves scientifiques. La qualité globale des aliments demeure déterminante : privilégiez les produits bruts, un apport en fibres suffisant (au moins 14 g par 1 000 kcal) et une bonne densité en micronutriments. La tolérance aux glucides varie selon la sensibilité à l’insuline et le volume d’activité. Ajustez vos apports après 2 à 4 semaines de suivi régulier.',
        medicalNoticeTitle: 'Mise en Garde Diététique et Médicale',
        medicalNoticeText: 'Ces repères s’adressent aux adultes en bonne santé à visée éducative. En cas d’insuffisance rénale, de troubles hépatiques ou de diabète, consultez un diététicien-nutritionniste ou un médecin avant tout régime hyperprotéiné ou cétogène.'
      },
      de: {
        domain: 'macro',
        sectionTitle: 'Makronährstoff-Verteilung & Nährstoff-Partitionierung',
        sectionSubtitle: 'Wie Makronährstoffverhältnisse Körperzusammensetzung, Sättigung, Stoffwechsel und Leistungsfähigkeit steuern.',
        interpretationTitle: 'Thermischer Effekt der Nahrung, Sättigung & Stoffwechselsteuerung',
        interpretationText: 'Während die Gesamtenergiebilanz das Körpergewicht steuert, entscheidet die Makronährstoffverteilung darüber, ob Gewicht als Fettgewebe oder fettfreie Muskelmasse abgebaut wird. Protein besitzt den höchsten thermischen Effekt (TEF ~20 %–30 %), wodurch rund ein Viertel seiner Energie bei der Verdauung als Wärme freigesetzt wird, während Sättigungshormone (PYY, GLP-1) den Appetit dämpfen. Kohlenhydrate füllen Muskel- und Leberglykogenspeicher für hochintensives Training auf und schützen Muskelgewebe vor Glukoneogenese. Nahrungsfette sind essenziell für die Synthese von Steroidhormonen, fettlöslichen Vitaminen (A, D, E, K) und Zellmembranen.',
        limitationsTitle: 'Ernährungsqualität, Ballaststoffe & Individuelle Glukosetoleranz',
        limitationsText: 'Berechnete Grammzahlen bieten eine evidenzbasierte Basis, keine starre Vorgabe. Neben den Makros entscheidet die Lebensmittelqualität: Achten Sie auf unverarbeitete Vollwertkost, mindestens 14 g Ballaststoffe pro 1.000 kcal und Mikronährstoffdichte. Die Kohlenhydrattoleranz hängt zudem von der individuellen Insulinsensitivität und dem Trainingsvolumen ab. Beobachten Sie Trainingsleistung und Körpergewicht über 2 bis 4 Wochen vor Anpassungen.',
        medicalNoticeTitle: 'Klinischer & Ernährungsmedizinischer Hinweis',
        medicalNoticeText: 'Diese Leitlinien dienen der allgemeinen Bildung gesunder Erwachsener. Personen mit chronischer Nierenerkrankung, Leberleiden oder Diabetes sollten vor proteinreichen oder ketogenen Ernährungsformen ärztlichen oder ernährungswissenschaftlichen Rat einholen.'
      },
      ko: {
        domain: 'macro',
        sectionTitle: '다량영양소 분배 및 영양소 대사 가이드',
        sectionSubtitle: '탄수화물·단백질·지방 비율이 체성분, 포만감, 대사율 및 운동 수행 능력에 미치는 영향입니다.',
        interpretationTitle: '식이성 발열효과(TEF), 포만감 및 영양소 체내 분배',
        interpretationText: '총 칼로리 균형이 체중 변화의 폭을 결정한다면, 다량영양소의 비율은 감량 체중이 체지방에서 나오는지 제지방 근육에서 빠져나가는지를 결정합니다. 단백질은 가장 높은 식이성 발열효과(TEF ~20%–30%)를 지녀 소화 과정에서 열량의 4분의 1가량이 소모되며 포만 호르몬(PYY, GLP-1) 분비를 촉진합니다. 탄수화물은 간과 근육의 글리코겐을 재합성하여 고강도 운동을 지원하고 근단백 분해를 억제합니다. 지방은 성호르몬 합성, 지용성 비타민(A, D, E, K) 흡수, 세포막 유지에 필수적입니다.',
        limitationsTitle: '식단 지속 가능성, 식품의 질 및 대사 민감도',
        limitationsText: '계산된 영양소별 그램(g) 목표는 과학적 기초 출발선입니다. 가공식품을 줄이고 통곡물과 채소 위주의 식단, 충분한 식이섬유(1,000 kcal당 최소 14g) 및 미량영양소 밀도를 확보해야 합니다. 또한 개인의 인슐린 감수성과 활동량에 따라 탄수화물 반응이 다르므로 2~4주간 체중 및 컨디션 추이를 살피며 섭취량을 조절하세요.',
        medicalNoticeTitle: '임상 및 영양 상담 안내',
        medicalNoticeText: '본 가이드라인은 건강한 성인을 위한 교육용 지침입니다. 만성 신장 질환, 간 질환, 대사 증후군 또는 당뇨병이 있는 경우 고단백 또는 케토제닉 식단을 시작하기 전 전문의 또는 임상영양사와 상담하십시오.'
      },
      hi: {
        domain: 'macro',
        sectionTitle: 'मैक्रोन्यूट्रिएंट वितरण एवं पोषण विभाजन दिशानिर्देश',
        sectionSubtitle: 'मैक्रोन्यूट्रिएंट अनुपात शरीर की संरचना, तृप्ति, चयापचय और फिटनेस प्रदर्शन को कैसे प्रभावित करते हैं।',
        interpretationTitle: 'भोजन का थर्मिक प्रभाव (TEF), तृप्ति एवं शारीरिक ईंधन विभाजन',
        interpretationText: 'यद्यपि कुल कैलोरी संतुलन समग्र वजन परिवर्तन को नियंत्रित करता है, लेकिन मैक्रोन्यूट्रिएंट अनुपात यह तय करते हैं कि वजन वसा से घट रहा है या मांसपेशियों से। प्रोटीन में भोजन का थर्मिक प्रभाव (TEF ~20%–30%) सबसे अधिक होता है, जिससे पाचन के दौरान इसकी लगभग एक चौथाई कैलोरी ऊष्मा के रूप में खर्च हो जाती है और भूख दबाने वाले हार्मोन (PYY, GLP-1) सक्रिय होते हैं। कार्बोहाइड्रेट उच्च तीव्रता वाले वर्कआउट के लिए मांसपेशियों में ग्लाइकोजन की पूर्ति करते हैं और मांसपेशियों को सुरक्षित रखते हैं। वसा हार्मोन संश्लेषण (टेस्टोस्टेरोन आदि), वसा में घुलनशील विटामिन (A, D, E, K) के अवशोषण और कोशिका स्वास्थ्य के लिए आवश्यक है।',
        limitationsTitle: 'आहार निरंतरता, भोजन की गुणवत्ता और व्यक्तिगत सहनशीलता',
        limitationsText: 'गणना किए गए ग्राम लक्ष्य एक वैज्ञानिक प्रारंभिक बिंदु हैं। पोषक तत्वों की गुणवत्ता अत्यंत महत्वपूर्ण है: संपूर्ण अप्रसंस्कृत खाद्य पदार्थों, पर्याप्त फाइबर (प्रति 1,000 kcal कम से कम 14 ग्राम) और सूक्ष्म पोषक तत्वों को प्राथमिकता दें। इसके अतिरिक्त, इंसुलिन संवेदनशीलता और वर्कआउट की मात्रा के आधार पर कार्बोहाइड्रेट की आवश्यकता भिन्न हो सकती है। बदलाव करने से पहले 2 से 4 सप्ताह तक प्रगति की निगरानी करें।',
        medicalNoticeTitle: 'चिकित्सीय एवं पोषण संबंधी सूचना',
        medicalNoticeText: 'यह दिशा-निर्देश स्वस्थ वयस्कों के लिए शैक्षिक संदर्भ हैं। क्रोनिक किडनी रोग, लीवर रोग या मधुमेह वाले व्यक्तियों को उच्च-प्रोटीन या कीटो आहार शुरू करने से पहले योग्य पोषण विशेषज्ञ या चिकित्सक से परामर्श करना चाहिए।'
      }
    },
    hydration: {
      en: {
        domain: 'hydration',
        sectionTitle: 'Daily Hydration & Water Balance Guide',
        sectionSubtitle: 'How sweat, weather, and daily movement shape your fluid needs.',
        interpretationTitle: 'Water Balance, Sweat Loss & Salts',
        interpretationText: 'Drinking enough fluid keeps you alert and cool. A common rule is 35 mL of water per kg of body weight each day. Warm days and workouts raise fluid loss through sweat. Sweat drains both water and salts like sodium and potassium. Replacing both keeps your energy steady.',
        limitationsTitle: 'Heat Stress & Over-Drinking Risk',
        limitationsText: 'Thirst often hits after you are already low on water. Check your urine shade instead. Pale yellow means good water balance. Dark amber means drink water soon. During long workouts in heat, drink fluids with salts rather than plain water alone.',
        medicalNoticeTitle: 'Doctor Fluid Limit Notice',
        medicalNoticeText: 'These targets assume healthy kidneys and heart. If you have heart failure or kidney disease, follow your doctor’s custom daily fluid limit.'
      },
      es: {
        domain: 'hydration',
        sectionTitle: 'Fisiología de la Hidratación y Equilibrio de Electrólitos',
        sectionSubtitle: 'Cómo el recambio hídrico, la tasa de sudoración, el sodio y el clima determinan las necesidades de líquidos.',
        interpretationTitle: 'Fisiología Hídrica, Electrólitos y Pérdida por Sudoración',
        interpretationText: 'Mantener un adecuado volumen hídrico es fundamental para la función cardiovascular, la termorregulación y la filtración renal. Una estimación ilustrativa aproximada de unos 35 mL por kg de peso corporal sirve como referencia práctica inicial en condiciones templadas, aunque las necesidades hídricas individuales varían según la composición corporal, el clima y la dieta. Durante el ejercicio, la tasa de sudoración oscila entre 0,5 y 2,0 litros por hora. El sudor contiene agua y electrólitos esenciales, principalmente sodio y cloruro, junto a potasio y magnesio. El sodio preserva la osmolaridad plasmática y estimula la sed fisiológica, evitando la sobrecarga cardiovascular asociada a la deshidratación.',
        limitationsTitle: 'Estrés Térmico, Pérdida de Sudor e Hiponatremia por Dilución',
        limitationsText: 'La sensación de sed presenta un retraso biológico: al manifestarse, ya se ha perdido entre el 1% y el 2% del peso corporal, reduciendo el rendimiento físico y cognitivo. Supervise el estado de hidratación mediante la escala de color de orina de Armstrong (tonos pálidos niveles 1–3 reflejan hidratación óptima; ámbar niveles 6–8 exigen rehidratación inmediata). En esfuerzos prolongados (>4 horas en calor), consumir agua sin sodio puede provocar hiponatremia asociada al ejercicio (HAE). Añada soluciones isotónicas con electrólitos en entrenamientos extensos.',
        medicalNoticeTitle: 'Aviso Clínico de Restricción Hídrica',
        medicalNoticeText: 'Estas pautas presuponen una función renal y cardíaca normal. Pacientes con insuficiencia cardíaca congestiva, nefropatía crónica o bajo tratamiento con diuréticos deben seguir de forma estricta las restricciones de líquidos prescritas por su especialista médico.'
      },
      fr: {
        domain: 'hydration',
        sectionTitle: 'Physiologie de l’Hydratation et Équilibre Électrolytique',
        sectionSubtitle: 'Comment le renouvellement hydrique, la sudation, les électrolytes et le climat déterminent vos besoins quotidiens.',
        interpretationTitle: 'Bases Physiologiques de l’Hydratation et Pertes Sudorales',
        interpretationText: 'L’équilibre hydrique assure la volémie cardiovasculaire, la thermorégulation et la filtration rénale. Une estimation indicative d\'environ 35 mL par kg de poids corporel constitue un point de repère pratique en climat tempéré, bien que les besoins hydriques réels varient selon la composition corporelle, le climat et l\'alimentation. L’activité physique augmente les pertes sudorales entre 0,5 et 2,0 litres par heure. La sueur est composée d’eau et d’électrolytes majeurs, en particulier le sodium et le chlorure, avec du potassium et du magnésium. Le sodium maintient la pression osmotique plasmatique et prévient la dérive cardiovasculaire qui augmente la fatigue perçue.',
        limitationsTitle: 'Stress Thermique, Sudation à l’Effort et Hyponatrémie',
        limitationsText: 'La soif est un signal tardif qui apparaît souvent après une perte hydrique de 1 % à 2 % de la masse corporelle, altérant l’endurance et la vigilance. Évaluez votre état avec l’échelle colorimétrique urinaire d’Armstrong (jaune paille niveaux 1–3 = équilibre optimal ; ambré niveaux 6–8 = déshydratation nette). Lors d’efforts d’endurance de plus de 4 heures par forte chaleur, boire exclusivement de l’eau pure sans apport de sodium expose au risque d’hyponatrémie d’effort. Intégrez des boissons électrolytiques adaptées.',
        medicalNoticeTitle: 'Avertissement Médical et Restriction Hydrique',
        medicalNoticeText: 'Ces recommandations s’appliquent aux adultes ayant une fonction rénale et cardiaque saine. En cas d’insuffisance cardiaque ou d’insuffisance rénale chronique, ou sous traitement diurétique, respectez impérativement la prescription de restriction hydrique de votre cardiologue ou néphrologue.'
      },
      de: {
        domain: 'hydration',
        sectionTitle: 'Hydratationsphysiologie & Elektrolythaushalt',
        sectionSubtitle: 'Wie Flüssigkeitsumsatz, Schweißraten, Natrium-Kalium-Balance und Umgebungstemperaturen den Wasserbedarf steuern.',
        interpretationTitle: 'Wissenschaftliche Grundlagen zu Flüssigkeitsbedarf & Schweißverlust',
        interpretationText: 'Ein ausgeglichener Flüssigkeitshaushalt ist unabdingbar für Blutvolumen, Thermoregulation und Nierenfunktion. Eine Richtwert-Schätzung von etwa 35 ml je kg Körpergewicht dient als anschaulicher Orientierungswert bei gemäßigten Temperaturen, wenngleich der individuelle Flüssigkeitsbedarf je nach Körperbau, Klima und Ernährung variiert. Körperliche Anstrengung erhöht den Flüssigkeitsverlust über Schweißbildung auf 0,5 bis 2,0 Liter pro Stunde. Schweiß enthält neben Wasser vor allem Natrium und Chlorid sowie geringere Mengen Kalium und Magnesium. Natrium stabilisiert die Plasma-Osmolalität und verhindert kardiovaskuläre Drift, die Herzfrequenz und Belastungsempfinden ansteigen lässt.',
        limitationsTitle: 'Hitzebelastung, Schweißverlust & Hyponatriämie (Überwässerung)',
        limitationsText: 'Das Durstgefühl setzt mit physiologischer Verzögerung ein – oft erst nach einem Flüssigkeitsverlust von 1 % bis 2 % des Körpergewichts, was Ausdauer und Konzentration mindert. Nutzen Sie zur Früherkennung die 8-stufige Armstrong-Urinfarbskala (helles Strohgelb Stufe 1–3 = optimal; Bernstein bis Teebraun Stufe 6–8 = akuter Rehydratationsbedarf). Bei extremen Ausdauerbelastungen (>4 Stunden bei Hitze) birgt das alleinige Trinken von reinem Wasser ohne Natriumzufuhr das Risiko einer belastungsassoziierten Hyponatriämie. Nutzen Sie elektrolythaltige Sportgetränke.',
        medicalNoticeTitle: 'Klinischer Hinweis zu Flüssigkeitsrestriktionen',
        medicalNoticeText: 'Diese Richtwerte setzen gesunde Nieren und ein gesundes Herz-Kreislauf-System voraus. Bei Herzinsuffizienz, chronischer Niereninsuffizienz oder Diuretika-Einnahme gelten streng ärztlich überwachte Flüssigkeitsbegrenzungen.'
      },
      ko: {
        domain: 'hydration',
        sectionTitle: '수분 생리학 및 전해질 균형 가이드',
        sectionSubtitle: '체내 수분 대사, 발한량, 나트륨·칼륨 균형 및 기후 환경이 일일 수분 요구량에 미치는 영향입니다.',
        interpretationTitle: '체내 수분 대사, 전해질 조절 및 발한 손실 원리',
        interpretationText: '적절한 체액량 유지는 혈액 순환, 심박출량, 체온 조절 및 신장 여과 기능의 핵심입니다. 체중 1kg당 약 35mL의 추정 경험식은 온화한 기후에서 실용적인 출발 기준점을 제공하지만, 실제 개인별 수분 필요량은 체성분, 기후 및 식습관에 따라 달라집니다. 그러나 운동 시 땀 배출량은 강도와 환경에 따라 시간당 0.5 ~ 2.0리터에 달합니다. 땀에는 수분과 함께 나트륨, 염소, 칼륨, 마그네슘 등 필수 전해질이 함께 배출됩니다. 충분한 나트륨 섭취는 혈장 삼투압을 유지하고 탈수로 인한 심박수 급상승(심혈관 표류)을 억제합니다.',
        limitationsTitle: '열 스트레스, 발한 손실 및 운동성 저나트륨혈증(과수분)',
        limitationsText: '갈증 신호는 생리학적으로 지연되어 나타납니다. 갈증을 느낄 때는 이미 체중의 1% ~ 2%에 달하는 수분이 손실되어 유산소 능력과 집중력이 저하됩니다. 암스트롱 소변 색상 지표(연한 짚색 1~3단계는 적정, 호박색·갈색 6~8단계는 즉시 보충)를 통해 수분 상태를 점검하세요. 특히 4시간 이상의 장거리 지구력 운동 시 나트륨 보충 없이 맹물만 과다 섭취하면 운동성 저나트륨혈증(EAH) 위험이 발생하므로 전해질 음료를 병행해야 합니다.',
        medicalNoticeTitle: '임상 수분 제한 및 질환 주의사항',
        medicalNoticeText: '본 계산 수치는 신장과 심장 기능이 정상인 성인을 기준으로 합니다. 울혈성 심부전(CHF), 만성 신장 질환(CKD) 환자나 이뇨제를 복용 중인 분은 담당 전문의가 처방한 수분 제한 지침을 엄격히 준수해야 합니다.'
      },
      hi: {
        domain: 'hydration',
        sectionTitle: 'जलयोजन शरीरक्रिया विज्ञान एवं इलेक्ट्रोलाइट संतुलन गाइड',
        sectionSubtitle: 'शारीरिक जल स्तर, पसीने की दर, सोडियम-पोटेशियम संतुलन और जलवायु दैनिक पानी की आवश्यकता को कैसे प्रभावित करते हैं।',
        interpretationTitle: 'जलयोजन विज्ञान, इलेक्ट्रोलाइट्स एवं पसीने से द्रव की कमी',
        interpretationText: 'शरीर में पर्याप्त जल संतुलन बनाए रखना रक्त परिसंचरण, तापमान नियंत्रण और गुर्दे की कार्यप्रणाली के लिए अनिवार्य है। लगभग 35 मिली प्रति किग्रा वजन का एक सांकेतिक अनुमान सामान्य तापमान में एक व्यावहारिक शुरुआती संदर्भ प्रदान करता है, हालांकि व्यक्तिगत जलयोजन जरूरतें शारीरिक संरचना, मौसम और खान-पान के अनुसार भिन्न हो सकती हैं। शारीरिक व्यायाम के दौरान पसीने के माध्यम से प्रति घंटे 0.5 से 2.0 लीटर तक पानी की कमी हो सकती है। पसीने में सोडियम, क्लोराइड, पोटेशियम और मैग्नीशियम जैसे आवश्यक इलेक्ट्रोलाइट्स भी बाहर निकलते हैं। पर्याप्त सोडियम रक्त के परासरण दाब को बनाए रखता है और निर्जलीकरण से हृदय पर पड़ने वाले दबाव को रोकता है।',
        limitationsTitle: 'गर्मी का प्रभाव, पसीना और हाइपोनेट्रेमिया (अत्यधिक पानी पीने का जोखिम)',
        limitationsText: 'प्यास लगना एक विलंबित शारीरिक संकेत है—जब तक प्यास का अनुभव होता है, तब तक शरीर 1% से 2% तरल पदार्थ खो चुका होता है जिससे ऊर्जा और एकाग्रता घटती है। आर्मस्ट्रांग यूरिन कलर स्केल (हल्का पीला स्तर 1–3 सामान्य, गहरा भूरा स्तर 6–8 निर्जलीकरण) से अपने जलयोजन स्तर की जांच करें। 4 घंटे से अधिक समय तक चलने वाले लंबे खेलों में बिना सोडियम के केवल सादा पानी अधिक मात्रा में पीने से एक्सरसाइज-एसोसिएटेड हाइपोनेट्रेमिया (EAH) का खतरा हो सकता है। ऐसे समय में इलेक्ट्रोलाइट्स का उपयोग करें।',
        medicalNoticeTitle: 'चिकित्सीय द्रव प्रतिबंध एवं स्वास्थ्य सूचना',
        medicalNoticeText: 'यह गणना सामान्य गुर्दे और हृदय स्वास्थ्य वाले व्यक्तियों के लिए है। कंजेस्टिव हार्ट फेल्योर, क्रोनिक किडनी रोग या मूत्रवर्धक (diuretics) दवाएं लेने वाले रोगियों को डॉक्टर द्वारा निर्धारित तरल प्रतिबंध दिशानिर्देशों का कड़ाई से पालन करना चाहिए।'
      }
    },

    bmiChart: {
      en: {
        domain: 'bmiChart',
        sectionTitle: 'How to Read & Use BMI Reference Charts',
        sectionSubtitle: 'How to read height and weight tables, color zones, and healthy ranges.',
        interpretationTitle: 'Reading the Table & Health Categories',
        interpretationText: 'An adult BMI chart pairs your height with your weight. You can check your BMI range instantly without doing any math. Green rows show the WHO healthy weight zone (18.5 to 24.9 kg/m²). Yellow rows mark overweight (25.0 to 29.9 kg/m²). Red rows mark obesity (30.0 kg/m² or higher). These charts give doctors and nurses a fast visual screening tool.',
        limitationsTitle: 'Table Steps & Age Groups',
        limitationsText: 'Reference charts use steps of 2 to 5 cm in height and 2 to 5 kg in weight. This creates slight rounding compared to exact digital division. Standard adult charts are for people age 20 and older. Children need CDC growth percentiles. Older adults (65+) often do best with slightly higher target ranges.',
        medicalNoticeTitle: 'Visual Screening Reference Notice',
        medicalNoticeText: 'BMI reference charts provide educational visual screening. Always talk with your doctor for complete health checks.'
      },
      es: {
        domain: 'bmiChart',
        sectionTitle: 'Cómo Leer e Interpretar las Tablas de Referencia de IMC',
        sectionSubtitle: 'Comprenda la matriz de altura y peso, las bandas de color y el cribado poblacional de la OMS.',
        interpretationTitle: 'Interpretación de Celdas Matriciales y Categorías Ponderales',
        interpretationText: 'Una tabla de IMC para adultos cruza la estatura en el eje vertical y el peso en el eje horizontal para determinar la clasificación ponderal sin cálculos aritméticos. Las franjas verdes destacan el peso normal de la OMS (18.5 – 24.9 kg/m²), mientras que las zonas amarillas y rojas identifican sobrepeso y obesidad. Las tablas son herramientas visuales de cribado rápido en consultas y salud pública.',
        limitationsTitle: 'Resolución de Cuadrícula y Factores Demográficos',
        limitationsText: 'Las tablas de referencia emplean intervalos escalonados de 2 a 5 cm de altura y de 2 a 5 kg de peso, lo que introduce pequeñas aproximaciones frente a la división digital exacta. Además, las matrices estándar aplican a mayores de 20 años; la población pediátrica requiere percentiles de crecimiento CDC y los adultos mayores (65+) suelen beneficiarse de rangos ligeramente superiores.',
        medicalNoticeTitle: 'Aviso de Cribado Visual',
        medicalNoticeText: 'Las tablas de IMC proporcionan orientación visual educativa. Consulte a un médico para evaluaciones metabólicas y cardiovasculares completas.'
      },
      fr: {
        domain: 'bmiChart',
        sectionTitle: 'Comment Lire et Interpréter les Tableaux d\'IMC',
        sectionSubtitle: 'Comprendre la matrice taille-poids, les codes couleurs et le dépistage épidémiologique de l\'OMS.',
        interpretationTitle: 'Interprétation des Cellules et Tranches Pondérales',
        interpretationText: 'Un tableau d\'IMC pour adultes croise la taille sur l\'axe vertical et le poids sur l\'axe horizontal pour repérer instantanément la corpulence sans calcul manuel. Les zones vertes signalent le poids normal OMS (18,5 – 24,9 kg/m²), tandis que les zones jaunes et rouges indiquent le surpoids et l\'obésité. Ces grilles constituent des outils de dépistage visuel rapide en consultation de santé.',
        limitationsTitle: 'Résolution Matricielle et Facteurs Démographiques',
        limitationsText: 'Les tableaux de référence utilisent des intervalles discrets de 2 à 5 cm et de 2 à 5 kg, créant de légers arrondis par rapport à la division numérique continue. Par ailleurs, ces grilles s\'adressent aux adultes dès 20 ans ; les enfants nécessitent les courbes de croissance en percentiles et les seniors (65+) bénéficient souvent de seuils protecteurs légèrement rehaussés.',
        medicalNoticeTitle: 'Information de Dépistage Visuel',
        medicalNoticeText: 'Les tableaux d\'IMC constituent un repère visuel pédagogique. Consultez votre médecin pour tout bilan cardiométabolique complet.'
      },
      de: {
        domain: 'bmiChart',
        sectionTitle: 'BMI-Referenztabellen Richtig Lesen & Verstehen',
        sectionSubtitle: 'Größen-Gewichts-Matrizen, Farbbereiche und das WHO-Bevölkerungsscreening nachvollziehen.',
        interpretationTitle: 'Interpretation von Rasterfeldern & Gewichtsstufen',
        interpretationText: 'Eine BMI-Tabelle für Erwachsene stellt die Körpergröße auf der vertikalen und das Gewicht auf der horizontalen Achse gegenüber, um den Gewichtsstatus ohne Taschenrechner abzulesen. Grüne Farbbänder kennzeichnen das WHO-Normalgewicht (18,5 – 24,9 kg/m²), während gelbe und rote Zonen Übergewicht und Adipositas signalisieren. Tabellen dienen der schnellen visuellen Orientierung in Praxis und Vorsorge.',
        limitationsTitle: 'Rasterauflösung & Demografische Besonderheiten',
        limitationsText: 'Referenztabellen nutzen Schrittweiten von 2 bis 5 cm bzw. 2 bis 5 kg, was gegenüber stufenlosen Rechnern minimale Rundungsdifferenzen erzeugt. Zudem gelten Standardtabellen ab 20 Jahren; für Kinder und Jugendliche sind CDC-Wachstumsperzentilen erforderlich, während für Senioren (65+) oft leicht höhere Richtwerte empfohlen werden.',
        medicalNoticeTitle: 'Hinweis zum Visuellen Screening',
        medicalNoticeText: 'BMI-Tabellen dienen als visuelle Orientierungshilfe. Wenden Sie sich für kardiometabolische Gesamtdiagnosen an einen qualifizierten Arzt.'
      },
      ko: {
        domain: 'bmiChart',
        sectionTitle: '성인 BMI 차트 및 체중표 판독 가이드',
        sectionSubtitle: '신장-체중 격자 매트릭스, 색상별 판정 구간 및 공중보건 스크리닝 원리를 안내합니다.',
        interpretationTitle: '격자 교차 셀 판독 및 체중 단계 분류',
        interpretationText: '성인 BMI 차트는 세로축의 신장과 가로축의 체중을 교차하여 복잡한 수치 연산 없이도 비만도를 시각적으로 즉시 확인하도록 구성되어 있습니다. 녹색 구간은 WHO 표준 정상 체중(18.5 ~ 24.9 kg/m²), 노란색과 붉은색 구간은 각각 과체중과 비만을 나타냅니다. 차트는 건강 검진 현장에서 빠른 1차 스크리닝 매트릭스로 널리 활용됩니다.',
        limitationsTitle: '격자 단위 간격 및 인구학적 고려사항',
        limitationsText: '참조 차트는 2~5 cm 신장 구간과 2~5 kg 체중 간격 단위로 인쇄되어 정밀한 소수점 디지털 연산과 약간의 반올림 편차가 발생할 수 있습니다. 또한 표준 성인 차트는 만 20세 이상 성인에게 적용되며, 소아청소년은 연령별 성장 백분위수를, 65세 이상 노년층은 완화된 체중 기준을 참조해야 합니다.',
        medicalNoticeTitle: '시각적 스크리닝 참고 안내',
        medicalNoticeText: 'BMI 차트는 교육용 시각 선별 도구입니다. 정확한 대사 건강 평가는 전문의와 상담하여 혈압, 혈당 및 체성분 검사를 병행하세요.'
      },
      hi: {
        domain: 'bmiChart',
        sectionTitle: 'बीएमआई संदर्भ चार्ट कैसे पढ़ें और समझें',
        sectionSubtitle: 'ऊंचाई-वजन मैट्रिक्स, रंगीन बैंड और डब्ल्यूएचओ स्वास्थ्य स्क्रीनिंग को समझें।',
        interpretationTitle: 'मैट्रिक्स ग्रिड सेल एवं वजन श्रेणियों की व्याख्या',
        interpretationText: 'वयस्क बीएमआई चार्ट बिना किसी गणना के लंबवत अक्ष पर ऊंचाई और क्षैतिज अक्ष पर वजन को मिलाकर वजन श्रेणी दिखाता है। हरे रंग का बैंड डब्ल्यूएचओ सामान्य वजन (18.5 – 24.9 kg/m²) दर्शाता है, जबकि पीला और लाल क्षेत्र अधिक वजन और मोटापे को इंगित करता है। चार्ट स्वास्थ्य शिविरों और क्लीनिकों में त्वरित दृश्य स्क्रीनिंग का काम करते हैं।',
        limitationsTitle: 'ग्रिड अंतराल एवं जनसांख्यिकीय विचार',
        limitationsText: 'संदर्भ चार्ट 2 से 5 सेमी ऊंचाई और 2 से 5 किग्रा वजन के निश्चित अंतराल का उपयोग करते हैं, जिससे डिजिटल गणना की तुलना में मामूली अंतर आ सकता है। मानक चार्ट 20 वर्ष और उससे अधिक आयु के लिए हैं; बच्चों के लिए विकास प्रतिशतक और बुजुर्गों (65+) के लिए थोड़ा उच्च सुरक्षित दायरा देखा जाता है।',
        medicalNoticeTitle: 'दृश्य स्क्रीनिंग संदर्भ सूचना',
        medicalNoticeText: 'बीएमआई चार्ट केवल शैक्षिक दृश्य स्क्रीनिंग प्रदान करते हैं। समग्र हृदय व चयापचय स्वास्थ्य के लिए डॉक्टर से परामर्श लें।'
      }
    },
    threeDBmi: {
      en: {
        domain: 'threeDBmi',
        sectionTitle: 'Oxford 2.5 Scaling & 3D Body Modeling Guide',
        sectionSubtitle: 'How the 2.5 power exponent adjusts height distortion and powers the 3D avatar.',
        interpretationTitle: 'Why Oxford 2.5 Diverges From Standard 2D Quetelet Math',
        interpretationText: 'Standard BMI divides weight by height squared, treating the body like a flat two-dimensional sheet. Mathematician Prof. Nick Trefethen (University of Oxford, 2013) proposed scaling weight by height^2.5 with factor 1.3 so scores align at ~1.69 m (169 cm) while adjusting down for taller adults (> 185 cm) and up for shorter adults (< 160 cm).',
        limitationsTitle: 'Volumetric Avatar Visualization vs. Clinical Cutoffs',
        limitationsText: 'The interactive browser avatar visualizes approximate torso, shoulder, and hip proportions generated mathematically from height, weight, and calculated score—not an X-ray scan of muscle or visceral fat. Meanwhile, WHO medical cutoffs (18.5, 25.0, 30.0) remain officially calibrated for 2D kg/m², so treat Oxford 3D BMI as an educational height-perspective check.',
        medicalNoticeTitle: 'Mathematical Model & Educational Scope Notice',
        medicalNoticeText: 'Oxford 3D BMI and WebGL avatar silhouettes are educational geometry models run locally in your browser; neither constitutes a medical scan or diagnosis.'
      },
      es: {
        domain: 'threeDBmi',
        sectionTitle: 'Modelo Oxford 2.5 y Visualización Corporal 3D',
        sectionSubtitle: 'Cómo el exponente 2.5 corrige la distorsión de estatura y genera el avatar interactivo.',
        interpretationTitle: 'Diferencia Geométrica frente al IMC 2D de Quetelet',
        interpretationText: 'Mientras el IMC clásico divide el peso entre la estatura al cuadrado, la ecuación de Trefethen (Oxford 2013) usa estatura^2.5 con factor 1.3, coincidiendo cerca de 1.69 m y compensando el sesgo en adultos muy altos o muy bajos.',
        limitationsTitle: 'Avatar Matemático frente a Diagnóstico Médico',
        limitationsText: 'El modelo 3D representa proporciones matemáticas generales en el navegador y no mide grasa visceral ni masa muscular real. Las clasificaciones clínicas oficiales de la OMS siguen basándose en 2D kg/m².',
        medicalNoticeTitle: 'Aviso Educativo del Modelo 3D',
        medicalNoticeText: 'La visualización tridimensional y el índice de Oxford son modelos geométricos educativos ejecutados localmente en su navegador y no sustituyen una evaluación médica.'
      },
      fr: {
        domain: 'threeDBmi',
        sectionTitle: 'Modèle d’Oxford 2,5 et Avatar Corporel 3D',
        sectionSubtitle: 'Comment l’exposant 2,5 corrige le biais de taille et anime le modèle 3D.',
        interpretationTitle: 'Pourquoi l’Équation d’Oxford 2,5 Diffère de l’IMC 2D',
        interpretationText: 'Contrairement au carré de la taille (Quetelet), la formule proposée par Nick Trefethen (Oxford 2013) divise 1,3 × poids par taille^2,5, s’alignant autour de 1,69 m tout en corrigeant la surestimation chez les personnes très grandes.',
        limitationsTitle: 'Silhouettes 3D Mathématiques vs Seuils OMS',
        limitationsText: 'L’avatar interactif estime des proportions géométriques générales sans mesurer la graisse viscérale ou le muscle réel, et les seuils cliniques officiels de l’OMS restent basés sur l’IMC 2D.',
        medicalNoticeTitle: 'Portée Éducative de la Visualisation 3D',
        medicalNoticeText: 'L’avatar 3D et le score d’Oxford sont des outils géométriques locaux purement éducatifs et ne remplacent jamais un examen clinique.'
      },
      de: {
        domain: 'threeDBmi',
        sectionTitle: 'Oxford 2,5-Skalierung & 3D-Körpermodellierung',
        sectionSubtitle: 'Wie der Exponent 2,5 Größenverzerrungen korrigiert und den 3D-Avatar steuert.',
        interpretationTitle: 'Geometrischer Unterschied zum klassischen 2D-BMI',
        interpretationText: 'Anders als das Quadrat der Körpergröße skaliert Trefethens Oxford-Gleichung (2013) mit Größe^2,5 und Faktor 1,3: Bei ~1,69 m stimmen beide Werte überein, während große Menschen (> 185 cm) nicht künstlich erhöht eingestuft werden.',
        limitationsTitle: '3D-Modellgrenzen & WHO-Grenzwerte',
        limitationsText: 'Der interaktive Browser-Avatar bildet mathematische Durchschnittsproportionen ab, keine tatsächliche Fett- oder Muskelmessung; medizinische WHO-Schwellenwerte beziehen sich weiterhin auf den 2D-BMI.',
        medicalNoticeTitle: 'Hinweis zur mathematischen 3D-Simulation',
        medicalNoticeText: 'Oxford-3D-BMI und WebGL-Avatar dienen ausschließlich der anschaulichen Größenorientierung im Browser und stellen keine ärztliche Diagnostik dar.'
      },
      ko: {
        domain: 'threeDBmi',
        sectionTitle: '옥스포드 2.5 보정 및 3D 아바타 모델 가이드',
        sectionSubtitle: '2.5 지수 공식이 신장 왜곡을 보정하고 3D 체형을 구현하는 원리.',
        interpretationTitle: '표준 2D BMI와 옥스포드 2.5 공식의 차이',
        interpretationText: '표준 BMI는 신장의 제곱을 사용하지만, 옥스포드 대학교 트레페텐 교수(2013)가 제안한 공식은 신장의 2.5제곱과 계수 1.3을 적용해 평균 신장(~169 cm)에서는 동일하게, 장신(> 185 cm) 및 단신(< 160 cm)의 체격 왜곡을 완화합니다.',
        limitationsTitle: '3D 아바타 시각화 한계 및 임상 기준',
        limitationsText: '브라우저 내 3D 아바타는 입력된 키와 체중으로 추정한 기하학적 비율을 보여주며 실제 체지방이나 근육량을 스캔하지 않습니다. WHO 공식 진단 기준은 여전히 2D kg/m²를 사용합니다.',
        medicalNoticeTitle: '교육용 기하학 모델 안내',
        medicalNoticeText: '옥스포드 3D BMI 및 아바타 시각화는 브라우저에서 로컬 실행되는 교육용 추정 도구이며 의학적 진단을 대체하지 않습니다.'
      },
      hi: {
        domain: 'threeDBmi',
        sectionTitle: 'ऑक्सफोर्ड 2.5 स्केलिंग और 3D बॉडी मॉडल गाइड',
        sectionSubtitle: 'समझें कि 2.5 घातांक ऊंचाई की विसंगति को कैसे सुधारता है और 3D अवतार बनाता है।',
        interpretationTitle: 'मानक 2D बनाम ऑक्सफोर्ड 2.5 गणितीय अंतर',
        interpretationText: 'मानक बीएमआई ऊंचाई के वर्ग का उपयोग करता है, जबकि प्रो. निक ट्रेफेथेन (ऑक्सफोर्ड, 2013) का सूत्र 1.3 × वजन / ऊंचाई^2.5 का उपयोग करता है, जो ~169 सेमी पर समान रहता है और लंबे (>185 सेमी) या छोटे (<160 सेमी) वयस्कों में स्केल का पूर्वाग्रह कम करता है।',
        limitationsTitle: '3D विज़ुअलाइज़र की सीमाएं और WHO मानक',
        limitationsText: 'इंटरएक्टिव 3D अवतार केवल ऊंचाई और वजन से गणितीय शारीरिक अनुपात दिखाता है, यह वास्तविक वसा या मांसपेशियों का स्कैन नहीं करता। आधिकारिक चिकित्सा श्रेणियां अभी भी 2D बीएमआई (kg/m²) पर आधारित हैं।',
        medicalNoticeTitle: 'शैक्षिक ज्यामितीय मॉडल सूचना',
        medicalNoticeText: 'ऑक्सफोर्ड 3D बीएमआई और ब्राउज़र अवतार केवल शैक्षिक दृश्य अनुमान हैं, न कि कोई चिकित्सकीय निदान।'
      }
    },
    bmi: {
      en: {
        domain: 'bmi',
        sectionTitle: 'BMI Results & Health Guide',
        sectionSubtitle: 'How to interpret your BMI score and understand its screening limits.',
        interpretationTitle: 'Clinical Score Interpretation',
        interpretationText: 'A BMI between 18.5 and 24.9 is considered a healthy weight for adults by the World Health Organization (WHO) and CDC. A BMI between 25.0 and 29.9 falls in the overweight range. A score of 30.0 or higher falls into the obesity category. These numbers are general screening guidelines used to track health trends in large populations.',
        limitationsTitle: 'Key Limitations of BMI',
        limitationsText: 'BMI uses only your height and weight. It does not measure body fat directly or separate muscle from fat. Athletes with high muscle mass may score in the overweight range even with low body fat. In contrast, older adults who have lost muscle may have a normal BMI despite having excess body fat.',
        medicalNoticeTitle: 'Health Screening Notice',
        medicalNoticeText: 'BMI is a quick screening tool, not a medical diagnosis. Talk to your doctor for a complete health checkup, including blood pressure, blood sugar, and cholesterol tests.'
      },
      es: {
        domain: 'bmi',
        sectionTitle: 'Interpretación de Resultados y Límites de Salud',
        sectionSubtitle: 'Cómo interpretar la puntuación obtenida y comprender los límites del cribado poblacional.',
        interpretationTitle: 'Interpretación Clínica del Resultado',
        interpretationText: 'Un Índice de Masa Corporal entre 18.5 y 24.9 kg/m² constituye el intervalo de referencia estándar para adultos según la Organización Mundial de la Salud (OMS) y los CDC. Los valores de 25.0 a 29.9 kg/m² indican sobrepeso, y ≥ 30.0 kg/m² definen obesidad. Estas clasificaciones son herramientas estadísticas de salud pública, no diagnósticos individuales.',
        limitationsTitle: 'Limitaciones Fisiológicas Clave',
        limitationsText: 'El IMC utiliza únicamente el peso y la estatura, sin diferenciar entre masa magra muscular, densidad ósea y tejido adiposo. Por este motivo, personas atléticas pueden registrar valores de sobrepeso con baja grasa corporal, mientras que adultos mayores con sarcopenia pueden tener un IMC normal pero un exceso de grasa visceral oculta.',
        medicalNoticeTitle: 'Aviso de Orientación en Salud',
        medicalNoticeText: 'Esta herramienta proporciona cálculos educativos preliminares. Para evaluar su estado de salud integral, consulte a un profesional médico colegiado que examine su presión arterial, perfil lipídico y glucemia en ayunas.'
      },
      fr: {
        domain: 'bmi',
        sectionTitle: 'Interprétation des Résultats et Limites de Santé',
        sectionSubtitle: 'Comment analyser votre résultat et appréhender les seuils de dépistage épidémiologique.',
        interpretationTitle: 'Interprétation Clinique du Score',
        interpretationText: 'Un Indice de Masse Corporelle compris entre 18,5 et 24,9 kg/m² correspond à la norme de référence pour la population adulte selon l’OMS et les CDC. Les valeurs de 25,0 à 29,9 kg/m² indiquent un surpoids et celles ≥ 30,0 kg/m² définissent l’obésité. Ces fourchettes constituent des repères statistiques et non un bilan métabolique personnalisé.',
        limitationsTitle: 'Limites Physiologiques Essentielles',
        limitationsText: 'L’IMC repose uniquement sur le ratio masse/taille sans distinguer le muscle du tissu adipeux ni de la masse osseuse. Ainsi, un sportif musclé peut être classé en surpoids avec un taux de graisse faible, tandis qu’une personne âgée souffrant de sarcopénie peut présenter un IMC normal malgré un excès de graisse viscérale.',
        medicalNoticeTitle: 'Avis de Dépistage Santé',
        medicalNoticeText: 'Ce calculateur offre une estimation éducative. Pour un examen complet de votre santé métabolique, consultez un médecin qualifié (bilan lipidique, glycémie à jeun et tension artérielle).'
      },
      de: {
        domain: 'bmi',
        sectionTitle: 'Ergebnisinterpretation & Gesundheitliche Grenzen',
        sectionSubtitle: 'So ordnen Sie Ihren berechneten Wert ein und verstehen die Grenzen des Screenings.',
        interpretationTitle: 'Klinische Interpretation des Ergebnisses',
        interpretationText: 'Ein Body-Mass-Index von 18,5 bis 24,9 kg/m² bildet den internationalen Referenzbereich für Erwachsene nach Vorgaben der WHO und der CDC. Werte zwischen 25,0 und 29,9 kg/m² gelten als Übergewicht, Werte ab 30,0 kg/m² als Adipositas. Diese Stufen dienen der epidemiologischen Früherkennung, nicht der individuellen Diagnose.',
        limitationsTitle: 'Wesentliche Physiologische Einschränkungen',
        limitationsText: 'Der BMI erfasst lediglich das Verhältnis von Körpergewicht zu Körpergröße, ohne Muskelmasse, Knochendichte oder Fettgewebe separat zu messen. Gut trainierte Personen fallen dadurch oft in die Kategorie Übergewicht, während ältere Menschen mit altersbedingtem Muskelabbau (Sarkopenie) trotz erhöhtem viszeralem Fett einen normalen BMI aufweisen können.',
        medicalNoticeTitle: 'Gesundheitlicher Screening-Hinweis',
        medicalNoticeText: 'Dieses Werkzeug dient ausschließlich der gesundheitlichen Orientierung. Für eine fundierte Diagnose wenden Sie sich an einen Arzt zur Kontrolle von Blutdruck, Nüchternblutzucker und Lipidprofil.'
      },
      ko: {
        domain: 'bmi',
        sectionTitle: '산출 결과 해석 및 보건학적 한계점',
        sectionSubtitle: '계산된 지표의 보건학적 의미와 집단 선별 검사의 한계점을 안내합니다.',
        interpretationTitle: '측정 결과의 임상적 해석',
        interpretationText: '세계보건기구(WHO)와 질병통제예방센터(CDC)에 따르면 성인의 표준 정상 BMI 범위는 18.5 ~ 24.9 kg/m²입니다. 25.0 ~ 29.9 kg/m²는 과체중, 30.0 kg/m² 이상은 비만으로 분류됩니다. 이 수치는 대중 보건 통계용 기준선이며 개인의 대사 건강 상태를 단독으로 확정하지 않습니다.',
        limitationsTitle: '주요 생리학적 한계점',
        limitationsText: 'BMI는 총 체중과 신장만을 연산하므로 근육량, 골밀도, 체지방의 구성을 구분하지 못합니다. 근육질 체형의 운동선수는 체지방이 낮아도 과체중으로 판정될 수 있으며, 노화로 인한 근감소증(Sarcopenia)이 있는 경우 내장지방이 많아도 정상 체중으로 나타날 수 있습니다.',
        medicalNoticeTitle: '건강 선별 안내',
        medicalNoticeText: '본 도구는 교육용 참고 수치만을 제공합니다. 정확한 건강 상태 평가는 전문의와 상담하여 혈압, 공복 혈당, 지질 수치 등을 종합적으로 확인해야 합니다.'
      },
      hi: {
        domain: 'bmi',
        sectionTitle: 'परिणाम व्याख्या एवं स्वास्थ्य सीमाएं',
        sectionSubtitle: 'अपने प्राप्त स्कोर का अर्थ समझें और जनसंख्या स्क्रीनिंग की सीमाओं को जानें।',
        interpretationTitle: 'स्कोर की नैदानिक व्याख्या',
        interpretationText: 'विश्व स्वास्थ्य संगठन (WHO) और सीडीसी के अनुसार वयस्कों के लिए 18.5 से 24.9 kg/m² सामान्य संदर्भ सीमा है। 25.0 से 29.9 kg/m² अधिक वजन और 30.0 या अधिक मोटापे को दर्शाता है। ये श्रेणियां सार्वजनिक स्वास्थ्य स्क्रीनिंग के लिए हैं, व्यक्तिगत नैदानिक पुष्टि के लिए नहीं।',
        limitationsTitle: 'प्रमुख शारीरिक सीमाएं',
        limitationsText: 'बीएमआई केवल ऊंचाई और कुल वजन पर आधारित है। यह मांसपेशियों और वसा के बीच अंतर नहीं कर सकता। मांसपेशियों वाले एथलीट कम वसा के बावजूद अधिक वजन की श्रेणी में आ सकते हैं, जबकि बुजुर्ग व्यक्ति मांसपेशियों की कमी (सार्कोपेनिया) के कारण सामान्य बीएमआई पर भी अतिरिक्त आंतरिक वसा रख सकते हैं।',
        medicalNoticeTitle: 'स्वास्थ्य स्क्रीनिंग सूचना',
        medicalNoticeText: 'यह कैलकुलेटर केवल शैक्षिक स्क्रीनिंग संदर्भ प्रदान करता है। व्यक्तिगत स्वास्थ्य मूल्यांकन के लिए पंजीकृत चिकित्सक से परामर्श करें और रक्तचाप, ब्लड शुगर तथा लिपिड प्रोफाइल की जांच कराएं।'
      }
    },
    indianRegional: {
      en: {
        domain: 'indianRegional',
        sectionTitle: 'Indian ICMR Cutoffs & Abdominal Risk Context',
        sectionSubtitle: 'Why Indian clinical consensus applies a 25.0 kg/m² obesity threshold and waist limits.',
        interpretationTitle: 'ICMR Consensus (2009) & South Asian Cardiometabolic Risk',
        interpretationText: 'Under the Indian Consensus Group guidelines (Misra et al., 2009), healthy BMI for Indian adults sits between 18.5 and 22.9 kg/m², overweight spans 23.0 to 24.9 kg/m², and obesity begins at 25.0 kg/m². Clinical studies in Indian populations document higher visceral fat, hepatic fat, and early insulin resistance despite smaller limb musculature.',
        limitationsTitle: 'Mandatory Waist & Diet Context in India',
        limitationsText: 'Because normal-BMI adults in India can still carry visceral abdominal fat, doctors pair BMI with waist size—flagging higher risk at 90 cm or above in Indian men and 80 cm or above in Indian women. Refined-grain diets and low physical activity can elevate central fat even when total body weight looks unremarkable.',
        medicalNoticeTitle: 'Indian Preventive Screening Guidance',
        medicalNoticeText: 'If your Indian BMI is 23.0 kg/m² or higher—or your waist reaches 90 cm (men) / 80 cm (women)—consider routine fasting glucose, HbA1c, blood pressure, and lipid screening with a physician.'
      },
      es: {
        domain: 'indianRegional',
        sectionTitle: 'Puntos de Corte ICMR para India y Riesgo Abdominal',
        sectionSubtitle: 'Por qué el consenso clínico indio aplica obesidad desde 25.0 kg/m² y control de cintura.',
        interpretationTitle: 'Consenso ICMR (2009) para Adultos Indios',
        interpretationText: 'Según el consenso indio (Misra et al., 2009), el rango saludable es 18.5–22.9 kg/m², sobrepeso 23.0–24.9 kg/m² y obesidad desde 25.0 kg/m² debido a la mayor grasa visceral abdominal en adultos del sur de Asia.',
        limitationsTitle: 'Control Obligatorio de Cintura',
        limitationsText: 'Además del IMC, las guías indias vigilan la circunferencia de cintura a partir de ≥ 90 cm en hombres y ≥ 80 cm en mujeres para detectar resistencia a la insulina temprana.',
        medicalNoticeTitle: 'Recomendación de Cribado Clínico',
        medicalNoticeText: 'Con un IMC ≥ 23.0 kg/m² en adultos indios, consulte con su médico controles de glucemia, HbA1c y perfil lipídico.'
      },
      fr: {
        domain: 'indianRegional',
        sectionTitle: 'Seuils Indiens ICMR et Risque Abdominal',
        sectionSubtitle: 'Pourquoi le consensus indien fixe l’obésité dès 25,0 kg/m² avec suivi du tour de taille.',
        interpretationTitle: 'Consensus ICMR (2009) pour l’Inde',
        interpretationText: 'Selon le consensus indien (Misra et al., 2009), la zone saine est 18,5–22,9 kg/m², le surpoids 23,0–24,9 kg/m² et l’obésité commence à 25,0 kg/m² en raison d’une adiposité viscérale plus précoce.',
        limitationsTitle: 'Tour de Taille Complémentaire',
        limitationsText: 'Le suivi associe le tour de taille (risque dès ≥ 90 cm chez l’homme et ≥ 80 cm chez la femme en Inde) afin de dépister l’insulinorésistance même à poids modéré.',
        medicalNoticeTitle: 'Suivi Préventif',
        medicalNoticeText: 'En cas d’IMC ≥ 23,0 kg/m², un bilan glycémique (HbA1c) et lipidique régulier est conseillé avec un médecin.'
      },
      de: {
        domain: 'indianRegional',
        sectionTitle: 'Indische ICMR-Grenzwerte & Bauchumfangskontrolle',
        sectionSubtitle: 'Warum indische Leitlinien Adipositas bereits ab 25,0 kg/m² einstufen.',
        interpretationTitle: 'ICMR-Konsens (2009) für indische Erwachsene',
        interpretationText: 'Nach dem indischen Konsens (Misra et al., 2009) liegt Normalgewicht bei 18,5–22,9 kg/m², Übergewicht bei 23,0–24,9 kg/m² und Adipositas ab 25,0 kg/m² wegen erhöhter viszeraler Fettverteilung.',
        limitationsTitle: 'Ergänzende Taillenmessung',
        limitationsText: 'Ergänzend wird der Taillenumfang kontrolliert (erhöhtes Risiko ab ≥ 90 cm bei Männern, ≥ 80 cm bei Frauen), um metabolische Risiken frühzeitig zu erkennen.',
        medicalNoticeTitle: 'Medizinischer Vorsorgehinweis',
        medicalNoticeText: 'Ab einem BMI von 23,0 kg/m² empfiehlt sich eine ärztliche Kontrolle von Blutzucker, HbA1c und Blutfetten.'
      },
      ko: {
        domain: 'indianRegional',
        sectionTitle: '인도 ICMR 기준치 및 복부 비만 관리',
        sectionSubtitle: '인도 합의 지침이 비만 기준을 25.0 kg/m²로 낮추고 허리둘레를 병행하는 이유.',
        interpretationTitle: '인도 ICMR 합의 기준 (Misra et al., 2009)',
        interpretationText: '인도 의학계 합의 기준에 따라 정상 범위는 18.5~22.9 kg/m², 과체중은 23.0~24.9 kg/m², 비만은 25.0 kg/m² 이상으로 정의되어 남아시아인의 조기 내장지방 축적을 반영합니다.',
        limitationsTitle: '허리둘레 병행 측정 필요성',
        limitationsText: '정상 BMI라도 복부 비만이 동반될 수 있으므로 남성 90cm, 여성 80cm 이상의 허리둘레 기준을 함께 확인해야 합니다.',
        medicalNoticeTitle: '예방적 건강 검진 권고',
        medicalNoticeText: 'BMI 23.0 kg/m² 이상이거나 허리둘레 기준을 초과하는 경우 공복 혈당 및 HbA1c 검사를 권장합니다.'
      },
      hi: {
        domain: 'indianRegional',
        sectionTitle: 'भारतीय ICMR मानक और पेट की चर्बी का जोखिम',
        sectionSubtitle: 'भारत में 25.0 kg/m² पर मोटापा श्रेणी और कमर माप की जांच क्यों जरूरी है।',
        interpretationTitle: 'ICMR और भारतीय आम सहमति दिशानिर्देश (2009)',
        interpretationText: 'भारतीय आम सहमति (मिश्रा व अन्य, 2009) के अनुसार भारतीय वयस्कों में 18.5–22.9 kg/m² सामान्य, 23.0–24.9 kg/m² ओवरवेट और 25.0 kg/m² से अधिक मोटापा माना जाता है, क्योंकि भारतीय आबादी में कम वजन पर भी पेट के भीतर चर्बी अधिक जमा होती है।',
        limitationsTitle: 'कमर के घेरे की जांच क्यों जरूरी है?',
        limitationsText: 'सामान्य बीएमआई होने पर भी भारतीय वयस्कों में पेट की चर्बी हो सकती है। इसलिए पुरुषों में 90 सेमी और महिलाओं में 80 सेमी या उससे अधिक कमर होने पर स्वास्थ्य जांच करानी चाहिए।',
        medicalNoticeTitle: 'चिकित्सीय जांच सलाह',
        medicalNoticeText: 'यदि आपका बीएमआई 23.0 kg/m² या कमर 90/80 सेमी से अधिक है, तो डॉक्टर से फास्टिंग शुगर, HbA1c और लिपिड जांच कराएं।'
      }
    },
    regional: {
      en: {
        domain: 'regional',
        sectionTitle: 'WHO Asian Action Points & Multi-Country Context',
        sectionSubtitle: 'How WHO public-health triggers (23.0 and 27.5) guide screening across East and Southeast Asia.',
        interpretationTitle: 'WHO Expert Consultation Continuum (Lancet 2004)',
        interpretationText: 'The 2004 WHO Expert Consultation preserved 18.5–24.9 kg/m² as the universal international reference while introducing stepped Asian public-health action triggers at 23.0 kg/m² (moderate risk) and 27.5 kg/m² (high risk). Country-level epidemiology across East Asia applies similar shifts, such as the Working Group on Obesity in China (Zhou, 2002) using 24.0 kg/m² (overweight) and 28.0 kg/m² (obesity).',
        limitationsTitle: 'Public-Health Triggers vs. Body-Build Diversity',
        limitationsText: 'Because Asia spans distinct populations from East Asia to Southeast Asia and the Indian Subcontinent, no single cutoff fits every country identically. Adults evaluating abdominal risk can also check waist-to-height ratio (using the Ashwell & Gibson < 0.50 screening boundary) rather than relying on total weight alone.',
        medicalNoticeTitle: 'Pan-Asian Cardiometabolic Screening Notice',
        medicalNoticeText: 'Regional action triggers indicate earlier lifestyle follow-up rather than an automatic clinical diagnosis. Pair scores above 23.0 kg/m² with blood glucose, lipid, and blood pressure checkups.'
      },
      es: {
        domain: 'regional',
        sectionTitle: 'Puntos de Acción Regionales y Especificidad Poblacional',
        sectionSubtitle: 'Diferenciación entre la clasificación internacional de la OMS y los umbrales de intervención regional.',
        interpretationTitle: 'Puntos de Acción de la OMS (2004) y Normas ICMR (2009)',
        interpretationText: 'La evidencia demuestra que los adultos asiáticos e indios presentan mayor riesgo de diabetes tipo 2 e hipertensión con valores de IMC menores. La consulta de expertos de la OMS (2004) estableció 23.0 kg/m² (riesgo incrementado) y 27.5 kg/m² (alto riesgo) como puntos de acción para políticas de salud pública, manteniendo 18.5–24.9 kg/m² como referencia global. Para India, el consenso del ICMR fija el rango saludable en 18.5–22.9 kg/m².',
        limitationsTitle: 'Umbrales de Intervención frente a Diagnóstico Clínico',
        limitationsText: 'Los puntos de acción son desencadenantes de salud pública para iniciar intervenciones preventivas, no etiquetas diagnósticas universales. Debido al fenotipo de grasa visceral acumulada (TOFI), el IMC debe complementarse con la circunferencia de cintura (riesgo a partir de ≥ 90 cm en hombres y ≥ 80 cm en mujeres).',
        medicalNoticeTitle: 'Recomendación de Cribado Clínico',
        medicalNoticeText: 'Tener un IMC de 18.5–22.9 kg/m² es una referencia orientativa y no sustituye la evaluación médica periódica de glucosa basal, colesterol y presión arterial.'
      },
      fr: {
        domain: 'regional',
        sectionTitle: 'Points d’Action Régionaux et Spécificités de Population',
        sectionSubtitle: 'Distinction entre la classification globale OMS et les seuils d’intervention régionaux.',
        interpretationTitle: 'Points d’Action OMS Asie (2004) et Consensus ICMR (2009)',
        interpretationText: 'Les recherches confirment que les risques cardiométaboliques apparaissent à un IMC plus bas chez les adultes asiatiques. La consultation d’experts de l’OMS (Lancet 2004) a identifié les seuils d’action de 23,0 kg/m² (risque accru) et 27,5 kg/m² (haut risque) pour guider les politiques nationales, tout en conservant 18,5–24,9 kg/m² comme norme mondiale. L’ICMR recommande une plage de 18,5–22,9 kg/m² pour l’Inde.',
        limitationsTitle: 'Seuils d’Alerte de Santé Publique vs Diagnostic Médical',
        limitationsText: 'Ces points d’action sont des indicateurs statistiques de prévention et non des diagnostics médicaux infaillibles. En raison d’une adiposité viscérale accrue à poids égal (phénotype TOFI), le tour de taille doit être mesuré en complément (risque dès ≥ 90 cm pour les hommes, ≥ 80 cm pour les femmes).',
        medicalNoticeTitle: 'Conseil de Bilan Médical',
        medicalNoticeText: 'Une valeur d’IMC située entre 18,5 et 22,9 kg/m² ne dispense pas d’un suivi médical régulier comprenant la mesure de la glycémie à jeun, de l’HbA1c et du bilan lipidique.'
      },
      de: {
        domain: 'regional',
        sectionTitle: 'Regionale Aktionspunkte & Populationsspezifische Einordnung',
        sectionSubtitle: 'Unterscheidung zwischen internationalem WHO-Standard und regionalen Interventionsschwellen.',
        interpretationTitle: 'WHO-Asien-Aktionspunkte (2004) & ICMR-Leitlinien (2009)',
        interpretationText: 'Studien belegen, dass asiatische Erwachsene bereits bei niedrigerem BMI erhöhte Risiken für Typ-2-Diabetes aufweisen. Die WHO-Expertenkonsultation (Lancet 2004) definierte 23,0 kg/m² (erhöhtes Risiko) und 27,5 kg/m² (hohes Risiko) als Aktionsschwellen für nationale Gesundheitsprogramme, behielt jedoch 18,5–24,9 kg/m² als weltweiten Standard bei. Das ICMR empfiehlt für Indien 18,5–22,9 kg/m².',
        limitationsTitle: 'Präventive Interventionsschwellen vs. Individuelle Diagnose',
        limitationsText: 'Aktionspunkte sind bevölkerungsbezogene Schwellenwerte zur frühzeitigen Lebensstilberatung und keine universellen klinischen Diagnosen. Wegen des häufigen Auftretens von vermehrtem viszeralem Bauchfett (TOFI-Phänotyp) sollte stets der Taillenumfang hinzugezogen werden (erhöht ab ≥ 90 cm bei Männern, ≥ 80 cm bei Frauen).',
        medicalNoticeTitle: 'Kardiometabolische Vorsorgeempfehlung',
        medicalNoticeText: 'Ein BMI von 18,5–22,9 kg/m² ist ein nützlicher Orientierungswert, schließt jedoch kardiometabolische Risiken nicht aus. Regelmäßige ärztliche Kontrollen von Blutzucker, HbA1c und Blutfettwerten bleiben unerlässlich.'
      },
      ko: {
        domain: 'regional',
        sectionTitle: '지역별 실행 분별점 및 인구 집단 특이성',
        sectionSubtitle: '국제 WHO 표준 분류와 지역별 공중보건 조기 개입 기준을 구별하여 설명합니다.',
        interpretationTitle: 'WHO 아시아 실행 분별점 (2004) 및 ICMR 가이드라인 (2009)',
        interpretationText: '아시아 성인은 서양인에 비해 상대적으로 낮은 BMI 수준에서도 인슐린 저항성 및 제2형 당뇨병 위험이 조기에 증가합니다. WHO 전문가 자문회의(Lancet 2004)는 국제 표준(18.5~24.9)을 유지하면서도 국가별 보건 개입을 위한 실행 분별점으로 23.0 kg/m²(위험 증가) 및 27.5 kg/m²(고위험)를 제시했습니다. 인도 ICMR 합의 지침은 18.5~22.9 kg/m²를 정상 기준으로 권고합니다.',
        limitationsTitle: '공중보건 조기 경고 기준 vs 개인 의학 진단',
        limitationsText: '이 분별점은 조기 식습관 개선과 검진을 촉진하기 위한 보건 행정상 기준선이며 단독 의학적 진단명이 아닙니다. 체중 대비 복부 내장 지방이 높은 체형 특성(마른 비만)을 반영하므로 허리둘레(남성 90cm 이상, 여성 80cm 이상 주의)를 함께 종합 판단해야 합니다.',
        medicalNoticeTitle: '심대사 정밀 검진 권고',
        medicalNoticeText: '지역 기준 18.5 ~ 22.9 kg/m² 범위 내에 있더라도 공복 혈당, 당화혈색소(HbA1c), 혈중 지질 등의 정기 혈액 검사를 통한 정밀 평가를 권장합니다.'
      },
      hi: {
        domain: 'regional',
        sectionTitle: 'क्षेत्रीय एक्शन पॉइंट एवं जनसंख्या विशिष्टता',
        sectionSubtitle: 'अंतरराष्ट्रीय डब्ल्यूएचओ वर्गीकरण और क्षेत्रीय सार्वजनिक स्वास्थ्य हस्तक्षेप बिंदुओं का अंतर।',
        interpretationTitle: 'डब्ल्यूएचओ एशियाई एक्शन पॉइंट (2004) और आईसीएमआर मानक (2009)',
        interpretationText: 'अध्ययनों से सिद्ध हुआ है कि एशियाई वयस्कों में कम बीएमआई स्तर पर भी मधुमेह और हृदय रोग का खतरा बढ़ जाता है। डब्ल्यूएचओ विशेषज्ञ परामर्श (2004) ने 23.0 kg/m² (बढ़ा हुआ जोखिम) और 27.5 kg/m² (उच्च जोखिम) को सार्वजनिक स्वास्थ्य नीतियों के लिए एक्शन पॉइंट माना, जबकि अंतरराष्ट्रीय मानक 18.5–24.9 बना रहा। भारतीयों के लिए आईसीएमआर 18.5–22.9 kg/m² को सामान्य वजन मानता है।',
        limitationsTitle: 'जनसंख्या एक्शन पॉइंट बनाम व्यक्तिगत निदान',
        limitationsText: 'ये एक्शन पॉइंट जीवनशैली में समय रहते सुधार के लिए बनाए गए सार्वजनिक स्वास्थ्य संकेत हैं, सार्वभौमिक नैदानिक लेबल नहीं। आंतरिक पेट की चर्बी (थिन-फैट फेनोटाइप) के कारण बीएमआई के साथ कमर की माप (पुरुष ≥ 90 सेमी, महिला ≥ 80 सेमी) की जांच भी आवश्यक है।',
        medicalNoticeTitle: 'नैदानिक जांच परामर्श',
        medicalNoticeText: '18.5 से 22.9 kg/m² का बीएमआई स्कोर एक शैक्षिक संदर्भ है। सटीक स्वास्थ्य स्थिति के लिए डॉक्टर से रक्तचाप, ब्लड शुगर और लिपिड प्रोफाइल की नियमित जांच कराएं।'
      }
    },
    calorieDeficit: {
      en: {
        domain: 'calorieDeficit',
        sectionTitle: 'Goal Calorie Deficits & Dynamic Weight Loss',
        sectionSubtitle: 'Why daily calorie targets adjust dynamically as weight drops.',
        interpretationTitle: 'Dynamic NIH Energy Modeling vs. Static 3,500 kcal Estimates',
        interpretationText: 'Traditional dieting assumed cutting 3,500 kcal always removes exactly one pound forever. Research by Dr. Kevin Hall at the National Institutes of Health (NIH) shows that as scale weight falls, both resting burn and movement cost drop gently—meaning fat loss tapers unless targets are reviewed every 5 to 7 kg lost. Choosing a 300 to 500 kcal deficit paired with resistance training and adequate protein helps protect lean muscle.',
        limitationsTitle: 'Individual Energy Floors & Planned Diet Breaks',
        limitationsText: 'Minimum safe calorie intake varies substantially with body size, lean mass, and daily activity rather than a single universal number, though public-health summaries commonly caution against dropping below roughly 1,200 kcal/day (women) or 1,500 kcal/day (men) outside medical supervision due to protein and micronutrient shortfalls. Planned 1-to-2-week breaks at estimated maintenance may help ease psychological diet fatigue for some people, though clinical trials show mixed outcomes on total fat loss or resting metabolism compared with continuous dieting.',
        medicalNoticeTitle: 'Calorie Target Safety Notice',
        medicalNoticeText: 'These meal goals are educational starting points for healthy adults. Consult a physician or registered dietitian before attempting rapid weight loss or very-low-calorie plans.'
      },
      es: {
        domain: 'calorieDeficit',
        sectionTitle: 'Fisiología del Déficit Calórico y Pérdida de Grasa',
        sectionSubtitle: 'Balance energético dinámico, termogénesis adaptativa y ritmo gradual de pérdida.',
        interpretationTitle: 'La Regla de 3,500 kcal vs. el Modelo Dinámico de Kevin Hall',
        interpretationText: 'La dietética tradicional se basó en la regla de Wishnofsky, asumiendo que un déficit acumulado de 3,500 kcal genera invariablemente 0.45 kg (1 lb) de pérdida de grasa de forma lineal. No obstante, los modelos dinámicos del NIH dirigidos por el Dr. Kevin Hall demuestran que el metabolismo humano es adaptable. A medida que disminuye el peso corporal, el gasto basal y la actividad involuntaria (NEAT) descienden (termogénesis adaptativa). Como guía orientativa e ilustrativa, con frecuencia se plantea un déficit del 15% al 25% respecto al TDEE (300 a 500 kcal/día) para una pérdida gradual de peso. Combinado con entrenamiento de fuerza y suficiente proteína, un déficit moderado puede ayudar a atenuar el ritmo de pérdida de masa magra en comparación con restricciones más severas, si bien no evita totalmente la pérdida muscular.',
        limitationsTitle: 'Termogénesis Adaptativa, Desviación en el Registro y Retención Muscular',
        limitationsText: 'Las estimaciones matemáticas asumen un cumplimiento exacto. En la práctica diaria, calorías ocultas en aderezos y la retención hídrica por cortisol o sodio pueden disimular la pérdida de grasa en la báscula durante semanas. Las restricciones extremas (>1,000 kcal/día) provocan catabolismo muscular. Proteja su masa libre de grasa combinando el déficit con entrenamiento de fuerza y consumo óptimo de proteína (1.6 a 2.2 g/kg).',
        medicalNoticeTitle: 'Rangos de Referencia del NHLBI y Precaución Nutricional',
        medicalNoticeText: 'Las directrices clínicas del NHLBI (1998) describieron rangos de referencia históricos para dietas bajas en calorías estructuradas (típicamente 1,000 a 1,200 kcal/día en mujeres y 1,200 a 1,500 kcal/día en hombres) orientados a facilitar la pérdida gradual de peso preservando la suficiencia nutricional. Estos rangos constituyen parámetros de referencia clínica y no mínimos universales ni garantías de seguridad. A diferencia de las LCD, las dietas muy bajas en calorías (VLCD, definidas clínicamente como menos de 800 kcal/día) son intervenciones especializadas que requieren supervisión médica específica. Personas con antecedentes de trastornos alimentarios o patologías deben consultar a un profesional sanitario cualificado.'
      },
      fr: {
        domain: 'calorieDeficit',
        sectionTitle: 'Physiologie du Déficit Calorique et Perte de Masse Grasse',
        sectionSubtitle: 'Bilan énergétique dynamique, thermogenèse adaptative et gestion du rythme.',
        interpretationTitle: 'La Règle des 3 500 kcal vs Modèle Dynamique de Kevin Hall',
        interpretationText: 'La diététique conventionnelle s’est longtemps appuyée sur la règle de Wishnofsky, affirmant qu’un déficit de 3 500 kcal induisait la perte linéaire de 0,45 kg de graisse. Or, les recherches biomathématiques du NIH menées par le Dr Kevin Hall prouvent que l’organisme s’adapte dynamiquement. Avec la réduction pondérale, le métabolisme de repos et la dépense spontanée hors sport (NEAT) diminuent (thermogenèse adaptative). À titre de repère indicatif et illustratif, un déficit énergétique de l\'ordre de 15 % à 25 % sous la DEJ (300 à 500 kcal/jour) est couramment évoqué pour une perte pondérale progressive. Associé à un apport protéique adéquat et à des exercices de résistance réguliers, un déficit modéré peut contribuer à limiter la dégradation de la masse maigre par rapport à des restrictions sévères, sans toutefois éliminer totalement la perte musculaire.',
        limitationsTitle: 'Thermogenèse Adaptative, Marge d’Erreur et Préservation Musculaire',
        limitationsText: 'Les prévisions supposent une traçabilité alimentaire infaillible. En réalité, les matières grasses invisibles et la rétention d’eau réactionnelle (cortisol) peuvent masquer l’évolution sur la balance pendant plusieurs semaines. Les restrictions agressives (> 1 000 kcal/jour) majorent la dégradation musculaire. Associez obligatoirement le déficit à des exercices de musculation et une ration protéique renforcée (1,6 à 2,2 g/kg).',
        medicalNoticeTitle: 'Repères des Lignes Directrices du NHLBI et Précautions Médicales',
        medicalNoticeText: 'Les lignes directrices cliniques du NHLBI (1998) ont décrit des plages de référence historiques pour les régimes hypocaloriques structurés (typiquement 1 000 à 1 200 kcal/jour pour les femmes et 1 200 à 1 500 kcal/jour pour les hommes) afin de favoriser une perte de poids progressive tout en maintenant des apports nutritionnels adéquats. Ces plages constituent des paramètres de référence indicatifs et non des minima universels ou des garanties de sécurité. Distinctement, les régimes très basses calories (VLCD, définis cliniquement comme inférieurs à 800 kcal/jour) constituent des interventions spécialisées qui exigent impérativement un encadrement médical. Toute personne ayant des antécédents de troubles alimentaires doit consulter un professionnel de santé.'
      },
      de: {
        domain: 'calorieDeficit',
        sectionTitle: 'Physiologie des Kaloriendefizits & Fettabbau-Leitfaden',
        sectionSubtitle: 'Dynamische Energiebilanz, adaptive Thermogenese und schrittweise Reduktion.',
        interpretationTitle: 'Die 3.500-kcal-Regel vs. Dynamisches Stoffwechselmodell nach Kevin Hall',
        interpretationText: 'Die traditionelle Ernährungslehre postulierte nach der Wishnofsky-Regel, dass 3.500 kcal Einsparung exakt 0,45 kg Fettabbau bewirken. Computermodelle des NIH unter Leitung von Dr. Kevin Hall widerlegen jedoch eine starre Linearität: Bei Gewichtsverlust sinken Ruheumsatz und die unbewusste Alltagsbewegung (NEAT) automatisch ab (adaptive Thermogenese). Als allgemeine illustrative Orientierung wird für eine schrittweise Gewichtsreduktion häufig ein Energiedefizit von etwa 15 % bis 25 % unterhalb des Gesamtenergiebedarfs (300 bis 500 kcal/Tag) herangezogen. In Kombination mit gezieltem Krafttraining und ausreichender Proteinzufuhr kann ein moderates Defizit dazu beitragen, den Abbau fettfreier Masse im Vergleich zu drastischer Kalorienrestriktion abzumildern, wenngleich es einen Muskelverlust nicht völlig ausschließen kann.',
        limitationsTitle: 'Adaptive Thermogenese, Tracking-Toleranzen & Muskelschutz',
        limitationsText: 'Modellrechnungen setzen eine lückenlose Nährwertprotokollierung voraus. Versteckte Fette und stressbedingte Wassereinlagerungen (Cortisol) täuschen auf der Waage häufig wochenlange Plateaus vor. Ein Übermaß an Kalorienrestriktion (>1.000 kcal/Tag) forciert den Verlust von Muskelsubstanz. Um fettfreie Masse zu sichern, muss jedes Energiedefizit von Krafttraining und einer gezielten Proteinzufuhr (1,6 bis 2,2 g/kg) begleitet werden.',
        medicalNoticeTitle: 'NHLBI-Leitlinien-Referenzbereiche & Medizinische Hinweise',
        medicalNoticeText: 'Die klinischen Leitlinien des NHLBI (1998) beschrieben historische Referenzbereiche für strukturierte kalorienarme Diäten (LCD, typischerweise 1.000 bis 1.200 kcal/Tag für Frauen und 1.200 bis 1.500 kcal/Tag für Männer), um eine schrittweise Gewichtsreduktion bei gleichzeitiger Nährstoffabdeckung zu unterstützen. Diese Richtwerte stellen klinische Referenzparameter dar und keine universellen Mindestmengen oder Sicherheitsgarantien. Im Unterschied dazu stellen sehr kalorienarme Diäten (VLCD, klinisch definiert als unter 800 kcal/Tag) spezialisierte Interventionen dar, die zwingend einer spezifischen ärztlichen Aufsicht bedürfen. Personen mit Vorerkrankungen oder Essstörungen sollten vor einer Kalorienrestriktion medizinisches Fachpersonal konsultieren.'
      },
      ko: {
        domain: 'calorieDeficit',
        sectionTitle: '칼로리 적자 대사 생리학 및 체지방 감량 가이드',
        sectionSubtitle: '동적 에너지 균형, 적응형 열발생(대사 저하), 점진적 감량 기준.',
        interpretationTitle: '전통적 3,500 kcal 법칙 대 케빈 홀(NIH) 동적 대사 모델',
        interpretationText: '전통적인 칼로리 이론은 3,500 kcal 적자가 누적되면 정확히 1파운드(0.45 kg)의 지방이 감량된다고 보았습니다. 그러나 미국 국립보건원(NIH) 케빈 홀 박사의 수학적 대사 모델에 따르면 체중이 감소함에 따라 인체는 기초대사량과 비운동성 활동 열발생(NEAT)을 무의식적으로 낮추는 적응형 열발생을 일으킵니다. 일반적인 예시적 지침으로서 점진적인 체중 감량을 위해 유지 칼로리(TDEE) 대비 약 15~25% 수준의 절제된 에너지 적자(하루 300~500 kcal)가 자주 논의됩니다. 규칙적인 저항성 근력 운동 및 충분한 단백질 섭취가 동반될 경우, 이러한 절제된 적자는 극단적인 절식에 비해 제지방 근육 조직의 손실 속도를 완화하는 데 도움을 줄 수 있으나 근손실을 완전히 차단하는 것은 아닙니다.',
        limitationsTitle: '적응형 대사 저하, 식단 기록 오차 및 근육량 보존 전략',
        limitationsText: '이론상 수치는 완벽한 식단 준수를 전제합니다. 실제로는 조리유 누락 및 나트륨·코르티솔 분비에 따른 수분 저류로 인해 2~3주간 체중계 눈금이 정체될 수 있습니다. 하루 1,000 kcal 이상의 극단적 결핍은 심각한 근손실을 유발하므로, 반드시 규칙적인 저항성 근력 운동과 충분한 단백질 섭취(1.6~2.2 g/kg)를 병행해야 합니다.',
        medicalNoticeTitle: 'NHLBI 가이드라인 참고 범위 및 영양 주의사항',
        medicalNoticeText: '미국 국립심폐혈액연구소(NHLBI 1998 임상 가이드라인)는 영양적 적절성을 유지하면서 점진적인 감량을 도모하기 위한 구조화된 저열량 식단(LCD)의 역사적 참고 범위(통상 성인 여성 1,000~1,200 kcal/일, 성인 남성 1,200~1,500 kcal/일)를 제시했습니다. 이러한 가이드라인 수치는 임상적 참고 지표이며 보편적인 안전 하한선이나 안전 보증이 아닙니다. LCD와 구별되는 초저열량 식단(VLCD, 임상적으로 하루 800 kcal 미만으로 정의됨)은 전문 의료진의 엄격한 감독이 구체적으로 요구되는 특수 요법입니다. 섭식장애 병력자, 임산부 또는 기저 질환자는 에너지 제한 전 전문의 또는 임상영양사와 상의해야 합니다.'
      },
      hi: {
        domain: 'calorieDeficit',
        sectionTitle: 'कैलोरी घाटा शरीर विज्ञान एवं वसा हानि गाइड',
        sectionSubtitle: 'गतिशील ऊर्जा संतुलन, अनुकूलक थर्मोजेनेसिस और क्रमिक वसा हानि दरें।',
        interpretationTitle: 'पारंपरिक 3,500 कैलोरी नियम बनाम केविन हॉल गतिशील चयापचय मॉडल',
        interpretationText: 'पारंपरिक पोषण विज्ञान विशोनोफ़्स्की नियम पर निर्भर था, जिसके अनुसार 3,500 कैलोरी का कुल घाटा सीधे 1 पाउंड (0.45 किग्रा) वसा कम करता है। हालांकि, अमेरिकी स्वास्थ्य संस्थान (NIH) के डॉ. केविन हॉल के गतिशील गणितीय मॉडल दर्शाते हैं कि वजन घटने के साथ शरीर का बेसल चयापचय और गैर-व्यायाम गतिविधि व्यय (NEAT) स्वाभाविक रूप से धीमा हो जाता है (अनुकूलक थर्मोजेनेसिस)। सामान्य उदाहरणार्थ मार्गदर्शन के रूप में, क्रमिक वजन घटाने के लिए मेंटेनेंस टीडीईई से लगभग 15% से 25% (300 से 500 कैलोरी/दिन) के मध्यम घाटे पर अक्सर विचार किया जाता है। नियमित स्ट्रेंथ ट्रेनिंग और पर्याप्त प्रोटीन सेवन के साथ, मध्यम घाटा गंभीर प्रतिबंध की तुलना में मांसपेशियों के नुकसान की गति को धीमा करने में मदद कर सकता है, हालांकि यह मांसपेशियों के नुकसान को पूरी तरह समाप्त नहीं करता है।',
        limitationsTitle: 'अनुकूलक थर्मोजेनेसिस, ट्रैकिंग भिन्नता और मांसपेशियों की सुरक्षा',
        limitationsText: 'गणना किए गए लक्ष्य सटीक आहार ट्रैकिंग पर निर्भर करते हैं। वास्तविक जीवन में खाना पकाने के तेल या सोडियम और तनाव (कोर्टिसोल) के कारण पानी रुकने से वजन में बदलाव 2 से 3 सप्ताह तक छिप सकता है। प्रतिदिन 1,000 से अधिक कैलोरी का अत्यधिक घाटा मांसपेशियों के नुकसान का कारण बनता है। मांसपेशियों की सुरक्षा के लिए घाटे के साथ स्ट्रेंth ट्रेनिंग और पर्याप्त प्रोटीन (1.6 से 2.2 ग्राम/किग्रा) का सेवन अनिवार्य है।',
        medicalNoticeTitle: 'NHLBI दिशानिर्देश संदर्भ सीमाएं एवं पोषण संबंधी सावधानी',
        medicalNoticeText: 'राष्ट्रीय हृदय, फेफड़े और रक्त संस्थान (NHLBI 1998 नैदानिक दिशानिर्देश) ने संरचित कम-कैलोरी आहार (LCD) के लिए ऐतिहासिक संदर्भ सीमाएं (आमतौर पर महिलाओं हेतु 1,000 से 1,200 और पुरुषों हेतु 1,200 से 1,500 kcal/दिन) बताई हैं, ताकि पोषण संबंधी पर्याप्तता बनाए रखते हुए क्रमिक वजन घटाया जा सके। ये दिशानिर्देश सीमाएं नैदानिक संदर्भ बिंदु हैं, कोई सार्वभौमिक न्यूनतम सीमा या सुरक्षा गारंटी नहीं। LCD से भिन्न, अत्यधिक कम-कैलोरी आहार (VLCD, नैदानिक रूप से 800 kcal/दिन से कम) विशेष हस्तक्षेप हैं जिनके लिए चिकित्सकीय देखरेख अनिवार्य रूप से आवश्यक होती है। किसी भी चिकित्सीय स्थिति वाले व्यक्तियों को आहार शुरू करने से पहले डॉक्टर से परामर्श लेना चाहिए।'
      }
    },
    lbm: {
      en: {
        domain: 'lbm',
        sectionTitle: 'Lean Body Mass (LBM) & Fat-Free Tissue Guide',
        sectionSubtitle: 'Boer, James, and Hume predictive equations, metabolic rate, and muscle tracking.',
        interpretationTitle: 'What is Lean Body Mass & Why Does it Drive Metabolism?',
        interpretationText: 'Lean Body Mass (LBM) is your total body weight minus storage fat. It includes muscle, bones, organs, and water. Muscle tissue burns energy all day, even when you rest. It also helps your body clear blood sugar after meals. Keeping your muscle while losing fat helps you stay strong, healthy, and energized.',
        limitationsTitle: 'Formulas, Body Frames & Hydration Changes',
        limitationsText: 'Formulas estimate lean mass from your height and weight. They cannot measure heavy bones or high muscle from sports. Daily water shifts and salt intake also change scale readings. Body scans like DEXA offer the most exact measure of your muscle. Use formula numbers as helpful trends over time.',
        medicalNoticeTitle: 'Clinical Evaluation & Muscle Health Notice',
        medicalNoticeText: 'These estimates help with fitness goals. Talk to your doctor or sports coach for formal health tests.'
      },
      es: {
        domain: 'lbm',
        sectionTitle: 'Guía de Masa Corporal Magra (LBM) y Tejido Libre de Grasa',
        sectionSubtitle: 'Ecuaciones predictivas de Boer, James y Hume, gasto metabólico y control muscular.',
        interpretationTitle: '¿Qué es la Masa Corporal Magra y Por Qué Impulsa el Metabolismo?',
        interpretationText: 'La Masa Corporal Magra (LBM), o Masa Libre de Grasa (FFM), representa el peso corporal total tras restar el tejido adiposo de reserva. Incluye masa muscular esquelética, contenido mineral óseo, órganos vitales y agua corporal. Mientras que el IMC estándar trata todos los kilogramos de peso por igual, el LBM es el principal motor biológico de la Tasa Metabólica Basal (TMB). Monitorizar el LBM en fases de déficit calórico confirma que la pérdida de peso proviene de grasa subcutánea y visceral y no de la masa muscular.',
        limitationsTitle: 'Fórmulas de Boer, James y Hume y Fluctuaciones de Hidratación',
        limitationsText: 'Las ecuaciones antropométricas (Boer 1984, James 1976, Hume 1966) estiman el LBM mediante regresiones estadísticas basadas en altura, peso y sexo. Si bien son prácticas y accesibles, pueden subestimar la masa muscular en culturistas con gran hipertrofia o complexión ósea muy densa. Además, fluctuaciones en la hidratación o depleción de glucógeno alteran temporalmente los resultados. Evalúe sus datos siempre en ayunas y a la misma hora.',
        medicalNoticeTitle: 'Aviso sobre Evaluación Clínica y Detección de Sarcopenia',
        medicalNoticeText: 'Los valores de LBM ofrecen una estimación orientativa para fitness y acondicionamiento. Para diagnósticos clínicos de sarcopenia o desnutrición proteica, los profesionales sanitarios emplean densitometría DEXA, espectroscopía de bioimpedancia o resonancia magnética.'
      },
      fr: {
        domain: 'lbm',
        sectionTitle: 'Guide de la Masse Corporelle Maigre (LBM) et Tissu Aqueux',
        sectionSubtitle: 'Équations de Boer, James et Hume, dépense métabolique et suivi musculaire.',
        interpretationTitle: 'Qu’est-ce que la Masse Maigre et Pourquoi Stimule-t-elle le Métabolisme ?',
        interpretationText: 'La Masse Corporelle Maigre (LBM), ou Masse Non Grasse (FFM), désigne la masse totale du corps déduction faite des réserves de tissu adipeux. Elle englobe les muscles squelettiques, la charpente minérale osseuse, les organes vitaux et l’eau corporelle. Contrairement à l’IMC qui assimile tous les kilos sans distinction, la masse maigre constitue le principal moteur du métabolisme de base (MB). Le suivi du LBM permet de vérifier qu\'une perte de poids résulte bien d\'un déstockage lipidique et non d\'une fonte musculaire délétère.',
        limitationsTitle: 'Équations de Boer, James et Hume et Fluctuations Hydriques',
        limitationsText: 'Les équations prédictives (Boer 1984, James 1976, Hume 1966) estiment la masse maigre à partir de régressions statistiques combinant taille, poids et profil biologique. Très accessibles, elles peuvent sous-estimer la masse maigre chez les athlètes très musclés. De plus, la déshydratation temporaire ou la déplétion en glycogène influencent le volume hydrique et faussent temporairement le calcul mathématique. Effectuez vos pesées de contrôle le matin à jeun.',
        medicalNoticeTitle: 'Avis Médical et Dépistage de la Sarcopénie',
        medicalNoticeText: 'Les estimations de LBM ont une vocation éducative et sportive. Pour le diagnostic clinique de sarcopénie ou de dénutrition, les praticiens de santé ont recours à l\'ostéodensitométrie DEXA, à la bio-impédancemétrie médicale ou à l\'IRM.'
      },
      de: {
        domain: 'lbm',
        sectionTitle: 'Leitfaden zur fettfreien Körpermasse (LBM)',
        sectionSubtitle: 'Prädiktive Formeln nach Boer, James und Hume, Grundumsatz und Muskelschutz.',
        interpretationTitle: 'Was ist fettfreie Masse (LBM) und warum steuert sie den Grundumsatz?',
        interpretationText: 'Die fettfreie Körpermasse (LBM bzw. FFM) bezeichnet das Gesamtgewicht abzüglich des speichernden Fettgewebes. Sie setzt sich aus Skelettmuskulatur, Knochenmineralien, inneren Organen und Körperwasser zusammen. Während der Standard-BMI jedes Kilogramm gleich bewertet, ist die fettfreie Masse der entscheidende physiologische Motor des Grundumsatzes (BMR). Die Kontrolle der LBM stellt sicher, dass Gewichtsreduktionen auf den Abbau von Fettgewebe und nicht auf den Verlust stoffwechselaktiver Muskelmasse zurückzuführen sind.',
        limitationsTitle: 'Formeln nach Boer, James und Hume & Hydratationsschwankungen',
        limitationsText: 'Anthropometrische Regressionsformeln (Boer 1984, James 1976, Hume 1966) schätzen die fettfreie Masse auf Basis von Größe, Gewicht und Geschlecht. Bei Leistungssportlern mit außergewöhnlicher Muskelhypertrophie unterschätzen diese Formeln mitunter die tatsächliche Magermasse. Ebenso können Schwankungen im Wasserhaushalt und der Glykogenspeicher das rechnerische Ergebnis kurzfristig beeinflussen. Messen Sie stets unter identischen Bedingungen am Morgen.',
        medicalNoticeTitle: 'Klinischer Hinweis & Sarkopenie-Diagnostik',
        medicalNoticeText: 'Die berechnete fettfreie Masse dient als Fitness-Richtschnur. Zur medizinischen Diagnostik von Sarkopenie, Kachexie oder Muskeldystrophie verwenden Fachärzte Goldstandard-Methoden wie DEXA-Ganzkörperscans oder die Magnetresonanztomographie (MRT).'
      },
      ko: {
        domain: 'lbm',
        sectionTitle: '제지방량(LBM) 및 체조직 분석 임상 가이드',
        sectionSubtitle: 'Boer, James, Hume 예측 공식, 기초대사량 연계 및 근육량 보존 전략.',
        interpretationTitle: '제지방량(LBM)의 정의와 대사율을 결정하는 생리학적 이유',
        interpretationText: '제지방량(LBM)은 전체 체중에서 저장 지방(체지방)을 제외한 모든 신체 조직(골격근, 뼈 미네랄, 주요 장기 및 세포 수분)의 총합을 의미합니다. 기존 BMI는 체중계에 찍힌 모든 무게를 동일하게 취급하지만, 제지방량은 기초대사량(BMR)을 결정하는 핵심 생물학적 지표입니다. 다이어트나 운동 프로그램 중 LBM을 추적하면 체중 감량이 소중한 근육 손실 없이 순수 체지방 위주로 진행되는지 정확히 검증할 수 있습니다.',
        limitationsTitle: 'Boer, James, Hume 공식 간 차이 및 체내 수분 변동의 영향',
        limitationsText: '통계적 추정 공식(Boer 1984, James 1976, Hume 1966)은 신장, 체중, 성별을 조합한 인구 회귀 모델을 기반으로 합니다. 일상적인 추적에는 매우 유용하지만, 근육 발달이 극대화된 보디빌더나 골밀도가 높은 운동선수는 실제 제지방량이 과소평가될 수 있습니다. 또한 글리코겐 고갈이나 체내 수분 저류에 따라 단기적 오차가 발생할 수 있으므로, 항상 기상 직후 동일한 조건에서 측정 추이를 확인해야 합니다.',
        medicalNoticeTitle: '임상 진단 및 근감소증(Sarcopenia) 평가 안내',
        medicalNoticeText: '산출된 제지방량 수치는 피트니스 관리를 위한 교육용 추정치입니다. 노인성 근감소증(Sarcopenia), 악액질 또는 질환성 근육 소모의 정밀한 임상 진단을 위해서는 병원에서 DEXA(이중에너지 X선 흡수계측법) 스캔이나 정밀 체성분 분석을 받아야 합니다.'
      },
      hi: {
        domain: 'lbm',
        sectionTitle: 'लीन बॉडी मास (LBM) एवं वसा रहित द्रव्यमान गाइड',
        sectionSubtitle: 'बोअर, जेम्स और ह्यूम समीकरण, चयापचय दर और मांसपेशियों की ट्रैकिंग।',
        interpretationTitle: 'लीन बॉडी मास (LBM) क्या है और यह चयापचय को क्यों बढ़ाता है?',
        interpretationText: 'लीन बॉडी मास (LBM) शरीर के कुल वजन में से अतिरिक्त वसा को घटाने के बाद बचा हुआ द्रव्यमान है। इसमें कंकाल की मांसपेशियां, हड्डियां, आंतरिक अंग और पानी शामिल हैं। पारंपरिक बीएमआई हर वजन को एक जैसा मानता है, जबकि LBM आपके बेसल मेटाबोलिक दर (BMR) का मुख्य निर्धारक है। वजन घटाने के दौरान LBM ट्रैक करने से यह पक्का होता है कि वजन वसा से कम हो रहा है, मांसपेशियों से नहीं।',
        limitationsTitle: 'बोअर, जेम्स और ह्यूम सूत्र और जलयोजन (हाइड्रेशन) में बदलाव',
        limitationsText: 'सांख्यिकीय सूत्र (बोअर 1984, जेम्स 1976, ह्यूम 1966) ऊंचाई, वजन और लिंग के आधार पर LBM का अनुमान लगाते हैं। यह रोजमर्रा की फिटनेस के लिए बहुत उपयोगी हैं, लेकिन अत्यधिक मांसपेशियों वाले बॉडीबिल्डर्स में यह वास्तविक लीन मास को थोड़ा कम आंक सकते हैं। पानी की कमी या नमक के कारण वजन में आए तात्कालिक बदलाव भी गणना को प्रभावित कर सकते हैं। सटीक रुझान के लिए हमेशा सुबह खाली पेट मापें।',
        medicalNoticeTitle: 'चिकित्सीय मूल्यांकन एवं सार्कोपेनिया सूचना',
        medicalNoticeText: 'यह गणना की गई LBM फिटनेस मार्गदर्शन के लिए एक अनुमान है। सार्कोपेनिया (मांसपेशियों के क्षय) या कुपोषण के औपचारिक चिकित्सीय निदान के लिए डॉक्टरों द्वारा DEXA स्कैन या एमआरआई जैसी आधुनिक तकनीकों का उपयोग किया जाता है।'
      }
    },
    idealWeight: {
      en: {
        domain: 'idealWeight',
        sectionTitle: 'Ideal Body Weight (IBW) Clinical Guide',
        sectionSubtitle: 'Medical formula origins, pharmacological dosing, and body frame variance.',
        interpretationTitle: 'Medical Formula Origins & Ideal Weight Guidance',
        interpretationText: 'Ideal Body Weight formulas estimate a healthy weight based on your height. Doctors first built these formulas in the 1970s and 1980s to set safe medication doses in hospitals. Each formula starts with a baseline weight at five feet tall. It then adds a few pounds for each extra inch. Today, these tools offer helpful reference points for healthy adults.',
        limitationsTitle: 'Frame Size, Muscle Mass & Dosing Adjustments',
        limitationsText: 'These formulas assume an average frame size. They do not tell the difference between fat and muscle. A muscular athlete may weigh more than the formula suggests while staying very healthy. Use these numbers as general guides rather than strict rules.',
        medicalNoticeTitle: 'Clinical Application & Healthcare Guidance',
        medicalNoticeText: 'No single formula fits everyone. Your doctor can help you find your best weight range based on your blood pressure, energy, and overall health.'
      },
      es: {
        domain: 'idealWeight',
        sectionTitle: 'Guía Clínica del Peso Corporal Ideal (IBW)',
        sectionSubtitle: 'Orígenes médicos, dosificación farmacológica y variabilidad de complexión.',
        interpretationTitle: 'Orígenes Farmacocinéticos y Por Qué el IBW no es un Estándar Estético',
        interpretationText: 'Las principales fórmulas de Peso Corporal Ideal—Devine (1974), Robinson (1983), Miller (1983) y Hamwi (1964)—no se concibieron como metas estéticas. El Dr. Ben J. Devine diseñó su ecuación en farmacocinética hospitalaria para ajustar la dosificación de medicamentos (teofilina, aminoglucósidos, anestésicos) que se distribuyen en masa libre de grasa. A nivel poblacional, el IBW representa un valor de referencia neutro que generalmente equivale a un IMC de 21.5 a 23.0 kg/m² en individuos de complexión mediana según la OMS.',
        limitationsTitle: 'Tamaño de Complexión Ósea, Hipertrofia Muscular y Peso Ajustado',
        limitationsText: 'Las ecuaciones asumen una complexión ósea estándar. Individuos con constitución delgada tienen un peso saludable un 5% a 10% inferior al cálculo, mientras que quienes poseen una estructura ósea ancha se sitúan un 5% a 10% por encima. Asimismo, atletas con gran masa muscular superarán el IBW sin que ello represente exceso de grasa. En farmacología clínica, para pacientes con obesidad se recurre al Peso Corporal Ajustado (AdjBW = IBW + 0.4 × [Peso Real - IBW]).',
        medicalNoticeTitle: 'Aviso sobre Aplicación Clínica y Farmacoterapia',
        medicalNoticeText: 'Los valores de Peso Corporal Ideal calculados tienen un propósito exclusivamente educativo y no deben emplearse para automedicación ni ajuste de fármacos hospitalarios. La pauta de tratamientos debe ser establecida por médicos y farmacéuticos clínicos basándose en una valoración completa.'
      },
      fr: {
        domain: 'idealWeight',
        sectionTitle: 'Guide Clinique du Poids Idéal Théorique (IBW)',
        sectionSubtitle: 'Origines pharmacologiques, posologie médicamenteuse et morphologie osseuse.',
        interpretationTitle: 'Origines Pharmacocinétiques et Définition Non Esthétique de l’IBW',
        interpretationText: 'Les formules canoniques de Poids Idéal Théorique (IBW)—Devine (1974), Robinson (1983), Miller (1983) et Hamwi (1964)—n\'ont pas été établies à des fins esthétiques. Le Dr Ben J. Devine a conçu son équation en pharmacocinétique clinique afin de doser avec précision les médicaments hydrosolubles (théophylline, aminosides, anesthésiques) qui diffusent dans la masse maigre. Sur le plan de la santé générale, l\'IBW fournit une valeur repère médiane qui coïncide généralement avec un IMC compris entre 21,5 et 23,0 kg/m² selon les standards de l\'OMS.',
        limitationsTitle: 'Morphologie Osseuse, Masse Musculaire et Poids Ajusté',
        limitationsText: 'Les équations d\'IBW postulent une charpente osseuse moyenne. Les morphologies fines présentent un poids de forme inférieur de 5 % à 10 %, tandis que les ossatures larges nécessitent une marge supérieure de 5 % à 10 %. Les sportifs musclés dépassent fréquemment l\'IBW théorique sans présenter d\'excès adipeux. Chez les patients obèses en milieu hospitalier, les cliniciens emploient le Poids Ajusté (AdjBW = IBW + 0,4 × [Poids Réel - IBW]) pour doser les traitements en toute sécurité.',
        medicalNoticeTitle: 'Avis Médical et Utilisation Pharmacologique',
        medicalNoticeText: 'Les valeurs de Poids Idéal fournies sont des repères éducatifs et ne doivent en aucun cas être utilisées pour l\'auto-prescription ou le paramétrage de perfusions médicales. Tout protocole thérapeutique doit être validé par un médecin ou un pharmacien hospitalier qualifié.'
      },
      de: {
        domain: 'idealWeight',
        sectionTitle: 'Klinischer Leitfaden zum Idealgewicht (IBW)',
        sectionSubtitle: 'Medizinische Formelursprünge, Arzneimitteldosierung und Körperbautypen.',
        interpretationTitle: 'Pharmakokinetische Ursprünge & Warum IBW kein ästhetisches Ideal ist',
        interpretationText: 'Die klassischen Idealgewichtsformeln—Devine (1974), Robinson (1983), Miller (1983) und Hamwi (1964)—wurden nicht als ästhetische Schlankheitsideale formuliert. Dr. Ben J. Devine entwickelte seine Formel für die klinische Pharmakokinetik zur exakten Dosierung renal eliminierter Arzneistoffe (z. B. Theophyllin, Aminoglykoside), die sich überwiegend im fettfreien Gewebe verteilen. Im medizinischen Alltag dient das IBW als stabiler Referenzwert, der bei durchschnittlichem Knochenbau typischerweise einem BMI von etwa 21,5 bis 23,0 kg/m² nach WHO-Kriterien entspricht.',
        limitationsTitle: 'Knochenbau-Klassifikation, Muskelhypertrophie & Dosierungsanpassung',
        limitationsText: 'Standard-IBW-Formeln gehen von einem mittleren Skelettbau aus. Personen mit feingliedrigem Knochenbau liegen natürlicherweise 5 % bis 10 % unter dem Wert, während breite Knochenstrukturen einen 5 % bis 10 % höheren Zielwert erfordern. Kraftsportler mit hoher Muskelmasse überschreiten das IBW regelmäßig ohne schädlichen Fettanteil. Bei ausgeprägter Adipositas nutzen Mediziner das adjustierte Körpergewicht (AdjBW = IBW + 0,4 × [Ist-Gewicht - IBW]) für eine sichere Medikation.',
        medicalNoticeTitle: 'Hinweis zu klinischer Anwendung und Pharmakotherapie',
        medicalNoticeText: 'Die ermittelten Idealgewichtswerte dienen der Orientierung und dürfen nicht zur selbstständigen Medikamentendosierung herangezogen werden. Klinische Arzneimittelgaben und Ernährungstherapien obliegen stets der fachärztlichen und pharmazeutischen Beurteilung.'
      },
      ko: {
        domain: 'idealWeight',
        sectionTitle: '표준 이상 체중(IBW) 임상 해석 가이드',
        sectionSubtitle: '약물 투약 용량 산출 기원, 골격 크기(체형) 보정 및 임상적 활용.',
        interpretationTitle: '약동학적 산출 기원 및 IBW가 미용적 기준이 아닌 이유',
        interpretationText: '대표적인 표준 이상 체중(IBW) 공식인 드바인(Devine, 1974), 로빈슨(1983), 밀러(1983), 함위(1964)는 미용 목적이 아닌 임상 약리학에서 출발했습니다. 벤 드바인 박사는 지방 조직이 아닌 제지방 조직에 주로 분포하는 치료 약물(아미노글리코사이드계 항생제, 테오필린, 마취제 등)의 투약 용량을 계산하기 위해 이 공식을 고안했습니다. 공중보건학적으로 IBW는 표준 골격을 가진 성인의 WHO 정상 BMI 구간(18.5~24.9 kg/m²) 중 중간 지점(약 21.5~23.0 kg/m²)과 밀접하게 일치합니다.',
        limitationsTitle: '골격 프레임 크기, 근육량 발달 및 조정 체중(AdjBW) 적용',
        limitationsText: '표준 공식은 중간 크기의 골격을 가정합니다. 손목이나 팔꿈치 너비가 좁은 작은 체형은 산출치보다 5~10% 낮게, 골격이 굵고 넓은 체형은 5~10% 높게 유지하는 것이 생리학적으로 정상입니다. 근육량이 많은 운동선수는 체지방이 적어도 IBW를 크게 초과할 수 있습니다. 임상에서 비만 환자의 약물 용량 결정 시에는 과소 또는 과다 투약을 방지하기 위해 조정 체중(AdjBW = IBW + 0.4 × [실제 체중 - IBW])을 별도로 산출하여 적용합니다.',
        medicalNoticeTitle: '임상 적용 및 약물 요법 관련 안내',
        medicalNoticeText: '본 계산기가 제공하는 수치는 참고용 교육 지표이며, 개인의 임의 약물 복용이나 병원 내 투약 기준으로 직접 사용할 수 없습니다. 정확한 치료 약물 용량 및 영양 공급 계획은 반드시 의사 및 병원 약사의 전문적 진단을 거쳐야 합니다.'
      },
      hi: {
        domain: 'idealWeight',
        sectionTitle: 'आदर्श शारीरिक वजन (IBW) चिकित्सीय गाइड',
        sectionSubtitle: 'चिकित्सीय सूत्रों की उत्पत्ति, दवा खुराक निर्धारण और शारीरिक संरचना भिन्नता।',
        interpretationTitle: 'औषधीय खुराक उत्पत्ति और IBW एक सौंदर्य मानक क्यों नहीं है',
        interpretationText: 'आदर्श शारीरिक वजन (IBW) के मुख्य सूत्र—डिवाइन (1974), रॉबिन्सन (1983), मिलर (1983) और हमवी (1964)—व्यक्तिगत सौंदर्य के लिए नहीं बनाए गए थे। डॉ. बेन जे. डिवाइन ने यह सूत्र अस्पताल में दवाओं (जैसे थियोफिलाइन, एंटीबायोटिक्स और एनेस्थेटिक्स) की सटीक खुराक निर्धारित करने के लिए विकसित किया था, जो वसा के बजाय दुबली मांसपेशियों में वितरित होती हैं। स्वास्थ्य मूल्यांकन में यह एक संदर्भ बिंदु है जो आमतौर पर 21.5 से 23.0 के स्वस्थ बीएमआई से मेल खाता है।',
        limitationsTitle: 'हड्डी का ढांचा (फ्रेम साइज), मांसपेशी निर्माण और समायोजित वजन',
        limitationsText: 'मानक सूत्र औसत हड्डी के ढांचे को मानकर चलते हैं। पतले फ्रेम वाले लोगों का स्वस्थ वजन फॉर्मूले से 5% से 10% कम हो सकता है, जबकि चौड़े फ्रेम वालों का 5% से 10% अधिक। मांसपेशियों वाले एथलीट बिना अतिरिक्त वसा के भी IBW से अधिक वजन के हो सकते हैं। चिकित्सा में गंभीर मोटापे वाले रोगियों के लिए डॉक्टर सुरक्षित दवा खुराक हेतु एडजस्टेड बॉडी वेट (AdjBW) सूत्र का उपयोग करते हैं।',
        medicalNoticeTitle: 'चिकित्सीय उपयोग एवं दवा संबंधी सूचना',
        medicalNoticeText: 'इस कैलकुलेटर द्वारा दिए गए आदर्श वजन केवल शैक्षिक संदर्भ के लिए हैं और इनका उपयोग दवाओं के स्व-प्रिस्क्रिप्शन या अस्पताल की खुराक के लिए नहीं किया जाना चाहिए। दवा की खुराक हमेशा योग्य डॉक्टरों और फार्मासिस्टों द्वारा निर्धारित की जानी चाहिए।'
      }
    },
    healthyWeight: {
      en: {
        domain: 'healthyWeight',
        sectionTitle: 'Healthy Weight Range & Body Frame Guide',
        sectionSubtitle: 'Why healthy weight is a flexible physiological spectrum rather than a single rigid number.',
        interpretationTitle: 'Healthy Weight Ranges & Body Composition',
        interpretationText: 'For any height, health experts define a healthy weight as a BMI between 18.5 and 24.9 kg/m². Large health studies with millions of people show this range links to the lowest risks for heart disease and diabetes. For adults of Asian background, experts suggest a range of 18.5 to 22.9 kg/m² due to higher rates of belly fat.',
        limitationsTitle: 'Frame Size, Muscularity & Aging Considerations',
        limitationsText: 'Weight tables do not measure muscle directly. A fit person with extra muscle may weigh more while staying very healthy. For a clearer picture, check your waist size along with your scale weight. Keeping your waist under 94 cm for men or 80 cm for women helps protect your heart.',
        medicalNoticeTitle: 'Clinical Weight Management Notice',
        medicalNoticeText: 'Healthy weight ranges are general guides. Talk with your doctor about your personal health goals and lifestyle.'
      },
      es: {
        domain: 'healthyWeight',
        sectionTitle: 'Guía de Rango de Peso Saludable y Contextura Corporal',
        sectionSubtitle: 'Por qué el peso saludable es un espectro fisiológico flexible y no una cifra rígida única.',
        interpretationTitle: 'Espectro de Peso vs. Peso Ideal Único: Contextura y Composición',
        interpretationText: 'Para cualquier estatura determinada, la Organización Mundial de la Salud (OMS) establece una ventana de peso saludable de 15 a 22 kg (IMC 18.5 a 24.9 kg/m²). Fórmulas clásicas como Devine o Robinson calculan un peso ideal único, pero la variabilidad biológica depende de la contextura ósea (medida por el perímetro de muñeca o anchura del codo) y de la masa muscular. Una contextura delgada o pequeña se sitúa de forma saludable en el tercio inferior del rango sin déficit nutricional. Por el contrario, personas con contextura ancha, alta densidad ósea o atletas con masa muscular desarrollada se ubican de manera óptima en el límite superior, manteniendo una excelente salud metabólica.',
        limitationsTitle: 'Ajustes por Contextura, Musculatura y Consideraciones Geriátricas',
        limitationsText: 'Las tablas estándar de peso por altura no distinguen directamente entre masa muscular magra y grasa corporal. Consideraciones clínicas: 1) La contextura ósea ajusta los objetivos en un ±10% según el perímetro de muñeca (pequeña, mediana, grande). 2) En adultos mayores de 65 años, un IMC ligeramente más elevado (23.0 a 29.9 kg/m²) se asocia con menor mortalidad y protección contra la sarcopenia y fragilidad. 3) En poblaciones asiáticas, el riesgo cardiometabólico se incrementa a partir de un IMC de 23.0 kg/m².',
        medicalNoticeTitle: 'Aviso de Manejo Clínico del Peso',
        medicalNoticeText: 'Las tablas de peso por altura son herramientas de cribado poblacional. La composición corporal (grasa vs. músculo), el perímetro abdominal y los análisis clínicos ofrecen una visión de salud mucho más precisa que la báscula sola. Consulte con un médico o nutricionista colegiado antes de emprender programas dietéticos restrictivos.'
      },
      fr: {
        domain: 'healthyWeight',
        sectionTitle: 'Guide des Plages de Poids Santé et Morphotype',
        sectionSubtitle: 'Comprendre pourquoi le poids santé est une fourchette dynamique et non un chiffre unique figé.',
        interpretationTitle: 'Fourchette de Poids vs Poids Idéal Unique : Morphologie et Composition',
        interpretationText: 'Pour une taille donnée, l\'Organisation mondiale de la santé (OMS) définit une plage de poids santé s\'étendant sur 15 à 22 kg (IMC 18,5 à 24,9 kg/m²). Les formules cliniques comme Devine ou Robinson indiquent une valeur cible unique, mais la morphologie humaine dépend de l\'ossature (mesurée au poignet ou à la largeur du coude) et de la masse musculaire. Une ossature fine s\'épanouit naturellement dans le bas de la fourchette sans carence, tandis qu\'une ossature large ou une masse musculaire développée pousse le poids vers le haut de la plage tout en préservant d\'excellents paramètres cardiovasculaires et métaboliques.',
        limitationsTitle: 'Ajustement par Ossature, Masse Musculaire et Cibles Gériatriques',
        limitationsText: 'Les tables standards ne distinguent pas la masse musculaire de la masse grasse. Recommandations cliniques : 1) La morphologie ajuste les cibles de ±10 % selon le tour de poignet (fin, moyen, large). 2) Chez les seniors (65 ans et plus), un IMC légèrement supérieur (23,0 à 29,9 kg/m²) protège contre la sarcopénie et l\'ostéoporose. 3) Chez les personnes d\'origine asiatique, le seuil de risque cardiométabolique débute dès 23,0 kg/m².',
        medicalNoticeTitle: 'Avis Médical de Gestion du Poids',
        medicalNoticeText: 'Les tables taille-poids sont des outils de dépistage statistique. La composition corporelle (graisse vs muscle), le tour de taille et les bilans biologiques fournissent une évaluation médicale bien plus précise que le poids brut. Consultez un médecin avant d\'entreprendre une restriction calorique sévère.'
      },
      de: {
        domain: 'healthyWeight',
        sectionTitle: 'Leitfaden für gesunde Gewichtsbereiche und Körperbau',
        sectionSubtitle: 'Warum ein gesundes Körpergewicht eine flexible Bandbreite statt einer starren Zahl ist.',
        interpretationTitle: 'Gewichtsspektrum vs. starres Idealgewicht: Knochenbau & Zusammensetzung',
        interpretationText: 'Für jede Körpergröße definiert die Weltgesundheitsorganisation (WHO) ein Normalgewicht-Spektrum von ca. 15 bis 22 kg (BMI 18,5 bis 24,9 kg/m²). Klassische Formeln wie Devine oder Robinson liefern einen einzelnen Punktwert, doch der individuelle Körperbau variiert beträchtlich nach Knochenbau (Handgelenksumfang) und Muskelmasse. Zierliche Personen mit schmalem Knochenbau fühlen sich im unteren Bereich des Spektrums wohl, während Personen mit breitem Knochenbau oder trainierte Sportler naturgemäß im oberen Bereich oder leicht darüber liegen, ohne überschüssiges Fettgewebe aufzuweisen.',
        limitationsTitle: 'Knochenbau-Korrektur, Muskelmasse und Altersgrenzen',
        limitationsText: 'Standardtabellen unterscheiden nicht zwischen Muskelmasse und Fettgewebe. Klinische Differenzierung: 1) Der Knochenbau variiert das Zielgewicht um ca. ±10 % (Handgelenksumfang: zierlich, mittel, kräftig). 2) Für Senioren ab 65 Jahren gilt ein leicht höherer BMI-Bereich (23,0 bis 29,9 kg/m²) als schützend gegen Muskelabbau (Sarkopenie) und Frakturen. 3) Für asiatische Bevölkerungsgruppen liegt die kardiovaskuläre Risikoschwelle bereits bei einem BMI von 23,0 kg/m².',
        medicalNoticeTitle: 'Klinischer Hinweis zum Gewichtsmanagement',
        medicalNoticeText: 'Größe-Gewicht-Tabellen sind epidemiologische Orientierungswerte. Körperzusammensetzung (Fett vs. Muskel), Bauchumfang und Blutwerte liefern ein deutlich valideres Bild der Gesundheit als das reine Waagengewicht. Konsultieren Sie einen Arzt oder Ernährungsberater vor einer drastischen Gewichtsreduktion.'
      },
      ko: {
        domain: 'healthyWeight',
        sectionTitle: '키별 적정 체중 구간 및 골격 프레임 가이드',
        sectionSubtitle: '건강 체중이 고정된 단일 숫자가 아닌 유연한 생리학적 체중 스펙트럼인 이유.',
        interpretationTitle: '단일 이상 체중 vs 체중 스펙트럼: 골격 크기와 체성분',
        interpretationText: '동일한 신장이라 하더라도 세계보건기구(WHO) 기준 정상 체중 범위는 약 15~22kg의 유연한 구간(BMI 18.5~24.9 kg/m²)을 가집니다. Devine이나 Robinson 같은 고전 공식은 단일 목표 수치를 제시하지만, 실제 최적 체중은 손목 둘레 등으로 측정되는 골격 프레임(체형)과 제지방 근육량에 따라 크게 달라집니다. 골격이 가는 체형은 정상 구간 하단에서 건강을 유지하고, 골격이 크거나 근력 운동으로 근육량이 많은 성인은 상단 근처에 위치하더라도 대사 질환 위험 없이 최상의 심혈관 지표를 나타냅니다.',
        limitationsTitle: '골격 보정 계수, 근육량 및 노년층 맞춤 기준',
        limitationsText: '표준 신장별 체중표는 근육과 지방의 질적 차이를 반영하지 못합니다. 임상적 고려사항: 1) 손목 둘레에 따른 골격 크기(소형, 중형, 대형)에 따라 체중 목표치를 약 ±10% 보정합니다. 2) 65세 이상 노년층은 근감소증(사코페니아)과 골다공증 예방을 위해 약간 높은 BMI(23.0~29.9 kg/m²) 유지가 생리학적으로 권장됩니다. 3) 아시아계 인구는 체지방 비율이 높아 BMI 23.0 kg/m²부터 심혈관 및 대사 질환 위험이 증가합니다.',
        medicalNoticeTitle: '임상 체중 관리 안내',
        medicalNoticeText: '키별 체중표는 일반 인구 대상 선별 참고 자료입니다. 단순 체중계 수치보다는 체성분(체지방률 및 골격근량), 허리둘레, 혈압 및 혈액 대사 검사를 종합하여 전문의와 상담하는 것이 바람직합니다.'
      },
      hi: {
        domain: 'healthyWeight',
        sectionTitle: 'ऊंचाई अनुसार स्वस्थ वजन सीमा एवं शारीरिक संरचना गाइड',
        sectionSubtitle: 'समझें कि स्वस्थ वजन एक कठोर संख्या नहीं बल्कि एक लचीला शारीरिक दायरा क्यों है।',
        interpretationTitle: 'एकल आदर्श वजन बनाम वजन दायरा: शारीरिक ढांचा एवं संरचना',
        interpretationText: 'किसी भी निश्चित ऊंचाई के लिए, विश्व स्वास्थ्य संगठन (WHO) लगभग 15 से 22 किलोग्राम (बीएमआई 18.5 से 24.9 kg/m²) की एक स्वस्थ वजन सीमा निर्धारित करता है। डिवाइन या रॉबिन्सन जैसे सूत्र एक निश्चित संख्या देते हैं, लेकिन मानव शरीर रचना हड्डियों के ढांचे (कलाई का घेरा) और मांसपेशियों के द्रव्यमान पर निर्भर करती है। पतले ढांचे वाले व्यक्ति स्वस्थ सीमा के निचले हिस्से में रहते हैं, जबकि चौड़े ढांचे वाले व्यक्ति और नियमित व्यायाम करने वाले एथलीट बिना किसी अतिरिक्त वसा के ऊपरी सीमा पर भी पूरी तरह स्वस्थ रहते हैं।',
        limitationsTitle: 'शारीरिक ढांचे का समायोजन, मांसपेशियां एवं वरिष्ठ नागरिकों के मानक',
        limitationsText: 'मानक ऊंचाई-वजन तालिकाएं मांसपेशियों और वसा के बीच अंतर नहीं करती हैं। नैदानिक मार्गदर्शन: 1) कलाई के घेरे के आधार पर शारीरिक ढांचे के अनुसार लक्ष्य में ±10% का समायोजन किया जाता है। 2) 65 वर्ष से अधिक उम्र के वरिष्ठ नागरिकों के लिए मांसपेशियों के क्षय (सार्कोपेनिया) से बचाव हेतु थोड़ा अधिक बीएमआई (23.0 से 29.9 kg/m²) सुरक्षित माना जाता है। 3) एशियाई आबादी में 23.0 बीएमआई से ही चयापचय जोखिम बढ़ने लगता है।',
        medicalNoticeTitle: 'नैदानिक वजन प्रबंधन सूचना',
        medicalNoticeText: 'ऊंचाई-वजन तालिका एक प्रारंभिक संदर्भ उपकरण है। केवल वजन के बजाय शरीर की संरचना (वसा बनाम मांसपेशी), कमर का घेरा और रक्त परीक्षण स्वास्थ्य का अधिक सटीक मूल्यांकन करते हैं। किसी भी कठोर आहार कार्यक्रम से पहले डॉक्टर से परामर्श लें।'
      }
    },
    tdee: {
      en: {
        domain: 'tdee',
        sectionTitle: 'Total Daily Energy Expenditure (TDEE) & Metabolism Guide',
        sectionSubtitle: 'Where your daily calories go: the 4 main parts of daily metabolism.',
        interpretationTitle: 'The 4 Ways Your Body Burns Daily Calories',
        interpretationText: 'Your Total Daily Energy Expenditure (TDEE) is the total calories you burn each day. It comes from four main areas. First is your resting burn, which powers your organs. Second is digesting food. Third is daily movement like walking and chores. Fourth is planned exercise. Daily steps and movement make a huge difference in your total burn. Knowing your TDEE helps you pick the right calorie target for your goals.',
        limitationsTitle: 'Activity Levels & Daily Movement Changes',
        limitationsText: 'When you eat fewer calories for several weeks, your body burns slightly less energy to save fuel. You might also sit more and fidget less without noticing. Activity levels on calculators are estimates. Treat your score as a helpful starting point. Watch your scale weight over three to four weeks to see your true daily burn.',
        medicalNoticeTitle: 'Daily Energy Balance Notice',
        medicalNoticeText: 'TDEE scores are estimates for meal planning. Talk to a dietitian or doctor before making big changes to your diet.'
      },
      es: {
        domain: 'tdee',
        sectionTitle: 'Guía del Gasto Energético Total Diario (TDEE) y Metabolismo',
        sectionSubtitle: 'A dónde van realmente sus calorías diarias: Los 4 componentes fisiológicos del gasto energético.',
        interpretationTitle: 'Los 4 Pilares del Gasto Calórico: TMB, NEAT, TEF y Ejercicio',
        interpretationText: 'El Gasto Energético Total Diario (TDEE) no es un motor único y estático, sino la suma dinámica de cuatro procesos biológicos: 1) Tasa Metabólica Basal (TMB, 60–70% del gasto): Energía vital consumida por órganos vitales en reposo. 2) Termogénesis por Actividad No Asociada al Ejercicio (NEAT, 15–20%): Movimiento espontáneo no estructurado (caminar, gesticular, subir escaleras, estar de pie). Es el componente más variable entre personas (hasta 800 kcal de diferencia). 3) Efecto Térmico de los Alimentos (TEF, 8–10%): Energía requerida para digerir y procesar nutrientes (las proteínas consumen el 20–30% de sus calorías en digerirse). 4) Termogénesis por Ejercicio (EAT, 5–10%): Entrenamientos estructurados de fuerza y cardio.',
        limitationsTitle: 'Adaptación Metabólica y Reducción Inconsciente del NEAT',
        limitationsText: 'En déficits calóricos prolongados, el organismo activa mecanismos de defensa evolutiva: 1) La adaptación metabólica ralentiza el gasto basal. 2) Ocurre una caída involuntaria del NEAT (la persona se mueve menos, gesticula menos y se sienta más tiempo), reduciendo el gasto en 200–400 kcal/día sin advertirlo. 3) Las fórmulas presentan un margen de variación de ±10–15%. Ajuste su ingesta observando la tendencia de peso durante 3 o 4 semanas.',
        medicalNoticeTitle: 'Aviso sobre Balance Energético Clínico',
        medicalNoticeText: 'El TDEE es una estimación de referencia para la planificación nutricional. Consulte a un médico o dietista colegiado antes de adoptar déficits calóricos severos.'
      },
      fr: {
        domain: 'tdee',
        sectionTitle: 'Guide de la Dépense Énergétique Totale (TDEE) et Métabolisme',
        sectionSubtitle: 'Où vont réellement vos calories quotidiennes : Les 4 composantes de la dépense métabolique.',
        interpretationTitle: 'Les 4 Piliers de la Dépense : MB, NEAT, TEF et Exercice',
        interpretationText: 'La Dépense Énergétique Totale (TDEE) représente l\'addition de quatre mécanismes physiologiques : 1) Métabolisme de Base (MB, 60–70 %) : Énergie minimale vitale pour les organes nobles au repos. 2) Thermogenèse des Activités Non Sportives (NEAT, 15–20 %) : Mouvements spontanés de la vie quotidienne (marche, maintien postural, tâches domestiques). C\'est la variable la plus modulable (jusqu\'à 800 kcal d\'écart interindividuel). 3) Effet Thermique des Aliments (TEF, 8–10 %) : Coût énergétique de la digestion (les protéines requièrent 20–30 % de leur apport pour être assimilées). 4) Thermogenèse liée à l\'Exercice (EAT, 5–10 %) : Séances d\'entraînement programmées.',
        limitationsTitle: 'Adaptation Métabolique et Chute Inconsciente du NEAT',
        limitationsText: 'Lors d\'une restriction calorique soutenue, l\'organisme réagit : 1) L\'adaptation métabolique réduit le métabolisme de base. 2) Une baisse subconsciente du NEAT intervient (on bouge moins, on s\'assoit davantage), effaçant souvent 200 à 400 kcal de déficit journalier à notre insu. 3) Les équations prédictives comportent une incertitude de ±10 à 15 %. Évaluez l\'évolution pondérale sur 3 à 4 semaines pour calibrer votre maintien réel.',
        medicalNoticeTitle: 'Avis Médical sur l\'Équilibre Énergétique',
        medicalNoticeText: 'La valeur de TDEE est une estimation théorique. Demandez conseil à un professionnel de santé avant d\'entreprendre une restriction calorique importante.'
      },
      de: {
        domain: 'tdee',
        sectionTitle: 'Leitfaden für den Gesamtenergiebedarf (TDEE) & Stoffwechsel',
        sectionSubtitle: 'Wohin Ihre täglichen Kalorien fließen: Die 4 physiologischen Komponenten des Verbrauchs.',
        interpretationTitle: 'Die 4 Säulen des Kalorienverbrauchs: BMR, NEAT, TEF und Training',
        interpretationText: 'Der Gesamtenergiebedarf (TDEE) setzt sich aus vier physiologischen Säulen zusammen: 1) Grundumsatz (BMR, 60–70 %): Energieverbrauch der lebenswichtigen Organe in Ruhe. 2) Nicht-sportliche Alltagsaktivität (NEAT, 15–20 %): Unbewusste Alltagsbewegung (Gehen, Stehen, Treppensteigen, Gestikulieren). NEAT variiert interindividuell um bis zu 800 kcal täglich. 3) Thermischer Effekt der Nahrung (TEF, 8–10 %): Verdauungsenergie für Nährstoffe (Proteine verbrauchen 20–30 % ihres Brennwerts zur Verstoffwechselung). 4) Trainingsaktivität (EAT, 5–10 %): Gezielt geplante Sport- und Fitnesseinheiten.',
        limitationsTitle: 'Metabolische Adaptation & unbewusster NEAT-Abfall',
        limitationsText: 'Bei längeren Kaloriendefiziten greifen evolutionäre Schutzmechanismen: 1) Die metabolische Anpassung senkt den Energieumsatz. 2) Das NEAT sinkt unbewusst drastisch ab (weniger Spontanbewegung, längeres Sitzen), was oft 200 bis 400 kcal des Defizits unbemerkt aufhebt. 3) Mathematische Formeln haben eine Streuung von ±10–15 %. Dokumentieren Sie Ihr Gewicht über 3 bis 4 Wochen zur exakten Ermittlung.',
        medicalNoticeTitle: 'Klinischer Hinweis zum Energiehaushalt',
        medicalNoticeText: 'TDEE-Werte sind Orientierungswerte für Ernährungspläne. Konsultieren Sie einen Ernährungsmediziner oder Diätassistenten vor extremen Reduktionsdiäten.'
      },
      ko: {
        domain: 'tdee',
        sectionTitle: '일일 총 에너지 소비량(TDEE) 및 대사 생리학 가이드',
        sectionSubtitle: '하루 동안 소비되는 칼로리의 실제 행방: 인체 대사의 4대 생리학적 구성 요소.',
        interpretationTitle: 'TDEE 4대 핵심 기둥: 기초대사량, NEAT, 식품열역학, 운동',
        interpretationText: '일일 총 에너지 소비량(TDEE)은 단일 수치가 아니며 4가지 대사 경로의 합산입니다: 1) 기초대사량 (BMR, 60~70%): 생명 유지 장기(뇌, 간, 심장, 신장)가 안정 시 소비하는 고정 에너지. 2) 비운동성 활동 열생성 (NEAT, 15~20%): 걷기, 서 있기, 자세 유지 등 일상생활 속 모든 자발적 움직임. 개인 간 하루 최대 800 kcal 이상 차이를 유발하는 가장 가변적인 영역입니다. 3) 식사성 발열효과 (TEF, 8~10%): 영양소 소화·흡수 대사비용 (단백질은 섭취 칼로리의 20~30% 소모). 4) 운동 활동 열생성 (EAT, 5~10%): 계획된 웨이트 트레이닝 및 유산소 운동.',
        limitationsTitle: '대사 적응 및 무의식적 NEAT 활동 저하 현상',
        limitationsText: '장기적인 다이어트(칼로리 결손) 지속 시 인체는 방어 기전을 가동합니다: 1) 대사 적응으로 인해 기초 에너지 소모가 둔화됩니다. 2) 무의식적인 NEAT 감소가 발생하여 활동량이 줄어들고 쉽게 피로해지며, 본인도 모르는 사이에 하루 200~400 kcal의 소비량이 증발할 수 있습니다. 3) Mifflin-St Jeor 등 수학 공식은 ±10~15%의 통계적 오차를 가집니다. 일정한 식단을 3~4주간 유지하며 체중 변화 추이를 관찰해 실제 유지 칼로리를 확정하세요.',
        medicalNoticeTitle: '에너지 대사 임상 안내',
        medicalNoticeText: '산출된 TDEE는 식단 구성을 위한 기준 추정치입니다. 극단적인 초저칼로리 식이요법 시작 전에는 반드시 의사 또는 전문 임상영양사와 상담하십시오.'
      },
      hi: {
        domain: 'tdee',
        sectionTitle: 'कुल दैनिक ऊर्जा व्यय (TDEE) एवं चयापचय गाइड',
        sectionSubtitle: 'आपकी दैनिक कैलोरी वास्तव में कहां खर्च होती है: मानव चयापचय के 4 मुख्य शारीरिक घटक।',
        interpretationTitle: 'दैनिक कैलोरी व्यय के 4 मुख्य स्तंभ: BMR, NEAT, TEF एवं व्यायाम',
        interpretationText: 'कुल दैनिक ऊर्जा व्यय (TDEE) कोई स्थिर इंजन नहीं है, बल्कि चार जैविक प्रक्रियाओं का योग है: 1) बेसल मेटाबॉलिक रेट (BMR, 60–70%): विश्राम की अवस्था में मस्तिष्क, हृदय, यकृत और गुर्दे द्वारा खर्च की जाने वाली ऊर्जा। 2) गैर-व्यायाम गतिविधि थर्मोजेनेसिस (NEAT, 15–20%): दिन भर की सहज गतिविधियां (चलना, खड़े रहना, सीढ़ियां चढ़ना)। यह व्यक्तियों के बीच 800 कैलोरी तक भिन्न हो सकती है। 3) भोजन का थर्मिक प्रभाव (TEF, 8–10%): पोषक तत्वों को पचाने में खर्च ऊर्जा (प्रोटीन पचाने में 20–30% ऊर्जा लगती है)। 4) व्यायाम थर्मोजेनेसिस (EAT, 5–10%): संरचित जिम वर्कआउट और कार्डियो।',
        limitationsTitle: 'चयापचय अनुकूलन एवं अवचेतन NEAT में गिरावट',
        limitationsText: 'लंबे समय तक कैलोरी की कमी (डाइट) में रहने पर शरीर रक्षात्मक अनुकूलन अपनाता है: 1) चयापचय अनुकूलन से बेसल बर्न घट जाता है। 2) अवचेतन रूप से NEAT में गिरावट आती है (व्यक्ति अनजाने में अधिक बैठता है और कम हिलता-डुलता है), जिससे बिना पता चले प्रतिदिन 200 से 400 कैलोरी का व्यय कम हो जाता है। 3) गणितीय सूत्रों में ±10-15% का अंतर हो सकता है। सटीक ऊर्जा संतुलन जानने के लिए 3 से 4 सप्ताह तक शरीर के वजन के रुझान को ट्रैक करें।',
        medicalNoticeTitle: 'नैदानिक ऊर्जा संतुलन सूचना',
        medicalNoticeText: 'TDEE के आंकड़े आहार योजना के लिए शैक्षिक अनुमान हैं। अत्यधिक कैलोरी घाटा शुरू करने से पहले योग्य पोषण विशेषज्ञ या डॉक्टर से परामर्श लें।'
      }
    },
        bmr: {
      en: {
        domain: 'bmr',
        sectionTitle: 'Basal Metabolism & Organ Demands Guide',
        sectionSubtitle: 'Understanding resting burn, organ energy use, and metabolism.',
        interpretationTitle: 'How Organs Burn Calories at Rest',
        interpretationText: 'Your Basal Metabolic Rate (BMR) is the energy your body burns while resting in bed. Even when asleep, your organs work non-stop to keep you alive. Key organs use most of your resting energy. Your liver burns about 21%. Your brain uses about 20%. Muscles use about 21%. Heart and kidneys need about 16%. Other tissues use about 22%. Eating too few calories for long periods can cause your body to slow down its resting burn.',
        limitationsTitle: 'Formula Accuracy for Muscle vs Fat',
        limitationsText: 'Formulas like Mifflin-St Jeor use your total weight, height, age, and sex. They are accurate within 10% for most adults. However, body fat burns very few calories (~4.5 kcal/kg/day) compared to lean muscle (~13 kcal/kg/day). Because of this, muscular lifters get more accurate results from the Katch-McArdle formula, which uses measured lean muscle mass.',
        medicalNoticeTitle: 'Health & Thyroid Screening Notice',
        medicalNoticeText: 'BMR scores reflect healthy resting averages. Health conditions like thyroid issues or low food intake can change your daily burn rate. If you have sudden weight changes or feel very tired, talk with your doctor. They can check your thyroid and metabolic health.'
      },
      es: {
        domain: 'bmr',
        sectionTitle: 'Guía de Metabolismo Basal y Demandas Orgánicas',
        sectionSubtitle: 'Comprende el suelo metabólico vital, el consumo calórico de los órganos internos y el control endocrino.',
        interpretationTitle: 'Distribución Energética por Órganos y el Suelo Metabólico Vital',
        interpretationText: 'La Tasa Metabólica Basal (TMB) representa el gasto energético basal aproximado necesario para sostener las funciones vitales en reposo total y temperatura neutra. Según investigaciones de Elia (1992) y Gallagher et al. (1998), los órganos internos consumen la mayor parte de la TMB a pesar de representar menos del 6% del peso corporal: el hígado consume ~20–22%, el cerebro ~19–20%, el músculo esquelético ~20–22%, el corazón y riñones ~15–17%, y los tejidos residuales ~20–24%. Consumir de forma crónica sensiblemente menos calorías que las requeridas en reposo puede inducir una adaptación metabólica y reducciones progresivas del gasto energético basal con el tiempo.',
        limitationsTitle: 'Variaciones entre Ecuaciones: Mifflin vs Katch-McArdle',
        limitationsText: 'La fórmula de Mifflin-St Jeor utiliza peso, estatura, edad y sexo, con una precisión de ±10% en población general. Sin embargo, dado que el tejido graso es metabólicamente poco activo (~4.5 kcal/kg/día) comparado con el músculo (~13 kcal/kg/día), atletas o personas con composición corporal diferenciada obtienen mayor precisión con la fórmula de Katch-McArdle basada en masa magra: TMB = 370 + (21.6 × MCM en kg).',
        medicalNoticeTitle: 'Aviso de Salud Metabólica y Cribado Endocrino',
        medicalNoticeText: 'Los valores de TMB calculados representan normas estadísticas para adultos con función tiroidea normal. Trastornos como hipotiroidismo, hipertiroidismo o fatiga suprarrenal modifican sustancialmente el gasto celular. Ante variaciones inexplicables de peso o cansancio crónico, consulte a un endocrinólogo.'
      },
      fr: {
        domain: 'bmr',
        sectionTitle: 'Guide du Métabolisme de Base et Dépenses Organiques',
        sectionSubtitle: 'Comprendre le seuil métabolique vital, la consommation énergétique des organes internes et la régulation endocrinienne.',
        interpretationTitle: 'Répartition Énergétique par Organe et Seuil Métabolique Incompressible',
        interpretationText: 'Le Métabolisme de Base (MB) représente la dépense énergétique basale approximative requise pour maintenir les fonctions physiologiques vitales au repos complet. Selon les travaux d\'Elia (1992) et de Gallagher et al. (1998), les organes internes représentent l\'essentiel du MB malgré moins de 6% de la masse corporelle : le foie ~20–22%, le cerveau ~19–20%, le muscle squelettique ~20–22%, le cœur et les reins ~15–17%, et les tissus résiduels ~20–24%. Un apport calorique chroniquement très inférieur aux besoins de repos peut entraîner une thermogenèse adaptative et une baisse progressive de la dépense énergétique de repos au fil du temps.',
        limitationsTitle: 'Variabilité des Équations : Mifflin vs Katch-McArdle',
        limitationsText: 'La formule de Mifflin-St Jeor se base sur le poids, la taille, l\'âge et le sexe, avec une marge de précision de ±10% en population générale. Toutefois, le tissu adipeux étant métaboliquement peu actif (~4,5 kcal/kg/jour) face au muscle (~13 kcal/kg/jour), les sportifs musclés ont intérêt à utiliser la formule de Katch-McArdle fondée sur la masse maigre : MB = 370 + (21,6 × masse maigre en kg).',
        medicalNoticeTitle: 'Avis Médical et Bilan Endocrinien',
        medicalNoticeText: 'Les valeurs calculées reflètent les normes statistiques chez l\'adulte euthyroïdien. Les dysfonctionnements tels que l\'hypothyroïdie ou l\'hyperthyroïdie modifient profondément la dépense basale. En cas de fatigue inexpliquée ou de blocage pondéral, consultez un médecin ou un endocrinologue.'
      },
      de: {
        domain: 'bmr',
        sectionTitle: 'Leitfaden zum Grundumsatz & Organenergiebedarf',
        sectionSubtitle: 'Physiologischer Minimalbedarf, Kalorienverbrauch lebenswichtiger Organe und endokrine Regulation.',
        interpretationTitle: 'Energieaufteilung der Organe & Der Unverzichtbare Grundumsatz',
        interpretationText: 'Der Grundumsatz (BMR) beziffert den ungefähren Basis-Energieverbrauch, der zur Aufrechterhaltung lebenswichtiger Funktionen bei völliger Ruhe erforderlich ist. Nach Studien von Elia (1992) und Gallagher et al. (1998) verbrauchen die inneren Organe den Großteil des BMR, obwohl sie unter 6% des Körpergewichts ausmachen: die Leber ~20–22%, das Gehirn ~19–20%, die Skelettmuskulatur ~20–22%, Herz und Nieren ~15–17% und übrige Gewebe ~20–24%. Eine chronische Zufuhr weit unter dem Ruhebedarf kann über längere Zeit zu adaptiver Thermogenese und einer Absenkung des Ruheenergieverbrauchs führen.',
        limitationsTitle: 'Formelunterschiede: Mifflin-St Jeor vs. Katch-McArdle',
        limitationsText: 'Die Mifflin-St Jeor-Formel stützt sich auf Gesamtgewicht, Größe, Alter und Geschlecht mit einer Genauigkeit von ±10% für die Allgemeinbevölkerung. Da Fettgewebe mit ~4,5 kcal/kg/Tag metabolisch deutlich inaktiver ist als Muskelgewebe (~13 kcal/kg/Tag), liefert bei trainierten Athleten die Katch-McArdle-Formel präzisere Ergebnisse: BMR = 370 + (21,6 × Magermasse in kg).',
        medicalNoticeTitle: 'Medizinischer Hinweis zur Stoffwechselgesundheit',
        medicalNoticeText: 'Die berechneten BMR-Werte spiegeln statistische Richtwerte für schilddrüsengesunde Erwachsene wider. Erkrankungen wie Hypothyreose oder Hyperthyreose verändern den zellulären Energieverbrauch maßgeblich. Bei unerklärlichen Gewichtsschwankungen oder chronischer Erschöpfung wird ein ärztlicher Schilddrüsentest empfohlen.'
      },
      ko: {
        domain: 'bmr',
        sectionTitle: '기초대사량(BMR) 및 장기별 에너지 소비 가이드',
        sectionSubtitle: '생명 유지를 위한 최소 대사 기준치, 내부 장기별 칼로리 소모 및 내분비계 조절 기전 이해.',
        interpretationTitle: '주요 장기별 에너지 분배와 타협할 수 없는 기초대사량 기준선',
        interpretationText: '기초대사량(BMR)은 완전한 안정 상태에서 생명 유지에 필요한 대략적인 기초 에너지 소비량을 의미합니다. Elia(1992)와 Gallagher 등(1998)의 연구에 따르면, 내부 장기는 체중의 6% 미만에 불과하지만 기초대사량의 대부분을 차지합니다: 간 ~20–22%, 뇌 ~19–20%, 골격근 ~20–22%, 심장 및 신장 ~15–17%, 기타 조직 ~20–24%. 안정 시 필요량보다 현저히 적은 칼로리를 만성적으로 섭취할 경우 시간이 지남에 따라 적응성 열발생과 휴식기 에너지 소비량 감소가 나타날 수 있습니다.',
        limitationsTitle: '산출 공식별 특성: 미플린-세인트 지어 vs 캐치-맥아들',
        limitationsText: 'Mifflin-St Jeor 공식은 일반 성인 기준 ±10%의 높은 정확도를 보입니다. 그러나 체지방 조직의 휴식기 에너지 소비량(~4.5 kcal/kg/일)은 제지방 근육 조직(~13 kcal/kg/일)에 비해 훨씬 적으므로, 근육량이 많거나 체지방률 편차가 큰 경우에는 순수 제지방량을 반영하는 Katch-McArdle 공식[BMR = 370 + (21.6 × 제지방량 kg)]을 활용하는 것이 더욱 정확합니다.',
        medicalNoticeTitle: '대사 건강 및 내분비계 임상 안내',
        medicalNoticeText: '계산된 BMR 수치는 갑상선 기능이 정상인 성인의 통계적 평균치입니다. 갑상선기능저하증(대사 저하), 갑상선기능항진증(대사 급증) 등의 내분비 질환은 세포 에너지 소모량을 크게 변화시킵니다. 원인 불명의 급격한 체중 변화나 만성 피로가 동반될 경우 내분비내과 전문의와 상담하여 혈액 검사(TSH, 유리 T3/T4)를 받아보시기 바랍니다.'
      },
      hi: {
        domain: 'bmr',
        sectionTitle: 'बेसल मेटाबॉलिज्म एवं अंग ऊर्जा आवश्यकता गाइड',
        sectionSubtitle: 'शारीरिक मेटाबॉलिक न्यूनतम सीमा, आंतरिक अंगों की कैलोरी खपत और अंतःस्रावी नियंत्रण को समझें।',
        interpretationTitle: 'अंगों द्वारा ऊर्जा विभाजन एवं अनिवार्य न्यूनतम मेटाबॉलिक सीमा',
        interpretationText: 'बेसल मेटाबॉलिक रेट (BMR) पूर्ण विश्राम की स्थिति में जीवन के आवश्यक कार्यों को बनाए रखने के लिए आवश्यक लगभग आधारभूत ऊर्जा व्यय को दर्शाता है। एलिया (1992) और गैलाघर एट अल (1998) के शोध के अनुसार, आंतरिक अंग शरीर के वजन के 6% से भी कम होने के बावजूद अधिकांश BMR का उपभोग करते हैं: यकृत ~20–22%, मस्तिष्क ~19–20%, मांसपेशियां ~20–22%, हृदय और गुर्दे ~15–17%, और अन्य ऊतक ~20–24%। विश्राम की जरूरतों से काफी कम कैलोरी का लगातार सेवन करने से समय के साथ अडैप्टिव थर्मोजेनेसिस और ऊर्जा व्यय में क्रमिक कमी हो सकती है।',
        limitationsTitle: 'पूर्वानुमान सूत्रों में भिन्नता: मिफ्लिन बनाम कैच-मैकआर्डल',
        limitationsText: 'मिफ्लिन-सेंट जेओर फॉर्मूला सामान्य आबादी के लिए ±10% सटीक है। हालांकि, चूंकि वसा ऊतक (~4.5 कैलोरी/किग्रा/दिन) मांसपेशियों (~13 कैलोरी/किग्रा/दिन) की तुलना में बहुत कम सक्रिय है, इसलिए एथलीटों के लिए लीन बॉडी मास पर आधारित कैच-मैकआर्डल फॉर्मूला [BMR = 370 + (21.6 × लीन मास किग्रा)] अधिक सटीक परिणाम देता है।',
        medicalNoticeTitle: 'मेटाबॉलिक स्वास्थ्य एवं अंतःस्रावी सूचना',
        medicalNoticeText: 'यह BMR मान सामान्य थायरॉयड स्वास्थ्य वाले वयस्कों के लिए सांख्यिकीय अनुमान हैं। हाइपोथायरायडिज्म (कम मेटाबॉलिज्म) या हाइपरथायरायडिज्म (तेज मेटाबॉलिज्म) जैसी स्थितियां ऊर्जा व्यय को बदल देती हैं। अकारण वजन परिवर्तन या अत्यधिक थकान होने पर एंडोक्रिनोलॉजिस्ट से परामर्श लें।'
      }
    },

metabolic: {
      en: {
        domain: 'metabolic',
        sectionTitle: 'Weight Equilibrium & Scale Calibration Guide',
        sectionSubtitle: 'How to verify your true weight-stability intake across 21 days.',
        interpretationTitle: 'Finding Your Personal Equilibrium Point',
        interpretationText: 'Maintenance calories represent energy equilibrium: the daily calorie intake at which average body fat and scale weight remain level over weeks. Unlike structured fat-loss diets, maintaining weight supports full gym recovery, thyroid balance, and comfortable hunger signals—making it an ideal baseline before starting a cut or during scheduled diet breaks.',
        limitationsTitle: 'Verifying Formula Output With 3-Week Averages',
        limitationsText: 'Predictive equations land within roughly 10% to 15% of measured lab expenditure for most adults. Because day-to-day scale weight swings with sodium, carbohydrates, and hydration, test your calculated maintenance number for 14 to 21 days by comparing weekly morning averages and adjusting by 150 kcal if your trend drifts.',
        medicalNoticeTitle: 'Maintenance Calibration Notice',
        medicalNoticeText: 'Weight-stability targets apply to healthy adults. Unexplained weight shifts despite steady eating should be evaluated by a physician.'
      },
      es: {
        domain: 'metabolic',
        sectionTitle: 'Gasto Energético y Calibración Metabólica',
        sectionSubtitle: 'Fundamentos científicos de la tasa metabólica basal y los factores de actividad.',
        interpretationTitle: 'Ecuación de Mifflin-St Jeor y Factores de Actividad',
        interpretationText: 'La Tasa Metabólica Basal (TMB) cuantifica la energía mínima que el cuerpo consume para mantener funciones vitales en reposo absoluto. El Gasto Energético Total Diario (TDEE) añade el gasto derivado de la actividad física mediante factores multiplicadores (1.2 a 1.725). Consumir las calorías de mantenimiento mantiene el peso estable.',
        limitationsTitle: 'Variabilidad Biológica en las Ecuaciones Predictivas',
        limitationsText: 'Las ecuaciones predictivas conllevan un margen de error fisiológico del ±10% al ±15%. Factores como la masa muscular magra, la función tiroidea y la termogénesis inducida por la dieta varían entre individuos. Ajuste su ingesta observando la tendencia de peso durante 3 o 4 semanas.',
        medicalNoticeTitle: 'Aviso Nutricional',
        medicalNoticeText: 'Estos cálculos son estimaciones educativas. Personas con trastornos metabólicos o endocrinos deben consultar a un dietista-nutricionista antes de realizar déficits calóricos significativos.'
      },
      fr: {
        domain: 'metabolic',
        sectionTitle: 'Dépense Énergétique et Étalonnage Métabolique',
        sectionSubtitle: 'Principes scientifiques du métabolisme de base et des coefficients d’activité.',
        interpretationTitle: 'Équation de Mifflin-St Jeor et Coefficients d’Activité',
        interpretationText: 'Le Métabolisme de Base (MB) correspond à l’énergie vitale nécessaire au fonctionnement des organes au repos absolu. La Dépense Énergétique Journalière (DEJ) intègre les coefficients d’activité (1,2 à 1,725). Un apport calorique équivalent à la DEJ permet de stabiliser le poids corporel.',
        limitationsTitle: 'Variabilité Biologique des Équations Prédictives',
        limitationsText: 'Les formules mathématiques comportent une marge de variation d’environ ±10 % à ±15 % par rapport à la calorimétrie indirecte. Le profil génétique, la fonction thyroïdienne et la masse musculaire influencent la dépense réelle. Suivez votre poids sur 3 à 4 semaines pour ajuster vos apports.',
        medicalNoticeTitle: 'Recommandation Diététique',
        medicalNoticeText: 'Ce résultat est une estimation informative. En cas de pathologie métabolique ou de troubles du comportement alimentaire, consultez un médecin ou un diététicien-nutritionniste.'
      },
      de: {
        domain: 'metabolic',
        sectionTitle: 'Energieverbrauch & Stoffwechsel-Kalibrierung',
        sectionSubtitle: 'Wissenschaftliche Grundlagen des Grundumsatzes und der Aktivitätsfaktoren.',
        interpretationTitle: 'Mifflin-St Jeor-Gleichung & Aktivitätsmultiplikatoren',
        interpretationText: 'Der Grundumsatz (BMR) beziffert die minimale Energiemenge, die der Organismus in völliger Ruhe zur Aufrechterhaltung der Vitalfunktionen benötigt. Der Gesamtenergiebedarf (TDEE) berücksichtigt zusätzlich den Lebensstil durch Aktivitätsfaktoren (1,2 bis 1,725). Bei ausgeglichener Kalorienzufuhr bleibt das Körpergewicht stabil.',
        limitationsTitle: 'Biologische Schwankungsbreite mathematischer Formeln',
        limitationsText: 'Prädiktive Formeln weisen eine natürliche biologische Abweichung von etwa ±10 % bis ±15 % auf. Muskelmasse, Schilddrüsenhormone und adaptive Thermogenese beeinflussen den tatsächlichen Verbrauch. Beobachten Sie Ihren Gewichtsverlauf über 3 bis 4 Wochen zur Feinjustierung.',
        medicalNoticeTitle: 'Ernährungsmedizinischer Hinweis',
        medicalNoticeText: 'Berechnete Kalorienwerte bieten eine rechnerische Richtschnur. Bei Stoffwechselerkrankungen oder Essstörungen sollte vor einer Ernährungsumstellung ärztlicher Rat eingeholt werden.'
      },
      ko: {
        domain: 'metabolic',
        sectionTitle: '에너지 소비량 및 대사율 산출 가이드',
        sectionSubtitle: '기초대사량 공식 및 신체 활동 계수의 과학적 산출 원리를 안내합니다.',
        interpretationTitle: 'Mifflin-St Jeor 공식과 일일 총 에너지 소비량(TDEE)',
        interpretationText: '기초대사량(BMR)은 생명 유지(호흡, 혈액 순환, 세포 재생)에 필요한 최소한의 안정 시 열량입니다. TDEE는 여기에 일상 활동 계수(1.2 ~ 1.725)를 곱하여 산출됩니다. 유지 칼로리만큼 섭취하면 체중이 안정적으로 유지됩니다.',
        limitationsTitle: '생리학적 예측 오차와 개인별 편차',
        limitationsText: '수학적 대사 방정식은 간접 열량 측정법 대비 통상 ±10% ~ ±15%의 예측 편차를 가집니다. 갑상선 호르몬 수치, 근육량 비율, 식후 열생성 등에 따라 실제 소비량이 달라지므로 3~4주간의 체중 변화 추이를 보며 섭취량을 미세 조정하는 것이 권장됩니다.',
        medicalNoticeTitle: '영양 상담 안내',
        medicalNoticeText: '본 수치는 교육용 가이드라인입니다. 대사 질환이나 식이 장애가 있는 경우 급격한 칼로리 제한 전에 공인 영양사 또는 내분비내과 전문의와 상담하세요.'
      },
      hi: {
        domain: 'metabolic',
        sectionTitle: 'ऊर्जा खपत एवं चयापचय गणना',
        sectionSubtitle: 'बेसल मेटाबोलिक दर और शारीरिक गतिविधि गुणक के वैज्ञानिक आधार।',
        interpretationTitle: 'मिफलिन-सेंट जियोर समीकरण और दैनिक ऊर्जा व्यय (TDEE)',
        interpretationText: 'बेसल मेटाबोलिक दर (BMR) शरीर के अंगों को सुचारू रखने के लिए आवश्यक न्यूनतम ऊर्जा है। दैनिक ऊर्जा व्यय (TDEE) में गतिविधि गुणक (1.2 से 1.725) शामिल होते हैं। अपने रखरखाव कैलोरी के बराबर खाने से वजन स्थिर रहता है।',
        limitationsTitle: 'पूर्वानुमान सूत्रों में शारीरिक भिन्नता',
        limitationsText: 'गणितीय सूत्रों में लगभग ±10% से ±15% की प्राकृतिक भिन्नता हो सकती है। मांसपेशी द्रव्यमान, थायरॉयड स्तर और व्यक्तिगत चयापचय वास्तविक खपत को प्रभावित करते हैं। सटीक आवश्यकता जानने के लिए 3 से 4 सप्ताह तक वजन के रुझान की निगरानी करें।',
        medicalNoticeTitle: 'पोषण सलाह अस्वीकरण',
        medicalNoticeText: 'यह गणना केवल शैक्षिक मार्गदर्शन के लिए है। किसी भी बड़े कैलोरी बदलाव से पहले योग्य पोषण विशेषज्ञ या डॉक्टर से सलाह लें।'
      }
    },
    bodycomp: {
      en: {
        domain: 'bodycomp',
        sectionTitle: 'Body Fat & Muscle Composition Guide',
        sectionSubtitle: 'How tape measurements, DEXA scans, and body fat numbers compare.',
        interpretationTitle: 'US Navy Tape Method vs. Clinical Scans',
        interpretationText: 'The US Navy method estimates body fat using a soft tape measure and your height. It compares your waist and neck size to find your body density. In tests with DEXA scans, this method proved reliable for most adults. It gives a clearer picture of your fitness than scale weight alone.',
        limitationsTitle: 'How to Measure Accurately',
        limitationsText: 'Good results come from measuring the exact same spots each time. Measure your neck just below your throat. Men should measure the waist level with the belly button. Women should measure the waist at the narrowest point and hips at the widest point. Keep the tape flat and snug, not tight.',
        medicalNoticeTitle: 'Health & Body Composition Notice',
        medicalNoticeText: 'Body fat shows your fitness better than scale weight alone. It separates lean muscle from stored fat. Talk to your doctor if you need full clinical body scans.'
      },
      es: {
        domain: 'bodycomp',
        sectionTitle: 'Métodos de Medición de Grasa Corporal y Guía Anatómica',
        sectionSubtitle: 'Método US Navy, densitometría DEXA, pesaje hidrostático y técnica de medición.',
        interpretationTitle: 'Método de la Marina de EE. UU. vs. Estándares de Laboratorio (DEXA e Hidrostático)',
        interpretationText: 'El método de perímetros de la Marina de EE. UU. (Hodgdon y Beckett, 1984) estima el porcentaje de grasa mediante perímetros corporales y estatura. Relacionando la diferencia abdomen-cuello, la ecuación modela la densidad corporal (Db) para derivar la grasa mediante la fórmula de Siri. Frente al pesaje hidrostático y la absorciometría DEXA, presenta una correlación de r ≈ 0.85 a 0.90 con un error estándar de solo 3% a 3.5%.',
        limitationsTitle: 'Ubicación Anatómica de la Cinta y Diferencias con Bioimpedancia (BIA)',
        limitationsText: 'La precisión requiere ubicar la cinta rigurosamente: (1) Cuello: justo debajo de la manzana de Adán; (2) Cintura hombres: horizontal a nivel del ombligo tras una espiración normal; (3) Cintura mujeres: en el punto más estrecho del torso; (4) Caderas mujeres: en la máxima prominencia glútea. A diferencia de las básculas de bioimpedancia (BIA), que oscilan con la hidratación o el café, el método de perímetros no se altera por fluctuaciones de líquidos.',
        medicalNoticeTitle: 'Aviso sobre Riesgo Cardiometabólico y Composición Corporal',
        medicalNoticeText: 'El porcentaje de grasa corporal predice el riesgo metabólico con mayor exactitud que el peso o el IMC al aislar la grasa visceral. Para deportistas de élite o patologías metabólicas, el escaneo DEXA hospitalario constituye el estándar de referencia absoluto.'
      },
      fr: {
        domain: 'bodycomp',
        sectionTitle: 'Méthodes de Mesure de Graisse Corporelle et Repères Anatomiques',
        sectionSubtitle: 'Méthode US Navy, absorptiométrie DEXA, pesée hydrostatique et technique de mesure.',
        interpretationTitle: 'Méthode US Navy vs Standards de Laboratoire (DEXA et Pesée Hydrostatique)',
        interpretationText: 'La méthode anthropométrique de l’US Navy (Hodgdon et Beckett, 1984) évalue le taux de masse grasse à partir des circonférences et de la taille. En confrontant l’abdomen au cou, l’équation modélise la densité corporelle (Db) convertie par la formule de Siri. Face à la pesée hydrostatique et au scanner DEXA, elle démontre une excellente corrélation (r ≈ 0,85 à 0,90) avec un écart moyen de 3 à 3,5 % chez l’adulte.',
        limitationsTitle: 'Repères Anatomiques du Ruban et Différences avec l’Impédancemétrie (BIA)',
        limitationsText: 'La précision exige une pose anatomique rigoureuse : (1) Cou : immédiatement sous la pomme d’Adam ; (2) Taille homme : horizontalement au niveau du nombril en fin d’expiration normale ; (3) Taille femme : au niveau le plus étroit du buste ; (4) Hanches femme : à la circonférence fessière maximale. Contrairement aux balances à impédancemétrie (BIA) sensibles à l’eau et au café, les mesures au ruban ne subissent pas les variations hydriques immédiates.',
        medicalNoticeTitle: 'Avis Médical sur la Composition Corporelle',
        medicalNoticeText: 'Le pourcentage de masse grasse reflète le profil cardiométabolique bien plus fidèlement que le simple IMC. Pour les sportifs d’élite ou le suivi médicalisé, l’ostéodensitométrie DEXA hospitalière demeure la référence absolue.'
      },
      de: {
        domain: 'bodycomp',
        sectionTitle: 'Körperfett-Messmethoden & Anatomischer Leitfaden',
        sectionSubtitle: 'US-Navy-Methode, DEXA-Scans, hydrostatisches Wiegen und Messtechnik.',
        interpretationTitle: 'US-Navy-Umfangsmethode vs. Laborstandards (DEXA & Hydrostatik)',
        interpretationText: 'Die US-Navy-Methode (Hodgdon & Beckett, 1984) schätzt den Körperfettanteil über anatomische Umfangsmaße und Körpergröße. Über die Differenz von Bauch- und Nackenumfang berechnet die Formel die Körperdichte (Db), welche über die Siri-Gleichung in Körperfett umgerechnet wird. In Vergleichsstudien mit DEXA und hydrostatischem Wiegen erreicht die Methode eine Korrelation von r ≈ 0,85 bis 0,90 bei einem Standardfehler von 3 % bis 3,5 %.',
        limitationsTitle: 'Anatomische Maßband-Platzierung & Abgrenzung zur Bioimpedanz (BIA)',
        limitationsText: 'Exakte Ergebnisse erfordern standardisierte Messpunkte: (1) Nacken: unmittelbar unterhalb des Kehlkopfs; (2) Taille Männer: horizontal auf Nabelhöhe nach normaler Ausatmung; (3) Taille Frauen: an der schmalsten Stelle des Rumpfes; (4) Hüfte Frauen: an der breitesten Stelle des Gesäßes. Im Gegensatz zu Bioimpedanz-Waagen (BIA), die stark auf Kaffeekonsum oder Flüssigkeitsschwankungen reagieren, bleiben Umfangsmessungen unbeeinflusst vom akuten Wasserhaushalt.',
        medicalNoticeTitle: 'Klinischer Hinweis zu Kardiometabolischem Risiko',
        medicalNoticeText: 'Der prozentuale Körperfettanteil liefert eine überlegene Aussagekraft gegenüber dem bloßen Skalengewicht oder Standard-BMI. Für klinische Fragestellungen oder Leistungssportler bietet der DEXA-Scan die höchste diagnostische Präzision.'
      },
      ko: {
        domain: 'bodycomp',
        sectionTitle: '체지방률 측정 방식 비교 및 인체 계측 임상 가이드',
        sectionSubtitle: '미 해군(US Navy) 둘레 측정법, DEXA 스캔, 수중 체밀도법 및 정밀 측정 위치 안내.',
        interpretationTitle: '미 해군(US Navy) 둘레법 대 정밀 검사(DEXA 및 수중 체밀도법) 비교',
        interpretationText: '미 해군 체지방 측정법(1984년 해군 건강연구센터 Hodgdon & Beckett 개발)은 신체 둘레와 신장을 이용하여 체지방률을 추정합니다. 복부(허리)와 목둘레의 비율 차이를 통해 신체 밀도(Db)를 산출하고 이를 Siri 공식에 대입하여 최종 체지방률을 구합니다. 4구획 모델 표준인 수중 체밀도법 및 임상 DEXA 스캔과의 상관계수는 r ≈ 0.85~0.90에 달하며 평균 표준 오차는 3%~3.5% 수준으로 매우 신뢰성이 높습니다.',
        limitationsTitle: '해부학적 표준 측정 부위 및 생체전기임피던스(BIA) 인바디와의 차이',
        limitationsText: '정확한 측정을 위해 엄격한 부위 선정이 필수적입니다: (1) 목둘레: 목젖(후두 융기) 바로 아랫부분을 수평 측정; (2) 남성 허리둘레: 숨을 편안히 내쉰 상태에서 배꼽 높이 수평 측정; (3) 여성 허리둘레: 갈비뼈와 골반 사이 가장 잘록한 부위; (4) 여성 엉덩이둘레: 둔부의 가장 넓은 돌출 부위. 체내 수분량, 염분 섭취, 카페인에 따라 수치가 요동치는 가정용 BIA 체지방계와 달리, 줄자 둘레법은 단기 수분 변동에 영향을 받지 않습니다.',
        medicalNoticeTitle: '심장대사 위험도 및 체성분 평가 안내',
        medicalNoticeText: '체지방률은 체중이나 표준 BMI보다 심혈관 및 대사 질환 위험을 훨씬 정확하게 반영합니다. 내장지방과 피하지방의 정밀 구분이 필요한 환자나 엘리트 선수는 병원 DEXA 검사를 통해 정밀 체조직 분포를 확인하십시오.'
      },
      hi: {
        domain: 'bodycomp',
        sectionTitle: 'बॉडी फैट मापन विधियां एवं शारीरिक गाइड',
        sectionSubtitle: 'अमेरिकी नौसेना विधि, डेक्सा (DEXA) स्कैन, हाइड्रोस्टैटिक वजन और सटीक नाप तकनीक।',
        interpretationTitle: 'अमेरिकी नौसेना विधि बनाम प्रयोगशाला मानक (DEXA और हाइड्रोस्टैटिक)',
        interpretationText: 'अमेरिकी नौसेना परिधि विधि (हॉजडन और बेकेट, 1984) शारीरिक परिधियों और ऊंचाई का उपयोग करके बॉडी फैट का सटीक अनुमान लगाती है। पेट और गर्दन के अनुपात से शारीरिक घनत्व (Db) की गणना होती है, जिसे सिरी समीकरण द्वारा वसा प्रतिशत में बदला जाता है। अस्पताल के डेक्सा स्कैन और पानी के अंदर वजन मापने की तकनीकों के मुकाबले यह विधि 85% से 90% सटीक बैठती है (मानक त्रुटि केवल 3% से 3.5%)।',
        limitationsTitle: 'फीते का सही शारीरिक स्थान एवं बायोइम्पीडेंस (BIA) से अंतर',
        limitationsText: 'सटीक परिणाम के लिए फीते का सही स्थान आवश्यक है: (1) गर्दन: एडम्स एप्पल के ठीक नीचे; (2) पुरुष कमर: सामान्य सांस छोड़ने के बाद नाभि के स्तर पर क्षैतिज; (3) महिला कमर: पसलियों और कूल्हे के बीच सबसे संकरा भाग; (4) महिला कूल्हे: नितंबों का सबसे चौड़ा भाग। बायोइम्पीडेंस (BIA) मशीनों के विपरीत जो पानी या कॉफी पीने से बदल जाती हैं, फीते की नाप तात्कालिक पानी के उतार-चढ़ाव से अप्रभावित रहती है।',
        medicalNoticeTitle: 'हृदय एवं चयापचय स्वास्थ्य सूचना',
        medicalNoticeText: 'बॉडी फैट प्रतिशत तराजू के वजन या बीएमआई की तुलना में आंतरिक स्वास्थ्य का बहुत बेहतर सूचक है। चिकित्सीय आवश्यकताओं या पेशेवर एथलीटों के लिए अस्पताल का डेक्सा स्कैन अंतिम स्वर्ण मानक है।'
      }
    },
    hrzones: {
      en: {
        domain: 'hrzones',
        sectionTitle: 'Standard 5-Zone Cardiovascular Training Guide',
        sectionSubtitle: 'Target intensities, aerobic base development, and the Fox & Haskell %HRmax model.',
        interpretationTitle: 'The 5-Zone Cardiovascular Model & Aerobic Development',
        interpretationText: 'Heart rate training zones split your workout effort into five clear levels. Each zone uses a percentage of your maximum heart rate. Zone 1 is an easy warmup that helps blood flow. Zone 2 is an easy pace where you can still talk. It builds your endurance and burns fat for fuel. Zone 3 is a steady tempo pace. Zone 4 is a hard pace near your limits. Zone 5 is an all-out sprint. Doing most of your workouts in Zone 2 builds great stamina without wearing you out.',
        limitationsTitle: 'Fox Equation Variance, Tanaka Model & Cardiac Drift',
        limitationsText: 'The standard formula (220 minus your age) gives a good baseline for most people. However, heart rates can vary by 10 to 12 beats per person. During long workouts in warm weather, your heart rate can rise slowly even if you keep the same pace. This happens as your body works harder to stay cool.',
        medicalNoticeTitle: 'Cardiovascular Clearance & Exercise Screening',
        medicalNoticeText: 'Check with your doctor before starting very hard sprint training, especially if you take heart medications or have high blood pressure.'
      },
      es: {
        domain: 'hrzones',
        sectionTitle: 'Guía del Modelo Cardiovascular de 5 Zonas de Entrenamiento',
        sectionSubtitle: 'Intensidades objetivo, desarrollo de base aeróbica y fórmula estándar %FCmax.',
        interpretationTitle: 'El Modelo de 5 Zonas y Fisiología del Entrenamiento Aeróbico',
        interpretationText: 'El sistema cardiovascular de cinco zonas clasifica la intensidad según el porcentaje de la frecuencia cardíaca máxima (%FCmax). La Zona 1 (50–60%) facilita la recuperación activa y el flujo sanguíneo sin impacto articular. La Zona 2 (60–70%) es el pilar de la resistencia aeróbica, optimizando la biogénesis mitocondrial y la oxidación de ácidos grasos. La Zona 3 (70–80%) consolida el ritmo de carrera y la resistencia glucolítica, mientras que la Zona 4 (80–90%) entrena el umbral de lactato. La Zona 5 (90–100%) desarrolla la potencia aeróbica máxima (VO2 máx). Priorizar el volumen en Zona 2 permite acumular adaptaciones de resistencia con baja sobrecarga neuromuscular.',
        limitationsTitle: 'Variabilidad de la Fórmula de Fox, Modelo Tanaka y Deriva Cardíaca',
        limitationsText: 'La ecuación clásica de Fox (220 - Edad) sirve como referencia estándar en pulsómetros y gimnasios, con una dispersión biológica de ±10 a 12 lpm. Atletas experimentados o personas de mayor edad a menudo emplean la ecuación de Tanaka (208 - 0,7 × Edad) para mayor correspondencia con pruebas de esfuerzo. Además, sesiones prolongadas provocan deriva cardíaca (elevación del pulso por termorregulación y deshidratación sin incremento de velocidad).',
        medicalNoticeTitle: 'Aprobación Médica y Seguridad en Ejercicio Intenso',
        medicalNoticeText: 'Solicite valoración cardiológica previa a entrenamientos de alta intensidad en Zonas 4 y 5, especialmente si presenta hipertensión, antecedentes vasculares o consume fármacos moduladores del pulso (como betabloqueantes).'
      },
      fr: {
        domain: 'hrzones',
        sectionTitle: 'Guide du Modèle Cardiovasculaire à 5 Zones d’Entraînement',
        sectionSubtitle: 'Intensités cibles, développement de l’endurance fondamentale et modèle %FCmax.',
        interpretationTitle: 'Le Modèle à 5 Zones et la Physiologie de l’Endurance Aérobie',
        interpretationText: 'Les cinq zones cardiorespiratoires structurent l’effort en fonction du pourcentage de la fréquence cardiaque maximale (%FCmax). La Zone 1 (50–60 %) stimule la récupération active et l’irrigation capillaire. La Zone 2 (60–70 %) constitue le socle fondamental de l’endurance, favorisant la multiplication des mitochondries et l’utilisation préférentielle des lipides. La Zone 3 (70–80 %) améliore l’endurance active et le débit cardiaque, tandis que la Zone 4 (80–90 %) cible le seuil d’accumulation du lactate. La Zone 5 (90–100 %) sollicite la consommation maximale d’oxygène (VO2 max). Axer l’entraînement majoritairement sur la Zone 2 permet de bâtir une condition physique durable sans épuiser le système nerveux.',
        limitationsTitle: 'Écart-Type de la Formule de Fox, Modèle Tanaka et Dérive Cardiaque',
        limitationsText: 'La formule traditionnelle de Fox et Haskell (220 - Âge) offre un repère commode mais comporte une variation naturelle de ±10 à 12 bpm. Des modèles alternatifs comme celui de Tanaka (208 - 0,7 × Âge) peuvent offrir une précision accrue chez les seniors ou sportifs réguliers. Par ailleurs, la dérive cardiaque (augmentation progressive du rythme liée à la déshydratation et à la chaleur) doit être prise en compte lors des sorties longues.',
        medicalNoticeTitle: 'Avis Cardiologique et Précautions d’Effort',
        medicalNoticeText: 'Consultez un médecin avant d’aborder les intensités maximales en Zones 4 et 5, particulièrement en présence de facteurs de risque cardiovasculaire ou de traitements modulant la fréquence cardiaque.'
      },
      de: {
        domain: 'hrzones',
        sectionTitle: 'Leitfaden zum klassischen 5-Zonen-Herzfrequenztraining',
        sectionSubtitle: 'Belastungsintensitäten, aerobe Basisentwicklung und das Fox-%HFmax-Modell.',
        interpretationTitle: 'Das 5-Zonen-Modell & Physiologie der aeroben Leistungsfähigkeit',
        interpretationText: 'Das klassische Fünf-Zonen-System unterteilt die kardiovaskuläre Belastung anhand des Prozentsatzes der maximalen Herzfrequenz (%HFmax). Zone 1 (50–60 %) dient der aktiven Regeneration und fördert die kapillare Durchblutung. Zone 2 (60–70 %) bildet das Fundament der Grundlagenausdauer mit optimaler mitochondrialer Fettoxidation. Zone 3 (70–80 %) schult das aerobe Tempovermögen, während Zone 4 (80–90 %) die anaerobe Laktatschwelle trainiert. Zone 5 (90–100 %) fordert das Herz-Kreislauf-System im Bereich der maximalen Sauerstoffaufnahme (VO2 max). Ein Trainingsaufbau mit hohem Zone-2-Anteil sichert langfristige Ausdaueranpassungen bei minimiertem Überlastungsrisiko.',
        limitationsTitle: 'Streuung der Fox-Formel, Tanaka-Gleichung & kardialer Drift',
        limitationsText: 'Die Standardformel nach Fox (220 - Alter) dient als weltweiter Richtwert für Fitnessgeräte, besitzt jedoch eine statistische Streuung von ca. ±10 bis 12 S/min. Alternativen wie die Tanaka-Formel (208 - 0,7 × Alter) spiegeln das Belastungsprofil älterer oder trainierter Sportler oft präziser wider. Bei langen Trainingseinheiten tritt zudem der „kardiale Drift“ auf, bei dem die Herzfrequenz durch Wärmestau und Flüssigkeitsverlust trotz gleichbleibendem Tempo ansteigt.',
        medicalNoticeTitle: 'Kardiologische Freigabe & Belastungshinweis',
        medicalNoticeText: 'Lassen Sie intensive Belastungen in den Zonen 4 und 5 sportärztlich abklären, insbesondere bei Vorerkrankungen, Hypertonie oder der Einnahme pulssenkender Medikamente.'
      },
      ko: {
        domain: 'hrzones',
        sectionTitle: '표준 5단계 심혈관 운동 심박수 존 가이드',
        sectionSubtitle: '운동 강도 분할, 유산소 기초 지구력 및 Fox & Haskell %HRmax 모델 분석.',
        interpretationTitle: '5단계 심박수 구간과 유산소 대사 생리학',
        interpretationText: '심폐 훈련 5개 영역은 최대 심박수 백분율(%HRmax)을 기준으로 운동 강도를 체계적으로 분류합니다. Zone 1(50~60%)은 적극적 회복과 관절 부담 없는 모세혈관 순환을 돕습니다. Zone 2(60~70%)는 유산소 기초 지구력의 핵심으로, 미토콘드리아 생합성과 지속 가능한 지방 산화를 극대화합니다. Zone 3(70~80%)은 템포 지구력을 키우고, Zone 4(80~90%)는 젖산 역치 구간으로 무산소 내성을 강화합니다. Zone 5(90~100%)는 최대 산소섭취량(VO2 max) 파워를 발휘하는 최고 강도 구간입니다. 주간 운동량의 상당 부분을 Zone 2에 배치하면 만성 피로 없이 견고한 심폐 능력을 구축할 수 있습니다.',
        limitationsTitle: 'Fox 공식의 편차, Tanaka 모델 및 심박 표류 현상',
        limitationsText: '전통적인 Fox 공식(220 - 나이)은 전 세계 피트니스 기기 표준으로 널리 사용되지만, 개인별로 약 ±10~12 bpm의 생리적 편차가 존재합니다. 숙련된 지구력 운동선수나 장년층의 경우 Tanaka 공식(208 - 0.7 × 나이)이 실험실 수치에 더 근접할 수 있습니다. 또한 장시간 운동 시 탈수와 체온 상승으로 페이스 변화 없이 심박수가 서서히 오르는 심박 표류(cardiac drift) 현상을 고려해야 합니다.',
        medicalNoticeTitle: '심혈관 건강 및 고강도 운동 전 의학적 확인',
        medicalNoticeText: 'Zone 4 및 Zone 5의 고강도 심폐 인터벌 운동을 시작하기 전, 특히 고혈압이나 심혈관 질환 병력이 있는 경우 전문의의 운동 부하 검사 및 상담을 권장합니다.'
      },
      hi: {
        domain: 'hrzones',
        sectionTitle: 'मानक 5-ज़ोन कार्डियोवैस्कुलर ट्रेनिंग गाइड',
        sectionSubtitle: 'लक्षित व्यायाम तीव्रता, एरोबिक बेस विकास और फॉक्स %HRmax मॉडल।',
        interpretationTitle: '5-ज़ोन कार्डियो मॉडल और एरोबिक विकास का शरीर विज्ञान',
        interpretationText: 'कार्डियोरेस्पिरेटरी प्रशिक्षण क्षेत्र अधिकतम हृदय गति के प्रतिशत (%HRmax) के आधार पर व्यायाम की तीव्रता को पांच मेटाबॉलिक श्रेणियों में विभाजित करते हैं। ज़ोन 1 (50-60%) सक्रिय रिकवरी का काम करता है। ज़ोन 2 (60-70%) एरोबिक सहनशक्ति की नींव है, जो माइटोकॉन्ड्रियल घनत्व और वसा ऑक्सीकरण को अनुकूलित करता है। ज़ोन 3 (70-80%) टेम्पो गति और कार्डियो स्टैमिना बढ़ाता है, जबकि ज़ोन 4 (80-90%) लैक्टेट थ्रेशोल्ड को प्रशिक्षित करता है। ज़ोन 5 (90-100%) अधिकतम ऑक्सीजन खपत (VO2 max) को चुनौती देता है। साप्ताहिक वर्कआउट को मुख्य रूप से ज़ोन 2 में रखने से बिना अत्यधिक थकान के मजबूत कार्डियो क्षमता विकसित होती है।',
        limitationsTitle: 'फॉक्स समीकरण की विभिन्नता, तनाका मॉडल एवं कार्डियक ड्रिफ्ट',
        limitationsText: 'पारंपरिक फॉक्स और हास्केल फॉर्मूला (220 - आयु) जिम उपकरणों और फिटनेस ट्रैकर्स के लिए एक वैश्विक मानक है, लेकिन इसमें स्वाभाविक रूप से लगभग ±10 से 12 BPM का अंतर हो सकता है। बुजुर्गों या अनुभवी धावकों के लिए तनाका फॉर्मूला (208 - 0.7 × आयु) अधिक सटीक हो सकता है। इसके अलावा, लंबे व्यायाम सत्रों में पसीने और तापमान वृद्धि के कारण हृदय गति धीरे-धीरे बढ़ने लगती है (कार्डियक ड्रिफ्ट)।',
        medicalNoticeTitle: 'हृदय स्वास्थ्य जांच एवं डॉक्टरी सावधानी',
        medicalNoticeText: 'ज़ोन 4 या ज़ोन 5 के उच्च-तीव्रता वाले वर्कआउट शुरू करने से पहले डॉक्टर से परामर्श लें, विशेषकर यदि उच्च रक्तचाप या हृदय रोग की कोई पूर्व समस्या हो।'
      }
    },
    cardio: {
      en: {
        domain: 'cardio',
        sectionTitle: 'Karvonen Heart Rate Reserve (HRR) Conditioning Guide',
        sectionSubtitle: 'Measuring true morning resting pulse to personalize aerobic effort zones.',
        interpretationTitle: 'Why Resting Heart Rate Refines Your Target Zones',
        interpretationText: 'Unlike simple age-only formulas that assign identical Zone 2 numbers to a sedentary office worker and a marathoner of the same age, the Karvonen equation weights your usable reserve (HRmax minus Resting Heart Rate). Because regular endurance training enlarges stroke volume and lowers morning pulse into the 45–58 bpm range, adding Resting HR back in shifts training brackets appropriately so fit hearts avoid under-training.',
        limitationsTitle: 'Measuring True Morning RHR & Medication Caveats',
        limitationsText: 'Measure resting heart rate upon waking while still lying quietly in bed across three mornings before coffee or standing up. Notice that beta-blocker medications blunt exercise pulse curves (making the Talk Test or perceived exertion safer than HR formulas), and summer heat or dehydration can push pulse upward mid-run.',
        medicalNoticeTitle: 'Karvonen Cardiovascular Clearance Notice',
        medicalNoticeText: 'Consult your physician before vigorous threshold or sprint intervals, especially if you experience chest tightness, dizziness, hypertension, or take heart-rate lowering medications.'
      },
      es: {
        domain: 'cardio',
        sectionTitle: 'Interpretación de Zonas Cardiorrespiratorias y Frecuencia Cardíaca',
        sectionSubtitle: 'Cómo interpretar la frecuencia cardíaca de reserva (FCR) y las intensidades aeróbicas.',
        interpretationTitle: 'Principios de Frecuencia Cardíaca Objetivo y Fórmula de Karvonen',
        interpretationText: 'Las zonas de frecuencia cardíaca objetivo—calculadas mediante la fórmula estándar de Fox o el método de Reserva Cardíaca de Karvonen—establecen las intensidades de entrenamiento aeróbico, umbral de lactato y anaeróbico. El método de Karvonen incorpora la frecuencia en reposo para una calibración personalizada.',
        limitationsTitle: 'Variabilidad Cardíaca y Límites Fisiológicos',
        limitationsText: 'Las fórmulas de pulso máximo teórico presentan una desviación estándar de ±10 a ±12 latidos por minuto. Factores como fármacos betabloqueantes, cafeína, temperatura ambiente y fatiga modifican de forma directa la respuesta del miocardio.',
        medicalNoticeTitle: 'Aviso de Apto Médico y Salud Cardiovascular',
        medicalNoticeText: 'Consulte a su médico o cardiólogo antes de iniciar entrenamientos cardiovasculares de alta intensidad, especialmente ante antecedentes de hipertensión o cardiopatías.'
      },
      fr: {
        domain: 'cardio',
        sectionTitle: 'Interprétation des Zones Cardiorespiratoires et Fréquence Cardiaque',
        sectionSubtitle: 'Comprendre la fréquence cardiaque de réserve (FCR) et les plages d’effort aérobie.',
        interpretationTitle: 'Principes des Fréquences Cibles et de la Formule de Karvonen',
        interpretationText: 'Les zones de fréquence cardiaque cible—calculées selon la formule classique de Fox ou la méthode de réserve de Karvonen—définissent les filières aérobie, le seuil lactique et la filière anaérobie. L’intégration de la fréquence cardiaque au repos affine l’adaptation au niveau d’endurance individuel.',
        limitationsTitle: 'Variations Physiologiques et Écarts de Formule',
        limitationsText: 'La fréquence cardiaque maximale estimée comporte un écart-type naturel de ±10 à ±12 battements par minute. La prise de bêtabloquants, la caféine, la déshydratation et la chaleur influencent sensiblement la cinétique cardiaque.',
        medicalNoticeTitle: 'Avis Médical et Dépistage Cardiovasculaire',
        medicalNoticeText: 'Demandez l’avis d’un cardiologue ou médecin du sport avant d’entreprendre des séances d’endurance fractionnée intense, particulièrement en cas d’antécédents d’arythmie ou d’hypertension.'
      },
      de: {
        domain: 'cardio',
        sectionTitle: 'Interpretation von Herzfrequenzzonen & Kardiophysiologie',
        sectionSubtitle: 'Trainingspulsbereiche, Herzfrequenzreserve (HFR) und aerobe Belastungsstufen verstehen.',
        interpretationTitle: 'Zielherzfrequenz & Karvonen-Formel-Grundsätze',
        interpretationText: 'Trainingspulszonen—berechnet nach der Standardformel von Fox oder der differenzierten Karvonen-Herzfrequenzreserve-Methode—strukturieren das Grundlagenausdauer-, Schwellen- und Spitzenbelastungstraining. Der Einbezug des Ruhepulses bei Karvonen berücksichtigt den individuellen Trainingszustand.',
        limitationsTitle: 'Kardiologische Streubreite & Einflussfaktoren',
        limitationsText: 'Formeln zur maximalen Herzfrequenz unterliegen einer statistischen Streuung von ca. ±10 bis ±12 Schlägen pro Minute. Medikamentöse Einflüsse (z. B. Betablocker), Dehydratation, Umgebungshitze und Ermüdung verändern die Herzreaktion deutlich.',
        medicalNoticeTitle: 'Sportkardiologischer Beratungshinweis',
        medicalNoticeText: 'Holen Sie vor Beginn hochintensiver Ausdauereinheiten ärztlichen Rat ein, vor allem bei bestehendem Bluthochdruck oder kardiovaskulären Vorerkrankungen.'
      },
      ko: {
        domain: 'cardio',
        sectionTitle: '심폐 지구력 및 목표 심박수 존 해석 가이드',
        sectionSubtitle: '여유 심박수(HRR), 유산소 운동 강도 및 카르보넨(Karvonen) 공식 분석 기준입니다.',
        interpretationTitle: '목표 심박수 구간과 카르보넨 공식 원리',
        interpretationText: 'Fox 220-연령 공식과 Karvonen 여유 심박수 공식은 유산소 지구력, 젖산 역치 및 고강도 인터벌 훈련 구간을 정밀하게 설정합니다. 특히 카르보넨 방식은 안정 시 심박수를 반영하여 개인의 심폐 체력 수준에 맞춘 최적 훈련 범위를 제공합니다.',
        limitationsTitle: '심박수 생리적 편차 및 공식 한계',
        limitationsText: '연령 기반 최대 심박수 예측치는 개인별로 약 ±10~12 bpm의 생리적 편차를 보입니다. 혈압 조절제(베타차단제) 복용, 카페인 섭취, 탈수, 피로도 및 환경 온도에 따라 심장 박동 반응이 크게 달라집니다.',
        medicalNoticeTitle: '심혈관 건강 및 운동 전 의학적 확인',
        medicalNoticeText: '고강도 인터벌 러닝이나 심폐 지구력 훈련을 시작하기 전, 특히 고혈압이나 심혈관 질환 병력이 있는 경우 순환기내과 전문의 상담을 권장합니다.'
      },
      hi: {
        domain: 'cardio',
        sectionTitle: 'हृदय गति क्षेत्र एवं कार्डियोरेस्पिरेटरी व्याख्या',
        sectionSubtitle: 'हार्ट रेट रिजर्व (HRR), एरोबिक फिटनेस और कार्वोनेन ज़ोन को समझें।',
        interpretationTitle: 'लक्षित हृदय गति और कार्वोनेन सूत्र के सिद्धांत',
        interpretationText: 'लक्षित हृदय गति क्षेत्र—फॉक्स 220-आयु समीकरण या कार्वोनेन हार्ट रेट रिजर्व (HRR) पद्धति द्वारा निर्धारित—एरोबिक सहनशक्ति और एनारोबिक थ्रेशोल्ड को परिभाषित करते हैं। कार्वोनेन फॉर्मूला आराम की हृदय गति (RHR) को जोड़कर व्यक्तिगत कार्डियो स्तर के अनुसार सटीक सीमा प्रदान करता है।',
        limitationsTitle: 'हृदय गति में शारीरिक विभिन्नताएं व सीमाएं',
        limitationsText: 'आयु-आधारित अधिकतम हृदय गति अनुमान में ±10 से ±12 धड़कन प्रति मिनट का प्राकृतिक अंतर हो सकता है। दवाएं (जैसे बीटा-ब्लॉकर्स), कैफीन, डिहाइड्रेशन और थकान हृदय की धड़कन पर सीधा असर डालते हैं।',
        medicalNoticeTitle: 'हृदय स्वास्थ्य डॉक्टरी परामर्श चेतावनी',
        medicalNoticeText: 'तीव्र कार्डियो या एरोबिक प्रशिक्षण शुरू करने से पहले चिकित्सक से परामर्श लें, खासकर यदि उच्च रक्तचाप या हृदय रोग का इतिहास रहा हो।'
      }
    },
    strength: {
      en: {
        domain: 'strength',
        sectionTitle: 'Strength & 1RM Guide',
        sectionSubtitle: 'How to estimate your one-rep max and pick safe gym weights.',
        interpretationTitle: 'What One-Rep Max (1RM) Means',
        interpretationText: 'Your 1RM is the top weight you can lift cleanly once on bench press, squat, or deadlift. Formulas like Epley, Brzycki, and Lander estimate 1RM from safe 2 to 10 rep sets. That keeps joints safe while sizing sets for muscle growth (75–85%) and top strength (85–100%).',
        limitationsTitle: 'Best Rep Ranges for Accuracy',
        limitationsText: '1RM math works best when sets last 2 to 6 reps. High sets over 10 reps test stamina more than peak strength, making estimates less firm.',
        medicalNoticeTitle: 'Lifting Safety & Spotter Rules',
        medicalNoticeText: 'Warm up well before heavy lifts. Always use safety rails or a spotter on squats and bench presses. Stop at once if you feel sharp pain.'
      },
      es: {
        domain: 'strength',
        sectionTitle: 'Guía de Fuerza Muscular y Estimación de 1RM',
        sectionSubtitle: 'Interpretación de repetición máxima, fórmulas submáximas y porcentajes de carga.',
        interpretationTitle: 'Principios de Repetición Máxima (1RM)',
        interpretationText: 'La Repetición Máxima (1RM) define la mayor carga que puedes mover en una sola repetición en los levantamientos fundamentales: press de banca, sentadilla, peso muerto y press militar. Ecuaciones como Epley, Brzycki y Lander estiman este valor a partir de series submáximas de 2 a 10 repeticiones, permitiendo programar rangos de hipertrofia (75–85%) y fuerza máxima (85–100%) sin riesgo de lesión articular.',
        limitationsTitle: 'Rangos de Repeticiones y Límites Mecánicos',
        limitationsText: 'Las fórmulas de 1RM ofrecen alta precisión cuando la serie se completa entre 2 y 10 repeticiones hasta el fallo técnico. Con más de 10 repeticiones, la resistencia muscular y la fatiga glucolítica distorsionan la estimación del peso máximo.',
        medicalNoticeTitle: 'Seguridad en Entrenamiento de Fuerza',
        medicalNoticeText: 'Realice un calentamiento articular adecuado y cuente con la asistencia de observadores (spotters) o soportes de seguridad al levantar cargas elevadas.'
      },
      fr: {
        domain: 'strength',
        sectionTitle: 'Guide de Force Musculaire et Évaluation du 1RM',
        sectionSubtitle: 'Interprétation de la répétition maximale, des formules d’extrapolation et des pourcentages de charge.',
        interpretationTitle: 'Principes de la Répétition Maximale (1RM)',
        interpretationText: 'Le 1RM correspond à la charge maximale qu’un groupe musculaire peut soulever sur une seule répétition complète. Les équations de Brzycki, Epley et Lander permettent de déduire cette valeur à partir de séries submédianes, réduisant le risque de blessure lié aux tests maximaux directs.',
        limitationsTitle: 'Plages de Répétitions et Tolérances Biomécaniques',
        limitationsText: 'Les formules prédictives restent fiables pour des séries de 2 à 10 répétitions menées jusqu’à l’échec technique. Au-delà de 10 répétitions, l’endurance musculaire locale et la fatigue métabolique faussent significativement l’estimation de la force pure.',
        medicalNoticeTitle: 'Consignes de Sécurité en Musculation',
        medicalNoticeText: 'Utilisez systématiquement des barres de sécurité et la présence d’un pareur lors de charges lourdes. Cessez l’exercice en cas de douleur articulaire anormale.'
      },
      de: {
        domain: 'strength',
        sectionTitle: 'Maximalkraft-Leitfaden & 1RM-Berechnung',
        sectionSubtitle: 'Einordnung von Maximalkraftwerten, Wiederholungsformeln und Trainingslasten.',
        interpretationTitle: 'Grundsätze des Ein-Wiederholungs-Maximums (1RM)',
        interpretationText: 'Das 1RM definiert das maximale Gewicht, das ein Muskel bei einmaliger sauberer Ausführung bewältigen kann. Mathematische Näherungsverfahren (wie Brzycki, Epley und Lander) errechnen diesen Spitzenwert aus submaximalen Sätzen und senken so das Verletzungsrisiko gegenüber Maximalversuchen.',
        limitationsTitle: 'Wiederholungsbereiche & Biomechanische Grenzen',
        limitationsText: 'Die 1RM-Schätzformeln besitzen die höchste Genauigkeit im Bereich von 2 bis 10 Wiederholungen bis zur technischen Ermüdung. Bei mehr als 10 Wiederholungen verfälschen Kraftausdauer und metabolische Ermüdung das Ergebnis zunehmend.',
        medicalNoticeTitle: 'Sicherheitshinweis für das Krafttraining',
        medicalNoticeText: 'Achten Sie bei schweren Grundübungen auf saubere Technik, angemessenes Aufwärmen und den Einsatz von Sicherheitsablagen oder Trainingspartnern (Spottern).'
      },
      ko: {
        domain: 'strength',
        sectionTitle: '근력 측정 및 1RM 최대 중량 가이드',
        sectionSubtitle: '1회 최대 중량(1RM), 서브맥시멀 반복 공식 및 부하 비율 해석입니다.',
        interpretationTitle: '1RM(One-Repetition Maximum) 산출 원리',
        interpretationText: '1RM은 특정 근육군이 단 1회 완벽한 자세로 들어올릴 수 있는 최대 외부 중량을 의미합니다. Brzycki, Epley, Lander 공식 등은 다중 반복(서브맥시멀) 세트 결과를 기반으로 1RM을 추정하여, 무리한 최고 중량 시도로 인한 부상 위험을 최소화합니다.',
        limitationsTitle: '반복 횟수 구간 및 역학적 오차',
        limitationsText: '1RM 예측 공식은 기술적 한계점까지 2회~10회 반복한 세트에서 가장 높은 정확도를 보입니다. 10회를 초과하는 고반복 세트에서는 근지구력 및 근섬유 조성 비율에 따른 개인차가 커져 최대 근력 추정치에 오차가 발생합니다.',
        medicalNoticeTitle: '중량 리프팅 안전 수칙 안내',
        medicalNoticeText: '고중량 웨이트 트레이닝 시 충분한 관절 웜업을 시행하고 안전 바(Safety Pin) 또는 보조자(Spotter)를 반드시 확보하세요. 급성 관절 통증 발생 시 즉시 중단해야 합니다.'
      },
      hi: {
        domain: 'strength',
        sectionTitle: 'मांसपेशीय शक्ति एवं 1RM आकलन गाइड',
        sectionSubtitle: 'अधिकतम भार क्षमता (1RM), रिपीटीशन फॉर्मूले और लिफ्टिंग प्रतिशत की व्याख्या।',
        interpretationTitle: 'वन-रिपीटीशन मैक्सिमम (1RM) के सिद्धांत',
        interpretationText: '1RM वह अधिकतम भार है जिसे कोई मांसपेशी समूह सटीक तकनीक के साथ केवल एक बार उठा सकता है। ब्रज़िकी, एपले और लैंडर समीकरण सब-मैक्सिमल रेप्स के आधार पर सुरक्षित रूप से 1RM का अनुमान लगाते हैं, जिससे सीधे भारी वजन उठाने के चोट जोखिम से बचा जा सकता है।',
        limitationsTitle: 'रिपीटीशन सीमा एवं यांत्रिक सीमाएं',
        limitationsText: '1RM फॉर्मूले 2 से 10 रिपीटीशन के बीच सबसे सटीक परिणाम देते हैं। 10 से अधिक रेप्स होने पर मांसपेशियों की सहनशक्ति और थकान के कारण अधिकतम भार का अनुमान कम सटीक हो जाता है।',
        medicalNoticeTitle: 'स्ट्रेंथ ट्रेनिंग सुरक्षा सावधानी',
        medicalNoticeText: 'भारी वजन उठाते समय हमेशा उचित वॉर्म-अप करें, सेफ्टी पिन का उपयोग करें और सहायक (स्पॉटर) की उपस्थिति सुनिश्चित करें।'
      }
    },
    diabetes: {
      en: {
        domain: 'specialty',
        sectionTitle: 'Type 2 Diabetes Screening Guide',
        sectionSubtitle: 'Understanding lifestyle risk factors, statistical scores, and medical testing limits.',
        interpretationTitle: 'What This Risk Score Estimates',
        interpretationText: 'This tool checks daily habits linked to diabetes risk. It looks at your age, weight, waist size, and daily exercise. Higher scores suggest higher odds of high blood sugar over time.',
        limitationsTitle: 'Important Screening Limits',
        limitationsText: 'This online score is a lifestyle screening guide, not a medical test. It cannot check your blood sugar directly. Many people with prediabetes have no symptoms at all. You can have high blood sugar even with a lower risk score.',
        medicalNoticeTitle: 'Clinical Diagnosis Notice',
        medicalNoticeText: 'Only a doctor can diagnose prediabetes or Type 2 Diabetes using laboratory blood tests, such as fasting blood sugar or an HbA1c test. If your score is moderate or high, schedule a routine checkup with your healthcare provider.'
      },
      es: {
        domain: 'specialty',
        sectionTitle: 'Guía de Cribado de Diabetes Tipo 2',
        sectionSubtitle: 'Comprensión de factores de riesgo, puntuaciones estadísticas y límites del cribado.',
        interpretationTitle: 'Qué Estima esta Puntuación de Riesgo',
        interpretationText: 'Esta calculadora evalúa factores de riesgo estadísticos de diabetes tipo 2 usando indicadores físicos y hábitos de vida. Analiza la edad, el IMC, el perímetro de cintura y la actividad física.',
        limitationsTitle: 'Límites Importantes del Cribado',
        limitationsText: 'Esta puntuación es una guía orientativa de estilo de vida, no una prueba médica. No mide la glucosa en sangre. Muchas personas con prediabetes no presentan ningún síntoma visible.',
        medicalNoticeTitle: 'Aviso de Diagnóstico Médico',
        medicalNoticeText: 'Solo un médico colegiado puede diagnosticar prediabetes o diabetes tipo 2 mediante análisis de laboratorio, como glucosa en ayunas o hemoglobina glicosilada (HbA1c).'
      },
      fr: {
        domain: 'specialty',
        sectionTitle: 'Guide de Dépistage du Diabète de Type 2',
        sectionSubtitle: 'Comprendre les facteurs de risque, les scores statistiques et les limites médicales.',
        interpretationTitle: 'Ce que Mesure ce Score de Risque',
        interpretationText: 'Ce calculateur évalue les facteurs de risque statistiques du diabète de type 2 en fonction de votre âge, de votre IMC, de votre tour de taille et de votre niveau d\'activité physique.',
        limitationsTitle: 'Limites Importantes du Dépistage',
        limitationsText: 'Ce score est un repère éducatif sur le mode de vie et non un test médical. Il ne mesure pas directement la glycémie. De nombreuses personnes prédiabétiques ne présentent aucun symptôme apparent.',
        medicalNoticeTitle: 'Avis Médical et Diagnostic',
        medicalNoticeText: 'Seul un médecin peut diagnostiquer un prédiabète ou un diabète de type 2 au moyen d\'analyses sanguines de laboratoire (glycémie à jeun ou test d\'HbA1c).'
      },
      de: {
        domain: 'specialty',
        sectionTitle: 'Leitfaden zum Typ-2-Diabetes-Screening',
        sectionSubtitle: 'Risikofaktoren, statistische Einschätzungen und medizinische Grenzen verstehen.',
        interpretationTitle: 'Was dieser Risikoscore bewertet',
        interpretationText: 'Dieser Rechner ermittelt statistische Risikofaktoren für Typ-2-Diabetes anhand von Alter, BMI, Taillenumfang und körperlicher Aktivität. Ein höherer Wert weist auf eine statistisch erhöhte Wahrscheinlichkeit für Insulinresistenz hin.',
        limitationsTitle: 'Wichtige Grenzen des Screenings',
        limitationsText: 'Dieser Score ist ein Orientierungswert und kein medizinischer Test. Er misst den Blutzucker nicht direkt. Viele Menschen mit Prädiabetes zeigen keinerlei spürbare Symptome.',
        medicalNoticeTitle: 'Hinweis zur Ärztlichen Diagnose',
        medicalNoticeText: 'Ausschließlich ein Arzt kann Prädiabetes oder Typ-2-Diabetes durch standardisierte Laborblutuntersuchungen (z. B. Nüchternblutzucker oder HbA1c-Wert) diagnostizieren.'
      },
      ko: {
        domain: 'specialty',
        sectionTitle: '제2형 당뇨병 위험 선별 안내',
        sectionSubtitle: '생활습관 위험 요인, 통계적 점수 및 의학적 검사의 한계점을 안내합니다.',
        interpretationTitle: '본 위험 점수가 추정하는 내용',
        interpretationText: '이 계산기는 연령, BMI, 허리둘레 및 신체 활동량을 바탕으로 제2형 당뇨병의 통계적 위험 요인을 평가합니다. 점수가 높을수록 인슐린 저항성 발생 위험이 통계적으로 높음을 의미합니다.',
        limitationsTitle: '주요 선별 검사 한계점',
        limitationsText: '본 온라인 점수는 생활습관 스크리닝 도구이며 의학적 진단 검사가 아닙니다. 혈당을 직접 측정하지 않으며, 전당뇨 단계에서는 겉으로 드러나는 증상이 전혀 없을 수 있습니다.',
        medicalNoticeTitle: '임상 진단 관련 안내',
        medicalNoticeText: '전당뇨 및 제2형 당뇨병의 확진은 전문의를 통한 공복 혈당 검사 또는 당화혈색소(HbA1c) 혈액 검사를 통해서만 가능합니다.'
      },
      hi: {
        domain: 'specialty',
        sectionTitle: 'टाइप 2 डायबिटीज स्क्रीनिंग गाइड',
        sectionSubtitle: 'जोखिम कारकों, सांख्यिकीय स्कोर और चिकित्सीय सीमाओं की समझ।',
        interpretationTitle: 'यह जोखिम स्कोर क्या अनुमानित करता है',
        interpretationText: 'यह कैलकुलेटर आयु, बीएमआई, कमर की परिधि और गतिविधि स्तर के आधार पर टाइप 2 डायबिटीज के सांख्यिकीय जोखिम का आकलन करता है। उच्च स्कोर समय के साथ इंसुलिन प्रतिरोध की उच्च संभावना दर्शाता है।',
        limitationsTitle: 'स्क्रीनिंग की महत्वपूर्ण सीमाएं',
        limitationsText: 'यह स्कोर केवल एक सामान्य जीवनशैली मार्गदर्शिका है, कोई चिकित्सीय परीक्षण नहीं। यह सीधे ब्लड शुगर नहीं मापता। प्रीडायबिटीज वाले कई व्यक्तियों में कोई लक्षण दिखाई नहीं देते।',
        medicalNoticeTitle: 'नैदानिक परीक्षण सूचना',
        medicalNoticeText: 'केवल पंजीकृत चिकित्सक ही फास्टिंग ब्लड ग्लूकोज या HbA1c रक्त परीक्षण द्वारा प्रीडायबिटीज या डायबिटीज का वास्तविक निदान कर सकते हैं।'
      }
    },
    pregnancy: {
      en: {
        domain: 'pregnancy',
        sectionTitle: 'Pregnancy Weight Milestones & Guidelines',
        sectionSubtitle: 'Healthy weight goals across each trimester and key safety checks.',
        interpretationTitle: 'Trimester Weight Gain & Extra Calories',
        interpretationText: 'Pregnancy weight gain happens in three stages. In the first trimester (weeks 1 to 12), weight gain is light (about 0.5 to 2 kg). Calorie needs do not change yet. In the second trimester (weeks 13 to 27), you need about 340 extra calories per day to support baby growth. In the third trimester (weeks 28 to 40), you need about 450 extra calories per day. Key needs include folic acid, iron, and water.',
        limitationsTitle: 'Warning Signs & Preeclampsia Checks',
        limitationsText: 'Gestational weight targets are guidelines for singleton pregnancies, not rigid prescriptions. Watch for key clinical warning signs: First, rapid weight gain over 1 kg (2.2 lbs) in one week can signal preeclampsia, especially with hand or facial swelling. Second, ongoing nausea needs prompt medical care. Third, doctors screen for gestational diabetes near week 26. Always consult your OB-GYN or midwife for individualized care.',
        medicalNoticeTitle: 'Obstetric & Prenatal Health Notice',
        medicalNoticeText: 'This tool is an educational guide based on IOM/ACOG standards. It does not replace prenatal medical care, ultrasounds, or lab tests. Twin and multiple pregnancies require separate medical targets.'
      },
      es: {
        domain: 'pregnancy',
        sectionTitle: 'Trayectoria Gestacional por Trimestre y Pautas Clínicas',
        sectionSubtitle: 'Hitos ponderales basados en evidencia, micronutrientes prenatales clave y alertas clínicas.',
        interpretationTitle: 'Hitos de Aumento de Peso Gestacional y Demanda Energética',
        interpretationText: 'El aumento de peso gestacional no es lineal a lo largo de las 40 semanas. Durante el primer trimestre (semanas 1–12), el gasto calórico fetal es mínimo (0 kcal adicionales/día), con un aumento habitual de 0.5 a 2.0 kg atribuible al volumen plasmático y tejido uterino. En el segundo trimestre (semanas 13–27), el requerimiento calórico asciende a +340 kcal/día, sosteniendo una ganancia promedio de ~0.42 kg/semana para IMC normal. En el tercer trimestre (semanas 28–40), el rápido crecimiento fetal exige +450 kcal/día. Los requerimientos esenciales de micronutrientes incluyen Ácido Fólico (400–600 mcg/día para prevenir defectos del tubo neural), Hierro Elemental (27 mg/día), Calcio (1,000 mg/día), Colina (450 mg/día) y una ingesta hídrica diaria de 2.5 a 3.0 litros.',
        limitationsTitle: 'Signos de Alarma Clínica, Preeclampsia y Riesgos',
        limitationsText: 'Las metas de aumento ponderal son pautas poblacionales para embarazos únicos. Ciertas señales de alerta exigen valoración obstétrica inmediata: (1) Aumento brusco y repentino superior a 1 kg (2.2 lbs) en una sola semana durante el 2.º o 3.er trimestre, en particular si se acompaña de edema facial o en manos, cefaleas intensas o fotopsias—signo de sospecha de preeclampsia; (2) Pérdida de peso continua o vómitos incoercibles (hiperémesis gravídica), con riesgo de retraso del crecimiento intrauterino (RCIU); y (3) Cribado rutinario de diabetes gestacional (SOG) entre las semanas 24 y 28. Consulte siempre con su ginecólogo u obstetra.',
        medicalNoticeTitle: 'Aviso de Salud Obstétrica y Prenatal',
        medicalNoticeText: 'Esta calculadora es una herramienta de orientación educativa fundamentada en consensos IOM/ACOG. No reemplaza las consultas de control prenatal, ecografías biométricas ni exámenes de laboratorio clínico. Los embarazos gemelares requieren metas nutricionales específicas.'
      },
      fr: {
        domain: 'pregnancy',
        sectionTitle: 'Trajectoire Gestationnelle par Trimestre et Repères Cliniques',
        sectionSubtitle: 'Paliers de prise de poids validés, micronutriments prénataux essentiels et signaux d’alerte.',
        interpretationTitle: 'Paliers Gestationnels et Besoins Énergétiques',
        interpretationText: 'La prise de poids pendant la grossesse varie selon le terme. Au premier trimestre (semaines 1–12), les besoins énergétiques additionnels sont nuls (+0 kcal/jour) et la prise moyenne se situe entre 0,5 et 2,0 kg, correspondant à l expansion du volume plasmatique. Au deuxième trimestre (semaines 13–27), les besoins augmentent d environ +340 kcal/jour avec un rythme de ~0,42 kg/semaine pour un IMC normal. Au troisième trimestre (semaines 28–40), la maturation fœtale nécessite +450 kcal/jour. Les nutriments clés incluent l Acide Folique (400–600 mcg/jour pour la prévention des anomalies de fermeture du tube neural), le Fer Élémentaire (27 mg/jour), le Calcium (1 000 mg/jour), la Choline (450 mg/jour) et 2,5 à 3,0 litres d eau par jour.',
        limitationsTitle: 'Signes d’Alerte Obstétrique, Prééclampsie et Limites',
        limitationsText: 'Ces recommandations concernent les grossesses uniques. Plusieurs signes cliniques requièrent une consultation médicale sans délai : (1) Prise de poids brutale supérieure à 1 kg en une seule semaine au 2e ou 3e trimestre, surtout associée à des œdèmes du visage et des mains, céphalées persistantes ou troubles visuels—signe évocateur de prééclampsie ; (2) Perte de poids continue liée à des nausées sévères (hyperémèse gravidique) pouvant induire un retard de croissance intra-utérin (RCIU) ; et (3) Dépistage du diabète gestationnel systématique entre 24 et 28 semaines. Consultez systématiquement votre sage-femme ou gynécologue obstétricien.',
        medicalNoticeTitle: 'Avertissement Médical et Suivi Prénatal',
        medicalNoticeText: 'Ce calculateur est un repère éducatif basé sur les standards IOM et CNGOF. Il ne saurait se substituer au suivi prénatal personnalisé, aux échographies obstétricales ou aux bilans biologiques. Les grossesses multiples requièrent un suivi nutritionnel individualisé.'
      },
      de: {
        domain: 'pregnancy',
        sectionTitle: 'Schwangerschaftsverlauf nach Trimestern & Klinische Leitlinien',
        sectionSubtitle: 'Evidenzbasierte Gewichtsetappen, essenzielle Mikronährstoffe und klinische Warnsignale.',
        interpretationTitle: 'Gewichtsentwicklung und Kalorienbedarf in den Trimestern',
        interpretationText: 'Die Gewichtszunahme in der Schwangerschaft verläuft nicht gleichförmig. Im ersten Trimester (Wochen 1–12) besteht kaum Mehrbedarf an Kalorien (+0 kcal/Tag); eine Zunahme von 0,5 bis 2,0 kg resultiert primär aus Blutvolumenerweiterung und Uterusgewebe. Im zweiten Trimester (Wochen 13–27) steigt der Energiebedarf um ca. +340 kcal/Tag bei einer Zunahme von ~0,42 kg/Woche bei normalem Ausgangs-BMI. Im dritten Trimester (Wochen 28–40) erfordert das fetale Wachstum +450 kcal/Tag. Wichtige Mikronährstoffe umfassen Folsäure (400–600 mcg/Tag zur Neuralrohrdefekt-Prävention), elementares Eisen (27 mg/Tag), Calcium (1.000 mg/Tag), Cholin (450 mg/Tag) sowie 2,5 bis 3,0 Liter tägliche Flüssigkeitszufuhr.',
        limitationsTitle: 'Klinische Warnsignale, Präeklampsie & Risikobeurteilung',
        limitationsText: 'Die IOM-Richtlinien gelten für Einlingsschwangerschaften. Folgende Warnzeichen erfordern umgehende ärztliche Abklärung: (1) Plötzliche, rapide Gewichtszunahme von mehr als 1 kg innerhalb einer einzigen Woche im 2. oder 3. Trimester, insbesondere bei begleitenden Ödemen an Händen/Gesicht, starken Kopfschmerzen oder Sehstörungen—ein Kardinalzeichen für Präeklampsie; (2) Anhaltender Gewichtsverlust oder schwere Hyperemesis gravidarum mit Risiko für intrauterine Wachstumsretardierung (IUGR); sowie (3) Das Standard-Screening auf Gestationsdiabetes (oGTT) in den Wochen 24 bis 28. Wenden Sie sich stets an Ihre betreuende Gynäkologin oder Hebamme.',
        medicalNoticeTitle: 'Hinweis zur Schwangerschaftsvorsorge',
        medicalNoticeText: 'Dieser Rechner dient als Bildungs- und Orientierungshilfe nach IOM/ACOG-Kriterien. Er ersetzt keinesfalls die regelmäßige Schwangerschaftsvorsorge, Ultraschallbiometrie oder Labordiagnostik. Bei Mehrlingsschwangerschaften gelten gesonderte Richtwerte.'
      },
      ko: {
        domain: 'pregnancy',
        sectionTitle: '임신 분기별 체중 증가 궤적 및 임상 가이드라인',
        sectionSubtitle: '증거 기반 체중 증가 이정표, 필수 산전 미량영양소 및 주요 임상 위험 신호입니다.',
        interpretationTitle: '임신 주기별 체중 증가 권장 기준 및 에너지 요구량',
        interpretationText: '임신 40주 동안의 체중 증가는 균일하게 일어나지 않습니다. 임신 초기(1~12주)에는 태아 성장에 따른 추가 칼로리 소모가 거의 없어(+0 kcal/일) 모체 혈액량 및 자궁 조직 확장에 따른 0.5~2.0kg 증가가 일반적입니다. 임신 중기(13~27주)에는 에너지 요구량이 하루 약 +340 kcal 증가하며, 정상 체중 산모 기준 주당 약 0.42kg씩 꾸준히 증가합니다. 임신 후기(28~40주)에는 태아의 빠른 피하지방 축적과 폐 성숙을 위해 하루 +450 kcal가 추가로 필요합니다. 필수 미량영양소로는 엽산(신경관 결손 예방을 위한 400~600 mcg/일), 철분(27 mg/일), 칼슘(1,000 mg/일), 콜린(450 mg/일) 및 하루 2.5~3.0리터의 충분한 수분 섭취가 권장됩니다.',
        limitationsTitle: '임상 주의 신호, 임신중독증(자간전증) 및 위험 징후',
        limitationsText: '본 체중 증가 권장치는 단태아 임신을 기준으로 한 지침입니다. 다음 증상이 나타나면 즉시 산부인과 전문의의 진료를 받아야 합니다: (1) 임신 중기나 후기에 일주일 만에 1kg 이상 체중이 급격히 증가하고 얼굴이나 손 부종, 심한 두통, 시야 흐림이 동반되는 경우—임신중독증(자간전증)의 전형적인 경고 신호입니다; (2) 심한 입덧(임신오조)으로 인한 지속적인 체중 감소—태아 자궁내 성장지연(IUGR) 위험이 있습니다; (3) 임신 24~28주 사이에 시행하는 임신성 당뇨병(GDM) 선별 검사. 산모와 태아의 건강을 위해 반드시 정기 산전 검진을 받으시기 바랍니다.',
        medicalNoticeTitle: '산전 관리 및 의학적 안내',
        medicalNoticeText: '본 계산기는 미국 의학연구소(IOM) 및 미국산부인과학회(ACOG) 인구 통계 표준에 기반한 교육용 참고 도구입니다. 전문의의 정기 산전 진찰, 정밀 초음파 계측 또는 임상병리 검사를 대신할 수 없으며 다태아(쌍둥이) 임신은 별도의 전문 영양 관리가 필요합니다.'
      },
      hi: {
        domain: 'pregnancy',
        sectionTitle: 'गर्भावस्था तिमाही वजन प्रक्षेपवक्र एवं नैदानिक दिशानिर्देश',
        sectionSubtitle: 'साक्ष्य-आधारित वजन मील के पत्थर, आवश्यक प्रसवपूर्व सूक्ष्म पोषक तत्व और नैदानिक सुरक्षा संकेत।',
        interpretationTitle: 'गर्भावस्था वजन वृद्धि के चरण एवं ऊर्जा आवश्यकताएं',
        interpretationText: '40 हफ्तों की गर्भावस्था के दौरान वजन वृद्धि एक समान नहीं होती। पहली तिमाही (सप्ताह 1–12) में भ्रूण विकास के लिए अतिरिक्त कैलोरी की आवश्यकता नहीं होती (0 अतिरिक्त kcal/दिन), और आमतौर पर 0.5 से 2.0 किग्रा वजन बढ़ता है जो मुख्य रूप से मातृ रक्त की मात्रा और गर्भाशय ऊतक के विस्तार के कारण होता है। दूसरी तिमाही (सप्ताह 13–27) में दैनिक कैलोरी आवश्यकता लगभग +340 kcal/दिन बढ़ जाती है, जिससे सामान्य बीएमआई पर प्रति सप्ताह ~0.42 किग्रा की स्थिर वृद्धि होती है। तीसरी तिमाही (सप्ताह 28–40) में भ्रूण के तेजी से विकास हेतु +450 kcal/दिन की आवश्यकता होती है। आवश्यक सूक्ष्म पोषक तत्वों में फोलिक एसिड (न्यूरल ट्यूब दोष रोकथाम के लिए 400–600 mcg/दिन), आयरन (27 mg/दिन), कैल्शियम (1,000 mg/दिन), कोलीन (450 mg/दिन) और रोजाना 2.5 से 3.0 लीटर पानी का सेवन शामिल है।',
        limitationsTitle: 'नैदानिक चेतावनी संकेत, प्री-एक्लेम्पसिया एवं आपात स्थितियां',
        limitationsText: 'गर्भावस्था वजन लक्ष्य एकल गर्भावस्था के लिए सामान्य दिशानिर्देश हैं। इन चेतावनी संकेतों में तुरंत डॉक्टर से संपर्क करना आवश्यक है: (1) दूसरी या तीसरी तिमाही में एक ही सप्ताह में 1 किग्रा से अधिक का अचानक तीव्र वजन बढ़ना, विशेष रूप से चेहरे या हाथों में सूजन, तेज सिरदर्द या आंखों में धुंधलापन दिखने पर—जो प्री-एक्लेम्पसिया का प्रमुख चेतावनी संकेत है; (2) गंभीर उल्टी (हाइपरएमिसिस ग्रेविडेरम) के कारण लगातार वजन कम होना, जिससे गर्भ में शिशु के धीमे विकास (IUGR) का खतरा होता है; तथा (3) सप्ताह 24 से 28 के बीच जेस्टेशनल डायबिटीज (GDM) की नियमित जांच। हमेशा अपने स्त्री रोग विशेषज्ञ (OB-GYN) से व्यक्तिगत परामर्श लें।',
        medicalNoticeTitle: 'प्रसवपूर्व एवं प्रसूति स्वास्थ्य अस्वीकरण',
        medicalNoticeText: 'यह कैलकुलेटर प्रकाशित IOM/ACOG मानकों पर आधारित एक शैक्षणिक संदर्भ उपकरण है। यह व्यक्तिगत डॉक्टर परामर्श, अल्ट्रासाउंड बायोमेट्री या प्रयोगशाला रक्त परीक्षण का विकल्प नहीं है। जुड़वां गर्भावस्था में अलग पोषण लक्ष्यों की आवश्यकता होती है।'
      }
    },
    specialty: {
      en: {
        domain: 'specialty',
        sectionTitle: 'Daily Protein Needs & Muscle Health Guide',
        sectionSubtitle: 'How daily protein targets help repair muscle, manage appetite, and protect strength.',
        interpretationTitle: 'Protein Goals & Daily Muscle Repair',
        interpretationText: 'The standard minimum of 0.8 g/kg per day prevents nutrient deficiency. Active adults and gym lifters do best with 1.4 to 2.2 g/kg per day to build and repair muscle. Aim for 25 to 40 grams of protein per meal from eggs, chicken, fish, tofu, or yogurt. Spacing protein across the day helps your body protect lean muscle.',
        limitationsTitle: 'Kidney Safety & Plant Protein Sources',
        limitationsText: 'Medical studies confirm that higher protein intake is safe for healthy adults. When cutting calories to lose fat, eating extra protein helps save muscle. Plant eaters can mix beans, lentils, whole grains, and soy to get all key amino acids.',
        medicalNoticeTitle: 'Clinical Kidney & Liver Notice',
        medicalNoticeText: 'High-protein goals are only for people with healthy kidneys and liver. Anyone with kidney disease or liver conditions must follow a doctor’s advice.'
      },
      es: {
        domain: 'specialty',
        sectionTitle: 'Fisiología Proteica y Síntesis de Masa Muscular',
        sectionSubtitle: 'Cómo las metas proteicas, el umbral de leucina y la distribución por comida optimizan la masa magra y la salud metabólica.',
        interpretationTitle: 'Síntesis Proteica Muscular (SPM), Umbral de Leucina y Balance de Nitrógeno',
        interpretationText: 'La ingesta recomendada básica de 0.8 g/kg/día previene deficiencias en adultos sedentarios, pero resulta insuficiente para deportistas y personas activas. En fisiología del ejercicio, se requieren de 1.4 a 2.2 g/kg/día para maximizar la síntesis proteica muscular (SPM) mediante la vía mTORC1. Para activar la SPM de forma óptima se necesita alcanzar el umbral de leucina (~2.5 a 3.0 g por toma), lo que se logra con 25 a 40 g de proteína de alto valor biológico repartidos en 3 a 5 comidas.',
        limitationsTitle: 'Seguridad Renal, Calidad de Proteína (DIAAS) y Protección Muscular en Déficit',
        limitationsText: 'Los consensos de la ISSN ratifican que ingestas elevadas de hasta 3.0 g/kg/día son plenamente seguras para la función renal y la densidad ósea en personas sanas. En etapas de déficit calórico para definición, los requerimientos aumentan a 1.8–2.4 g/kg para evitar el catabolismo muscular. Quienes sigan dietas vegetales deben combinar legumbres y cereales para optimizar el perfil de aminoácidos esenciales y la puntuación DIAAS.',
        medicalNoticeTitle: 'Aviso Médico sobre Función Renal y Hepática',
        medicalNoticeText: 'Estas recomendaciones asumen una función hepatorrenal sana. Pacientes con enfermedad renal crónica (estadios 3 a 5) o hepatopatías deben seguir dietas normo o hipoproteicas estrictamente supervisadas por su médico especialista.'
      },
      fr: {
        domain: 'specialty',
        sectionTitle: 'Physiologie des Protéines et Synthèse Musculaire',
        sectionSubtitle: 'Comment les cibles protéiques, le seuil de leucine et la répartition par repas optimisent la masse musculaire et la santé métabolique.',
        interpretationTitle: 'Synthèse Protéique Musculaire, Seuil de Leucine et Bilan Azoté',
        interpretationText: 'L’apport minimal recommandé de 0,8 g/kg/jour prévient les carences chez le sédentaire, mais ne répond pas aux besoins du sportif. En physiologie sportive, un apport de 1,4 à 2,2 g/kg/jour est requis pour stimuler la synthèse protéique musculaire (SPM) via la voie mTORC1. Chaque repas principal doit atteindre le seuil de leucine (~2,5 à 3,0 g), soit environ 25 à 40 g de protéines complètes, idéalement fractionnés en 3 à 5 prises quotidiennes.',
        limitationsTitle: 'Sécurité Rénale, Qualité des Protéines (DIAAS) et Préservation en Déficit',
        limitationsText: 'Les études cliniques de l’ISSN confirment qu’un apport allant jusqu’à 3,0 g/kg/jour ne détériore ni la filtration glomérulaire ni la santé osseuse chez l’adulte sain. En période de restriction calorique (sèche), les besoins montent à 1,8–2,4 g/kg pour contrer le catabolisme musculaire. Les sportifs végétariens veilleront à associer légumineuses et céréales pour assurer un indice DIAAS optimal.',
        medicalNoticeTitle: 'Avertissement Médical sur la Fonction Rénale et Hépatique',
        medicalNoticeText: 'Ces apports s’adressent exclusivement aux personnes sans insuffisance rénale ni pathologie hépatique. Les patients atteints de maladie rénale chronique ou d’encéphalopathie hépatique doivent impérativement respecter les restrictions protéiques prescrites par leur médecin.'
      },
      de: {
        domain: 'specialty',
        sectionTitle: 'Proteinphysiologie & Muskelproteinsynthese',
        sectionSubtitle: 'Wie Proteinmengen, die Leucin-Schwelle und die Mahlzeitenverteilung Muskelregeneration und Stoffwechsel optimieren.',
        interpretationTitle: 'Muskelproteinsynthese (MPS), Leucin-Schwelle & Stickstoffbilanz',
        interpretationText: 'Der empfohlene Mindestbedarf von 0,8 g/kg/Tag sichert das Überleben ohne Mangel bei Inaktivität, ist aber für Trainierende unzureichend. Sportwissenschaftliche Leitlinien belegen einen optimalen Bereich von 1,4 bis 2,2 g/kg/Tag zur Maximierung der Muskelproteinsynthese (MPS) über mTORC1. Entscheidend ist das Erreichen der Leucin-Schwelle (ca. 2,5 bis 3,0 g Leucin pro Mahlzeit), was durch 25 bis 40 g hochwertige Proteine über 3 bis 5 Tagesmahlzeiten erreicht wird.',
        limitationsTitle: 'Nierensicherheit, Proteinqualität (DIAAS) & Muskelschutz im Defizit',
        limitationsText: 'Klinische Studien der ISSN belegen, dass Proteinzufuhren von bis zu 3,0 g/kg/Tag bei gesunden Erwachsenen weder Nierenfiltration noch Knochendichte beeinträchtigen. Bei Kaloriendefiziten zur Fettreduktion steigt der Bedarf auf 1,8 bis 2,4 g/kg, um Muskelverlust durch Glukoneogenese zu verhindern. Pflanzliche Sportler sollten Hülsenfrüchte und Getreide kombinieren, um optimale DIAAS-Aminosäurewerte zu erzielen.',
        medicalNoticeTitle: 'Klinischer Hinweis zu Nieren- und Lebererkrankungen',
        medicalNoticeText: 'Erhöhte Proteinempfehlungen gelten ausschließlich für nieren- und lebergesunde Personen. Bei chronischer Niereninsuffizienz (CKD) oder Leberzirrhose sind strenge diätetische Eiweißbeschränkungen unter nephrologischer Kontrolle zwingend einzuhalten.'
      },
      ko: {
        domain: 'specialty',
        sectionTitle: '식이 단백질 생리학 및 근단백질 합성(MPS) 가이드',
        sectionSubtitle: '단백질 섭취량, 류신 임계치, 끼니별 분배 및 칼로리 상태가 근육 회복과 대사 건강에 미치는 영향입니다.',
        interpretationTitle: '근단백질 합성(MPS), 류신 임계치 및 질소 평형의 과학',
        interpretationText: '일반 권장 섭취량(RDA)인 체중 1kg당 0.8g은 비운동 성인의 질소 결핍을 막는 최소한의 기준선일 뿐, 운동선수와 활성 성인의 근육 보존에는 부족합니다. 임상 운동 생리학에 따르면 체중 1kg당 1.4 ~ 2.2g을 섭취해야 mTORC1 경로를 통한 근단백질 합성(MPS)이 극대화됩니다. 한 끼 식사 시 류신 임계치(~2.5~3.0g)를 충족해야 하므로 25~40g의 양질의 단백질을 하루 3~5회 분할 섭취하는 것이 가장 이상적입니다.',
        limitationsTitle: '신장 안전성, 단백질 품질(DIAAS) 및 다이어트 중 근손실 방지',
        limitationsText: '국제스포츠영양학회(ISSN)의 대규모 임상 연구에 따르면 건강한 성인의 경우 하루 최대 3.0g/kg의 고단백 식단을 유지해도 사구체 여과율이나 골밀도에 악영향이 없습니다. 체지방 감량을 위한 칼로리 적자 상태에서는 근육 분해를 막기 위해 1.8~2.4g/kg까지 증량하는 것이 권장됩니다. 채식 운동선수는 콩류와 곡류를 조합하여 아미노산 점수(DIAAS)를 보완해야 합니다.',
        medicalNoticeTitle: '신장 및 간 질환 임상 주의사항',
        medicalNoticeText: '고단백 식단 가이드라인은 신장과 간 기능이 정상인 성인을 전제로 합니다. 만성 신부전(CKD 3~5단계), 당뇨병성 신증 또는 간 질환이 있는 환자는 반드시 신장내과 전문의가 지정한 단백질 제한 식단을 따라야 합니다.'
      },
      hi: {
        domain: 'specialty',
        sectionTitle: 'आहार प्रोटीन शरीर क्रिया विज्ञान एवं मांसपेशी संश्लेषण गाइड',
        sectionSubtitle: 'प्रोटीन लक्ष्य, ल्यूसीन सीमा, भोजन-वार वितरण और कैलोरी स्थिति मांसपेशियों की मरम्मत को कैसे अनुकूलित करते हैं।',
        interpretationTitle: 'मांसपेशी प्रोटीन संश्लेषण (MPS), ल्यूसीन सीमा एवं नाइट्रोजन संतुलन',
        interpretationText: 'सामान्य अनुशंसित 0.8 ग्राम/किग्रा/दिन का स्तर केवल गतिहीन वयस्कों में प्रोटीन की कमी और नाइट्रोजन घाटे को रोकने के लिए न्यूनतम सीमा है। सक्रिय व्यक्तियों और भारोत्तोलकों को mTORC1 मार्ग द्वारा मांसपेशी प्रोटीन संश्लेषण (MPS) को अधिकतम करने के लिए 1.4 से 2.2 ग्राम/किग्रा की आवश्यकता होती है। इसके लिए प्रति भोजन ल्यूसीन सीमा (~2.5 से 3.0 ग्राम ल्यूसीन) तक पहुंचना आवश्यक है, जो दिन भर में 3 से 5 भोजन में 25 से 40 ग्राम उच्च गुणवत्ता वाले प्रोटीन द्वारा प्राप्त होता है।',
        limitationsTitle: 'गुर्दे की सुरक्षा, प्रोटीन गुणवत्ता (DIAAS) और कैलोरी कमी में मांसपेशियों की सुरक्षा',
        limitationsText: 'इंटरनेशनल सोसाइटी ऑफ स्पोर्ट्स न्यूट्रिशन (ISSN) के अध्ययनों से सिद्ध होता है कि स्वस्थ वयस्कों में 3.0 ग्राम/किग्रा/दिन तक का प्रोटीन गुर्दे की कार्यप्रणाली या हड्डियों के घनत्व को कोई नुकसान नहीं पहुंचाता। वजन घटाने (कैलोरी की कमी) के दौरान मांसपेशियों के क्षय को रोकने के लिए 1.8 से 2.4 ग्राम/किग्रा आवश्यक होता है। शाकाहारी एथलीटों को संपूर्ण अमीनो एसिड प्रोफाइल के लिए दालों और अनाजों का संयोजन करना चाहिए।',
        medicalNoticeTitle: 'गुर्दे एवं यकृत संबंधी चिकित्सीय सूचना',
        medicalNoticeText: 'यह उच्च-प्रोटीन लक्ष्य केवल सामान्य गुर्दे और यकृत स्वास्थ्य वाले व्यक्तियों पर लागू होते हैं। क्रोनिक किडनी रोग (CKD), डायबिटिक नेफ्रोपैथी या यकृत रोग से पीड़ित रोगियों को अपने डॉक्टर द्वारा निर्धारित कम-प्रोटीन आहार का कड़ाई से पालन करना चाहिए।'
      }
    }
  };

  const domainMap = GUIDES[domain] || GUIDES.bmi;
  return domainMap[lang] || domainMap.en;
}
