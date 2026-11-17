/**
 * data/seoDescriptions.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Hand-written meta descriptions per product slug, each ≤ 160 characters.
 *
 * The auto-generated description ("<Name> — EMS <generic> in Malaysia. <short
 * description> Available from Wise Heritage…") runs 280–490 chars and gets cut off in
 * search results. These condense the same message — what it is, the key spec, that it
 * is available in Malaysia from Wise Heritage — into the SERP budget.
 *
 * Products without an entry fall back to productDescription() in data/seoText.js.
 * When adding a product, add a line here too.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const PRODUCT_SEO_DESCRIPTIONS = {
  'biofilm-discloser':
    'EMS Biofilm Discloser in Malaysia: two-tone disclosing pellets that make invisible biofilm visible for faster, targeted GBT. From Wise Heritage.',
  'airflow-max':
    'AIRFLOW® MAX air polisher handpiece in Malaysia — gently removes biofilm, stains and early calculus from teeth, implants and aligners. From Wise Heritage.',
  'perioflow-max':
    'PERIOFLOW® MAX in Malaysia: slim, flexible single-use nozzle for subgingival GBT in periodontal and peri-implant pockets up to 9 mm. From Wise Heritage.',
  'airflow-perio':
    'AIRFLOW® PERIO prophylaxis powder in Malaysia: fine 25 µm glycine for gentle supra- and subgingival biofilm removal around teeth and implants.',
  'airflow-plus':
    'AIRFLOW® PLUS prophylaxis powder in Malaysia: 14 µm erythritol for minimally invasive biofilm and early calculus removal in ~90% of GBT cases.',
  'airflow-powder-classic':
    'AIRFLOW® POWDER CLASSIC in Malaysia: 40 µm sodium bicarbonate powder for supragingival stain and biofilm removal. Mint and Lemon. From Wise Heritage.',
  'airflow-one':
    'EMS AIRFLOW® One air polisher in Malaysia — high-precision biofilm and stain removal with intuitive controls and GBT-ready ergonomics. From Wise Heritage.',
  'airflow-prophylaxis-master':
    'AIRFLOW® Prophylaxis Master in Malaysia: the Swiss-made GBT platform combining AIRFLOW® MAX, PERIOFLOW® MAX and PIEZON® NO PAIN in one system.',
  'airflow-station':
    'Airflow® Station + in Malaysia: ultra-compact mobile prophylaxis station that turns AIRFLOW® devices into a 360° treatment companion. From Wise Heritage.',
  'piezon-250':
    'PIEZON® 250 ultrasonic scaler in Malaysia: ultra-compact, stand-alone Original Piezon® Method with no water line needed. From Wise Heritage.',
  'piezon-no-pain-built-in-kit':
    'PIEZON® NO PAIN Built-In Kit in Malaysia: chair-integrated ultrasonic scaler for comfortable calculus removal in pockets >4 mm. From Wise Heritage.',
  'piezon-built-in-kit':
    'PIEZON® Built-In Kit in Malaysia: cost-effective Swiss ultrasonic scaler with linear oscillation, built into virtually any dental chair. From Wise Heritage.',
  'piezon-led-handpiece':
    'PIEZON® EN-060 LED handpiece in Malaysia: 5,000 K daylight LED for clear supra- and subgingival calculus removal. From Wise Heritage, EMS Malaysia.',
  'piezon-no-led-handpiece-en041':
    'PIEZON® EN-041 handpiece (no LED) in Malaysia: universal ultrasonic handpiece for all PIEZON® tips and systems, incl. the Built-In Kit. From Wise Heritage.',
  'piezon-no-led-handpiece-en061':
    'PIEZON® EN-061 handpiece (no LED) in Malaysia: removes calculus supra- and subgingivally, for well-lit operatories. From Wise Heritage, EMS Malaysia.',
  'piezon-instrument-a':
    'PIEZON® Instrument A in Malaysia: Swiss-made supragingival ultrasonic tip for removing heavy, solid calculus in all quadrants. From Wise Heritage.',
  'piezon-instrument-p':
    'PIEZON® Instrument P in Malaysia: Swiss-made ultrasonic tip for stubborn supragingival calculus and subgingival deposits up to 4 mm. From Wise Heritage.',
  'piezon-pi-max-instrument':
    'PIEZON® PI MAX in Malaysia: PEEK ultrasonic tip for gentle calculus removal around implants and restorations, up to 3 mm, 50% more flexible.',
  'piezon-ps-instrument':
    'PIEZON® PS Perio Slim tip in Malaysia: probe-slim ultrasonic instrument removing calculus up to 10 mm, for 95% of cases. From Wise Heritage.',
  'piezon-psl-instrument':
    'PIEZON® PSL Perio Slim Left in Malaysia: curved ultrasonic tip for interdental calculus in mesial and distal areas, up to 8 mm. From Wise Heritage.',
  'piezon-psr-instrument':
    'PIEZON® PSR Perio Slim Right in Malaysia: curved ultrasonic tip for interdental calculus in mesial and distal areas, up to 8 mm. From Wise Heritage.',
}
