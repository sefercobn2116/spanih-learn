const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const DS1 = path.join(ROOT, 'veri_setleri', 'i_spanyolca_a0_c1_maksimum_yo_unluklu_k_k_ekim_ve_ba_lam_veri_seti.md');
const DS2 = path.join(ROOT, 'veri_setleri', 'sokak_i_spanyolcas_jerga_tan_ma_ve_fl_rt_maksimum_yo_unluklu_veri_seti.md');
const CURR = path.join(ROOT, 'curriculum.js');
const NL = '\r\n'; // curriculum.js Windows (CRLF) satır sonu kullaniyor

// Section -> level (lower bound of range). DS1 Bölüm 8 = C1 (isteğe göre).
const ds1Levels = { '1': 'A0', '2': 'A1', '3': 'A1', '4': 'A1', '5': 'A1', '6': 'A2', '7': 'B1', '8': 'C1' };
const ds2Levels = { '1': 'A0', '2': 'A2', '3': 'B1', '4': 'A2', '5': 'B2' };

const ds1Topics = { '1': 'ds1_zamirler', '2': 'ds1_temel_fiiller', '3': 'ds1_insan', '4': 'ds1_ev', '5': 'ds1_yemek', '6': 'ds1_sehir', '7': 'ds1_egitim', '8': 'ds1_soyut' };
const ds2Topics = { '1': 'ds2_selam', '2': 'ds2_rompehielos', '3': 'ds2_flort', '4': 'ds2_quedar', '5': 'ds2_argo' };

const ds1TE = {
  '1': ['Zamirler, Edatlar, Bağlaçlar', 'Pronouns, Prepositions, Conjunctions'],
  '2': ['Temel Fiiller ve Çekimleri', 'Core Verbs and Conjugations'],
  '3': ['İnsan, Aile, Vücut, Sağlık', 'People, Family, Body, Health'],
  '4': ['Ev, Eşya, Giyim, Renkler', 'Home, Objects, Clothing, Colors'],
  '5': ['Yiyecek, İçecek, Restoran', 'Food, Drink, Restaurant'],
  '6': ['Şehir, Ulaşım, Seyahat, Doğa', 'City, Transport, Travel, Nature'],
  '7': ['Eğitim, İş, Ekonomi, Teknoloji', 'Education, Work, Economy, Technology'],
  '8': ['Soyut Kavramlar, Toplum, Akademik ve İleri Fiil/Sifat', 'Abstract Concepts, Society, Academic & Advanced Verb/Adj'],
};
const ds2TE = {
  '1': ['Sokak Ağzı Selamlaşma ve Günlük Tepkiler', 'Street Spanish Greetings & Daily Reactions'],
  '2': ['Kafe, Bar ve Masadan Masaya Tanışma', 'Café, Bar & Table-to-Table Introductions'],
  '3': ['Flört, İltifat ve Etkileme Cümleri', 'Flirting, Compliments & Pick-up Lines'],
  '4': ['İletişim Bilgisi İsteme ve Buluşma Teklifi', 'Contact Exchange & Meeting Invitations'],
  '5': ['Sokak Dili Argo Sözlüğü ve Kök/Çekimleri', 'Street Slang Glossary & Roots/Conjugations'],
};

function parseFile(filePath, prefix, levels, topicsMap) {
  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);
  let sectionNum = 0;
  let section = null;
  let idx = 0;
  const entries = [];
  const entryRe = /^- ([^|]+) \| ([^|]+) \| ([^|]+) \| (.+)$/;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('## ')) {
      sectionNum += 1;
      section = String(sectionNum);
      idx = 0;
      continue;
    }
    const m = line.match(entryRe);
    if (m && section) {
      idx += 1;
      const es = m[1].trim();
      const tr = m[2].trim();
      const kwField = m[3].trim();
      const exEs = m[4].trim();
      // Kök/çekim alanında virgül ve "/" ayrılmış biçimler var; her iki ayraca da böl.
      const keywords = kwField.split('/').flatMap(g => g.split(',').map(s => s.trim()).filter(Boolean));
      entries.push({
        id: `${prefix}_s${section}_${String(idx).padStart(3, '0')}`,
        level: levels[section],
        topic: topicsMap[section],
        es, tr, exEs,
        keywords,
      });
    }
  }
  return { entries, sectionNum };
}

function j(s) { return JSON.stringify(s); }
function kwJS(kws) { return '[' + kws.map(k => j(k)).join(', ') + ']'; }

const r1 = parseFile(DS1, 'ds1', ds1Levels, ds1Topics);
const r2 = parseFile(DS2, 'ds2', ds2Levels, ds2Topics);
const allEntries = [...r1.entries, ...r2.entries];

// Topics JS
let topicsJS = '';
const topicSources = [
  [ds1Topics, ds1TE],
  [ds2Topics, ds2TE],
];
for (const [topicsMap, teMap] of topicSources) {
  Object.keys(topicsMap).sort((a, b) => Number(a) - Number(b)).forEach(sec => {
    const key = topicsMap[sec];
    const [tr, en] = teMap[sec];
    topicsJS += `    ${key}: { tr: ${j(tr)}, en: ${j(en)} },\n`;
  });
}

// Cards JS
let cardsJS = '';
allEntries.forEach(e => {
  cardsJS += `    {\n`;
  cardsJS += `      id: ${j(e.id)}, level: ${j(e.level)}, topic: ${j(e.topic)},\n`;
  cardsJS += `      es: ${j(e.es)}, tr: ${j(e.tr)}, en: '',\n`;
  cardsJS += `      exEs: ${j(e.exEs)}, exTr: '', exEn: '',\n`;
  cardsJS += `      keywords: ${kwJS(e.keywords)},\n`;
  cardsJS += `    },\n`;
});

let curr = fs.readFileSync(CURR, 'utf8');

// 1) LEVELS: C1 ekle
const levelAnchor = "const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2'];";
if (!curr.includes(levelAnchor)) throw new Error('LEVELS anchor bulunamadı');
curr = curr.replace(levelAnchor, "const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];");

// 2) TOPICS: yeni konuları ekle (idioms'tan sonra, kapanıştan önce)
const topicAnchor = "    idioms: { tr: 'Doğal İfadeler', en: 'Natural Idioms' }" + NL + "  };";
if (!curr.includes(topicAnchor)) throw new Error('TOPICS anchor bulunamadı');
curr = curr.replace(topicAnchor, "    idioms: { tr: 'Doğal İfadeler', en: 'Natural Idioms' }," + NL + topicsJS + "  };");

// 3) CARDS: yeni kartları ekle (son karttan sonra, kapanıştan önce)
const cardAnchor = "      keywords: ['suena', 'llama', 'atencion']" + NL + "    }" + NL + "  ];" + NL + NL + "  // 20 Single-Turn Speaking Scenes";
if (!curr.includes(cardAnchor)) throw new Error('CARDS anchor bulunamadı');
curr = curr.replace(cardAnchor, "      keywords: ['suena', 'llama', 'atencion']" + NL + "    }," + NL + cardsJS + "  ];" + NL + NL + "  // 20 Single-Turn Speaking Scenes");

fs.writeFileSync(CURR, curr);

console.log('DS1 entries:', r1.entries.length, '(sections:', r1.sectionNum + ')');
console.log('DS2 entries:', r2.entries.length, '(sections:', r2.sectionNum + ')');
console.log('Total new cards:', allEntries.length);
console.log('Topics added:', Object.keys(ds1Topics).length + Object.keys(ds2Topics).length);
console.log('curriculum.js guncellendi.');
