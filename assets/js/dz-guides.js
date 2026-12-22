---
layout: null
permalink: /assets/js/dz-guides.js
---
/* Step-by-step guides that used to be pages of their own, now shown on their disease page.
   Built from the old guide pages; dz-more.js shows them and loads each guide's script when the disease opens. */
window.DZ_GUIDES = {
 "sbp": {
  "t": "Spontaneous bacterial peritonitis",
  "lede": "Diagnosis, empirical treatment, albumin, treatment failure and prophylaxis in adults with cirrhosis and ascites.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: BSG/BASL 2021</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Follow your local antimicrobial policy, and involve the hepatology team.</p>\n\n  <div class=\"ie\" data-guide=\"sbp\" aria-live=\"polite\"><noscript>This guide needs JavaScript turned on.</noscript></div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.basl.org.uk/uploads/Portal%20Hypertension%20SIG/gutjnl-2020-321790.full_.pdf\" target=\"_blank\" rel=\"noopener\">BSG/BASL guidelines on the management of ascites in cirrhosis (Gut 2021)</a>; EASL clinical practice guidelines for decompensated cirrhosis (2018); Baveno VII consensus (2022).</p>",
  "js": [
   "/assets/js/guides/sbp.js"
  ]
 },
 "cdiff": {
  "t": "C. difficile treatment",
  "lede": "Answer two questions to reach the NICE-recommended treatment for adults with C. difficile infection. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: NICE NG199</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Confirm with microbiology and local antimicrobial guidelines. Children and complex cases need specialist advice.</p>\n  \n  <div class=\"ie\" data-guide=\"cdiff\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.nice.org.uk/guidance/ng199\" target=\"_blank\" rel=\"noopener\">NICE NG199: Clostridioides difficile infection: antimicrobial prescribing (2021)</a>; severity markers from PHE guidance (2013).</p>",
  "js": [
   "/assets/js/guides/cdiff.js"
  ]
 },
 "syphilis": {
  "t": "Syphilis serology",
  "lede": "Interpret treponemal tests and the RPR, then treatment by stage and follow-up after treatment.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: BASHH 2024</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Refer positive results to sexual health for staging, treatment and partner notification.</p>\n\n  <div class=\"ie\" data-guide=\"syphilis\" aria-live=\"polite\"><noscript>This guide needs JavaScript turned on.</noscript></div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://bashh.org/_userfiles/pages/files/syphilis_2024.pdf\" target=\"_blank\" rel=\"noopener\">BASHH UK guidelines for the management of syphilis 2024</a>; <a href=\"https://bashh.org/_userfiles/pages/files/syphilis_in_pregnancy_2024.pdf\" target=\"_blank\" rel=\"noopener\">BASHH syphilis in pregnancy 2024</a>.</p>",
  "js": [
   "/assets/js/guides/syphilis.js"
  ]
 },
 "tb": {
  "t": "Tuberculosis",
  "lede": "Latent TB testing and treatment, standard treatment with weight-banded doses, liver toxicity, and isolation, for adults.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: NICE NG33</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Manage TB with your local TB service; children and drug-resistant TB need specialist care.</p>\n\n  <div class=\"ie\" data-guide=\"tb\" aria-live=\"polite\"><noscript>This guide needs JavaScript turned on.</noscript></div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.nice.org.uk/guidance/ng33\" target=\"_blank\" rel=\"noopener\">NICE NG33 Tuberculosis (updated 2024)</a>; BNF; <a href=\"https://www.medicines.org.uk/emc/product/1596/smpc\" target=\"_blank\" rel=\"noopener\">Rifater SmPC</a>; Nahid P et al. ATS/CDC/IDSA treatment of drug-susceptible TB (Clin Infect Dis 2016); Saukkonen JJ et al. ATS hepatotoxicity of antituberculosis therapy (Am J Respir Crit Care Med 2006); Joint Tuberculosis Committee of the BTS (Thorax 1998).</p>",
  "js": [
   "/assets/js/guides/tb.js"
  ]
 },
 "rabies": {
  "t": "Rabies post-exposure advice",
  "lede": "Work through the UKHSA risk assessment for a possible rabies exposure: animal, country, contact and immune status give the composite risk and the treatment. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: UKHSA rabies guidelines</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only, for England. UKHSA’s Rabies and Immunoglobulin Service (RIgS) completes the risk assessment and supplies vaccine and immunoglobulin.</p>\n  <p class=\"ie-contact\"><strong>RIgS: 0330 128 1020</strong> (9:30am–5pm, 7 days). Out of hours: highest-risk exposures only. Check the country on the <a href=\"https://www.gov.uk/government/publications/rabies-risks-by-country\" target=\"_blank\" rel=\"noopener\">UKHSA rabies risks by country</a> list.</p>\n  <div class=\"ie\" data-guide=\"rabies\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.gov.uk/government/publications/rabies-post-exposure-prophylaxis-management-guidelines\" target=\"_blank\" rel=\"noopener\">UKHSA rabies post-exposure treatment: management guidelines</a> (2023), including the risk assessment summary (updated June 2025) and the interim HRIG recommendations (June 2025); <a href=\"https://www.gov.uk/government/publications/immunoglobulin-when-to-use/rabies-and-immunoglobulin-service-rigs\" target=\"_blank\" rel=\"noopener\">RIgS</a>.</p>",
  "js": [
   "/assets/js/guides/rabies.js"
  ]
 },
 "candidaemia": {
  "t": "Candidaemia treatment",
  "lede": "Answer two questions to reach a suggested treatment for adults with Candida in a blood culture. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: ECMM/ISHAM/ASM 2025</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Discuss every case with microbiology. Candida in sputum or urine is usually colonisation and does not need treatment.</p>\n\n  <div class=\"ie\" data-guide=\"candida\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.thelancet.com/journals/laninf/article/PIIS1473-3099(24)00749-7/fulltext\" target=\"_blank\" rel=\"noopener\">ECMM/ISHAM/ASM global guideline for candidiasis (Lancet Infect Dis 2025)</a>; <a href=\"https://infectiousdiseases.med.wayne.edu/pdfs/idsacandida.pdf\" target=\"_blank\" rel=\"noopener\">IDSA candidiasis guideline (2016)</a>; <a href=\"https://www.gov.uk/government/publications/candida-auris-laboratory-investigation-management-and-infection-prevention-and-control\" target=\"_blank\" rel=\"noopener\">UKHSA C. auris guidance (2025)</a>.</p>",
  "js": [
   "/assets/js/guides/candida.js"
  ]
 },
 "aspergillosis": {
  "t": "Invasive aspergillosis treatment",
  "lede": "Answer each question to reach a suggested first-line treatment for invasive pulmonary aspergillosis in adults. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: ESCMID-ECMM-ERS 2017</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Discuss with microbiology and haematology. To classify the episode as proven, probable or possible, use the <a href=\"{{ '/scores/#ipa' | relative_url }}\">EORTC/MSGERC criteria</a>; for levels, use the <a href=\"{{ '/antifungals/#tdm-section' | relative_url }}\">antifungal TDM helper</a>.</p>\n\n  <div class=\"ie\" data-guide=\"aspergillus\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://abdn.elsevierpure.com/files/114088573/EFISG_Guideline_Asp_Version_1_5_1_2017_09_29_1843_submitted.pdf\" target=\"_blank\" rel=\"noopener\">ESCMID-ECMM-ERS Aspergillus guideline (2017)</a>; <a href=\"https://www.ebmt.org/sites/default/files/migration_legacy_files/document/ECIL%206-Triazole-TDM-07-12-2015-Lewis-R-et-al.pdf\" target=\"_blank\" rel=\"noopener\">ECIL-6 triazole TDM (2015)</a>; UK product licences for doses.</p>",
  "js": [
   "/assets/js/guides/aspergillus.js"
  ]
 },
 "neutsep": {
  "t": "Neutropenic sepsis",
  "lede": "Initial antibiotics, then whether and when to add an antifungal if the fever persists. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: NICE CG151</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only, for adults having anticancer treatment. Follow your local haematology and antimicrobial policies and discuss with the haematology and microbiology teams.</p>\n\n  <div class=\"ie\" data-guide=\"neutsep\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.nice.org.uk/guidance/cg151/chapter/recommendations\" target=\"_blank\" rel=\"noopener\">NICE CG151: Neutropenic sepsis (2012)</a>; <a href=\"https://infectiousdiseases.med.wayne.edu/pdfs/idsafebrileneutropenia2010.pdf\" target=\"_blank\" rel=\"noopener\">IDSA febrile neutropenia guideline (2010)</a>; <a href=\"https://www.leukemia-net.org/treat_research/supportive_care/standards_sop_and_recommendations/e4702/infoboxContent5848/ECIL3EmpiricalAntifungalTherapyUpdate2009.pdf\" target=\"_blank\" rel=\"noopener\">ECIL-3 empirical antifungal therapy (2009)</a>.</p>",
  "js": [
   "/assets/js/guides/neutsep.js"
  ]
 },
 "sab": {
  "t": "S. aureus bacteraemia",
  "lede": "First-line treatment, the SAB bundle, risk stratification, duration and early oral switch in adults.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: IDSA/ESCMID 2026</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Every S. aureus bacteraemia should be reviewed by an infection specialist. Follow your local antimicrobial policy.</p>\n\n  <div class=\"ie\" data-guide=\"sab\" aria-live=\"polite\"><noscript>This guide needs JavaScript turned on.</noscript></div>\n\n  <p class=\"ie-source\">Sources: IDSA/ESCMID 2026 consensus statements, “Staphylococcus aureus bacteremia: risk stratification, diagnostic evaluation, and management of adults and children”; SNAP trial (cefazolin vs flucloxacillin, N Engl J Med 2026); Kaasch AJ et al. SABATO (Lancet Infect Dis 2024); Thwaites GE et al. ARREST (Lancet 2018); Tong SYC et al. CAMERA2 (JAMA 2020); 2020 vancomycin therapeutic monitoring consensus; ESC 2023 endocarditis guidelines.</p>",
  "js": [
   "/assets/js/guides/sab.js"
  ]
 },
 "gnb": {
  "t": "Gram-negative bacteraemia",
  "lede": "Empirical choice, then targeted treatment for ESBL, AmpC, carbapenemase producers and non-fermenters, with duration and oral switch. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: IDSA 2026 AMR guidance</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only, for adults. Follow your local antimicrobial policy and discuss resistant organisms with microbiology.</p>\n\n  <div class=\"ie\" data-guide=\"gnb\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.idsociety.org/practice-guideline/amr-guidance/\" target=\"_blank\" rel=\"noopener\">IDSA 2026 guidance on antimicrobial-resistant Gram-negative infections</a>; MERINO (JAMA 2018); BALANCE (NEJM 2025); <a href=\"https://www.gov.uk/government/publications/antimicrobial-intravenous-to-oral-switch-criteria-for-early-switch/national-antimicrobial-intravenous-to-oral-switch-ivos-criteria-for-early-switch\" target=\"_blank\" rel=\"noopener\">UKHSA IV-to-oral switch criteria</a>.</p>",
  "js": [
   "/assets/js/guides/gnb.js"
  ]
 },
 "ie": {
  "t": "Endocarditis: workup and treatment",
  "lede": "A step-by-step pathway for adults with suspected infective endocarditis, from the first blood cultures to follow-up: ECG and echo, when to use cardiac CT and PET, monitoring, when to call the surgeons and when to step down to oral antibiotics. The antibiotic chooser is at the end.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: ESC 2023</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Manage every case with microbiology/ID and the Endocarditis Team, and follow local guidelines. Ticks are not saved and the copied note contains no patient details. For diagnosis, use the <a href=\"{{ '/scores/#duke' | relative_url }}\">2023 Duke-ISCVID criteria</a>.</p>\n\n  <div id=\"iep\" class=\"iep\">\n    <noscript>This pathway needs JavaScript turned on.</noscript>\n  </div>\n\n  <section class=\"iep-ph iep-abx\" id=\"ie-abx\">\n    <p class=\"iep-n\">Antibiotics</p>\n    <h2>Antibiotic chooser</h2>\n    <p class=\"iep-lede\">Answer each question to reach a suggested regimen. Tap any earlier answer to change it.</p>\n    <div id=\"ie\" class=\"ie\" data-guide=\"ie\" aria-live=\"polite\">\n      <noscript>This guide needs JavaScript turned on.</noscript>\n    </div>\n  </section>\n\n  <p class=\"ie-source\">Source: <a href=\"https://doi.org/10.1093/eurheartj/ehad193\" target=\"_blank\" rel=\"noopener\">2023 ESC Guidelines for the management of endocarditis</a> (Delgado V et al. Eur Heart J 2023;44:3948). Classes and levels are from its recommendation tables. Items marked Practice are common UK practice without an ESC class; prophylaxis advice also cites <a href=\"https://www.nice.org.uk/guidance/cg64\" target=\"_blank\" rel=\"noopener\">NICE CG64</a>.</p>",
  "js": [
   "/assets/js/iepath.js",
   "/assets/js/guides/ie.js"
  ]
 },
 "ruti": {"t": "Preventing recurrent UTI", "lede": "Work down the steps, moving on if infections continue.", "meta": "<span class=\"pm-check\">Checked December 2026</span><span>Main sources: SAPG 2026; NICE NG112</span>", "body": "<div class=\"tbl-wrap\"><table class=\"ab-tbl ruti-tbl\"><colgroup><col style=\"width:20%\"><col style=\"width:48%\"><col style=\"width:32%\"></colgroup><thead><tr><th>Step</th><th>What to do</th><th>Review or timing</th></tr></thead><tbody><tr><th scope=\"row\">1. Self-care</th><td>Drink about 2.5 L a day (SAPG); wipe front to back; avoid douching; pass urine after sex. Consider stopping spermicide or a diaphragm. Good diabetes control</td><td></td></tr><tr><th scope=\"row\">2. Vaginal oestrogen</th><td>Around or after the menopause. Not systemic HRT. Previous breast cancer: see NICE NG23. Off licence for this use</td><td>Try for at least 6 months (SAPG). Review within 12 months</td></tr><tr><th scope=\"row\">3. Single dose after a trigger</th><td>Trimethoprim 200 mg if sensitive, within 2 hours of sex (SAPG). NICE also lists nitrofurantoin 100 mg if eGFR is 45 or more; second choice amoxicillin 500 mg or cefalexin 500 mg</td><td>Within 6 months</td></tr><tr><th scope=\"row\">4. Methenamine</th><td>1 g twice daily. Avoid alkalinising sachets; contraindicated in renal or hepatic impairment</td><td>SAPG: at least 6 months, up to a year. NICE: within 6 months, then every 12 months</td></tr><tr><th scope=\"row\">5. Investigate</th><td>Ultrasound and post-void bladder scan; urology or specialist referral</td><td>Before nightly antibiotics</td></tr><tr><th scope=\"row\">6. Nightly antibiotic</th><td>Trimethoprim 100 mg, or nitrofurantoin 50–100 mg if eGFR is 45 or more. Second choice by culture: cefalexin 125 mg, or amoxicillin 250 mg (NICE only). Not with a long-term catheter (SAPG)</td><td>SAPG: stop or review at 3–6 months; no evidence of benefit beyond that. NICE: review at least every 6 months</td></tr></tbody></table></div><h5 class=\"dzm-sub\">Where SAPG and NICE differ</h5><ul><li><b>Methenamine:</b> NICE places it after self-care, oestrogen and single doses have not been enough. SAPG offers it alongside single-dose treatment.</li><li><b>Antibiotic choice:</b> SAPG names only trimethoprim for single doses and does not list amoxicillin. NICE gives four options.</li><li><b>Rotating antibiotics:</b> SAPG discourages it. NICE leaves it to local policy.</li></ul><p>D-mannose (200 mL of a 1% solution each evening) can be tried. Evidence for cranberry is uncertain, with no benefit shown in older women.</p><p class=\"ie-disclaimer\">Nitrofurantoin long term: watch for lung and liver reactions. Trimethoprim: avoid in the first trimester of pregnancy.</p>", "js": []},
 "malaria": {
  "t": "Malaria treatment",
  "lede": "Answer each question to reach a suggested treatment for adults with imported malaria. Tap any earlier answer to change it.",
  "meta": "<span class=\"pm-check\">Checked November 2026</span><span>Main source: UK malaria guidelines 2016; UKHSA</span>",
  "body": "<p class=\"ie-disclaimer\">A guide only. Discuss every case with infectious diseases or tropical medicine, and check doses against weight, interactions and local guidelines. Children and pregnant women need specialist input.</p>\n  \n  <div class=\"ie\" data-guide=\"malaria\" aria-live=\"polite\">\n    <noscript>This guide needs JavaScript turned on.</noscript>\n  </div>\n\n  <p class=\"ie-source\">Sources: <a href=\"https://www.journalofinfection.com/action/showPdf?pii=S0163-4453%2816%2900047-5\" target=\"_blank\" rel=\"noopener\">UK malaria treatment guidelines 2016</a> (Lalloo DG et al. J Infect 2016;72:635–49); <a href=\"https://www.gov.uk/government/publications/management-of-treatment-failure-recrudescence-in-falciparum-malaria\" target=\"_blank\" rel=\"noopener\">UKHSA interim guidance on falciparum treatment failure (2024–25)</a>.</p>",
  "js": [
   "/assets/js/guides/malaria.js"
  ]
 }
};
