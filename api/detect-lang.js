// IP-based language detection
// Maps country codes to preferred languages
const COUNTRY_LANG = {
  VN: 'vi', CN: 'zh', TW: 'zh', HK: 'zh',
  JP: 'ja', KR: 'ko', RU: 'ru', BY: 'ru', KZ: 'ru',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es',
  BR: 'pt', PT: 'pt',
  GB: 'en', US: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en',
  DE: 'en', FR: 'en', IT: 'en', NL: 'en', SE: 'en', NO: 'en',
  DK: 'en', FI: 'en', PL: 'en', TR: 'en', IN: 'en', SG: 'en',
  PH: 'en', MY: 'en', ID: 'en', TH: 'en', UA: 'en',
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  // Get country from Vercel's geo headers
  const country = req.headers['x-vercel-ip-country'] || '';
  const lang = COUNTRY_LANG[country] || 'en';

  res.json({
    lang: lang,
    country: country,
    detected: !!COUNTRY_LANG[country]
  });
};
