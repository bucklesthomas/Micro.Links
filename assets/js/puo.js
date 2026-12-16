/* Pyrexia (fever) of unknown origin in adults: a staged workup checklist and reference tables.
   UK sources first: BHIVA PUO guideline 2023 (people with HIV, CD4 < 350; general principles), BHIVA/BASHH/BIA adult HIV testing 2020,
   RCR/RCP evidence-based indications for PET-CT in the UK 2022, BSR giant cell arteritis guideline 2020, NICE NG33 (TB),
   UKHSA Imported Fever Service. Reviews: Mulders-Manders, Simon, Bleeker-Rovers (Clin Med 2015), Bleeker-Rovers et al. (Medicine 2007),
   Wright and Auwaerter (OFID 2020). HLH: La Rosee et al. (Blood 2019), Fardet HScore (2014). Still's disease: Yamaguchi criteria (1992).
   Items tagged "Practice point" are common UK practice rather than a specific recommendation. Nothing is stored. */
(function () {
  var host = document.getElementById('puo');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var hashMode = !!document.getElementById('view-links');
  var base = ((document.querySelector('script[data-base]') || { getAttribute: function () { return '/'; } }).getAttribute('data-base') || '/').replace(/\/$/, '');
  function url(p) { return hashMode ? '#' + p.replace(/^\/|\/$/g, '') : base + p; }

  var SRC = {
    cm: ['Clin Med 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4953114/', 'Mulders-Manders C, Simon A, Bleeker-Rovers C. Fever of unknown origin. Clin Med (Lond) 2015;15:280-4'],
    br: ['Bleeker-Rovers 2007', 'https://pubmed.ncbi.nlm.nih.gov/17220753/', 'Bleeker-Rovers CP et al. A prospective multicenter study on fever of unknown origin: the yield of a structured diagnostic protocol. Medicine 2007;86:26-38'],
    wa: ['Wright 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7237822/', 'Wright WF, Auwaerter PG. Fever and fever of unknown origin: review, recent advances, and lingering dogma. Open Forum Infect Dis 2020;7:ofaa132'],
    bh: ['BHIVA 2023', 'https://pubmed.ncbi.nlm.nih.gov/37956976/', 'van Halsema CL, Eades CP, Johnston VJ, Miller RF. BHIVA guideline: the clinical investigation and management of pyrexia of unknown origin in people with HIV. HIV Med 2023;24 Suppl 4:3-18'],
    hivt: ['HIV testing 2020', 'https://www.bashh.org/resources/2/hiv_testing_guidelines_with_bhivabia_2020', 'BHIVA/BASHH/BIA adult HIV testing guidelines 2020 (unexplained fever is an indicator condition)'],
    rcr: ['RCR PET-CT 2022', 'https://www.rcr.ac.uk/our-services/all-our-publications/clinical-radiology-publications/evidence-based-indications-for-the-use-of-pet-ct-in-the-united-kingdom-2022/', 'RCR and RCP. Evidence-based indications for the use of PET-CT in the United Kingdom 2022 (pyrexia of unknown origin)'],
    gca: ['BSR GCA 2020', 'https://doi.org/10.1093/rheumatology/kez672', 'Mackie SL et al. British Society for Rheumatology guideline on diagnosis and treatment of giant cell arteritis. Rheumatology 2020;59:e1-e23'],
    ng33: ['NICE NG33', 'https://www.nice.org.uk/guidance/ng33', 'NICE NG33 Tuberculosis'],
    ifs: ['UKHSA IFS', 'https://www.gov.uk/guidance/imported-fever-service-ifs', 'UKHSA Imported Fever Service'],
    qf: ['UKHSA Q fever', 'https://www.gov.uk/guidance/q-fever', 'UKHSA Q fever: guidance, data and analysis'],
    hlh: ['HLH 2019', 'https://doi.org/10.1182/blood.2018894618', 'La Rosee P et al. Recommendations for the management of hemophagocytic lymphohistiocytosis in adults. Blood 2019;133:2465-77'],
    hs: ['HScore', 'https://doi.org/10.1002/art.38690', 'Fardet L et al. Development and validation of the HScore, a score for the diagnosis of reactive hemophagocytic syndrome. Arthritis Rheumatol 2014;66:2613-20'],
    aosd: ['Yamaguchi 1992', 'https://pubmed.ncbi.nlm.nih.gov/?term=Yamaguchi+preliminary+criteria+classification+adult+Still%27s+disease', 'Yamaguchi M et al. Preliminary criteria for classification of adult Still\'s disease. J Rheumatol 1992;19:424-30'],
    ds: ['Durack 1991', 'https://pubmed.ncbi.nlm.nih.gov/?term=Durack+Street+fever+of+unknown+origin+reexamined+and+redefined', 'Durack DT, Street AC. Fever of unknown origin: reexamined and redefined. Curr Clin Top Infect Dis 1991;11:35-51'],
    ie: ['Site IE guide', '/diseases/#dz-ie', 'Endocarditis workup and treatment (ESC 2023)'],
    zo: ['Site zoonoses', '/zoonoses/', 'Zoonoses and animal exposure'],
    pp: ['Practice point', '', 'Common UK practice rather than a specific guideline recommendation']
  };
  function tag(k) {
    var s = SRC[k]; if (!s) return '';
    if (!s[1]) return '<span class="src-tag pp" title="' + esc(s[2]) + '">' + esc(s[0]) + '</span>';
    if (s[1].charAt(0) === '/') return '<a class="src-tag" href="' + esc(url(s[1])) + '" title="' + esc(s[2]) + '">' + esc(s[0]) + '</a>';
    return '<a class="src-tag" href="' + esc(s[1]) + '" target="_blank" rel="noopener" title="' + esc(s[2]) + '">' + esc(s[0]) + '</a>';
  }
  function tags(a) { return a && a.length ? ' <span class="src-tags">' + a.map(tag).join('') + '</span>' : ''; }

  /* [item, detail, [sources]] */
  var STEPS = [
    ['Is it really PUO?', [
      ['Fever confirmed on a temperature chart', 'Several readings of 38.3°C or more over at least 3 weeks. Observed readings if factitious fever is possible: pulse that does not rise with temperature, readings over 41°C, no daily variation.', ['cm', 'wa']],
      ['Not neutropenic, not HIV-related, not hospital-acquired, not just back from travel', 'These are different problems with their own pathways (see the table above).', ['ds']],
      ['Stop antibiotics, and NSAIDs or steroids where safe', 'They mask fever patterns and clues and cut culture yield.', ['cm']],
      ['Stop or swap non-essential drugs (drug fever)', 'Common culprits: beta-lactams, sulfonamides, anticonvulsants, allopurinol, antiarrhythmics, antidepressants. Fever usually settles within a few days of stopping.', ['wa', 'pp']]]],
    ['Repeat the history and examination', [
      ['Lifelong travel history', 'Country of birth, countries lived in, and all travel, including years ago (TB, histoplasmosis, leishmaniasis, melioidosis, brucellosis).', ['bh']],
      ['Exposures', 'Animals and farms, unpasteurised dairy, occupation, sexual history, injecting drug use, TB contacts, recent procedures or implants, family history of fever.', ['cm', 'bh']],
      ['Full drug history', 'Including over-the-counter, herbal and recently started drugs.', ['wa']],
      ['Targeted examination, repeated', 'Fundi, temporal arteries, teeth and sinuses, lymph nodes, heart murmur, liver and spleen, skin and rash, joints, testes and prostate, any lines or implants.', ['cm']],
      ['Age over 50: ask about headache, jaw claudication, visual symptoms and shoulder or hip girdle pain', 'Large-vessel GCA can present as fever, sweats and weight loss alone.', ['gca']]]],
    ['Baseline tests (before calling it PUO)', [
      ['FBC with differential and film; U&E; LFT; LDH; CK; CRP and ESR; ferritin; protein electrophoresis', '', ['cm', 'br']],
      ['ANA and rheumatoid factor', 'Add ANCA, complement and cryoglobulins if there is a vasculitic clue; check cryoglobulins early anyway.', ['cm']],
      ['Three sets of blood cultures before any antibiotics', 'Separate venepunctures. Tell the lab if you suspect Brucella (hazard group 3).', ['cm', 'ie']],
      ['Urinalysis and urine culture', '', ['cm']],
      ['HIV test', 'Unexplained fever is an HIV indicator condition: recommend a test to everyone.', ['hivt']],
      ['Hepatitis B and C, and syphilis serology', '', ['bh', 'pp']],
      ['TB: IGRA and mycobacterial culture of any sample (sputum, early morning urine, tissue)', 'A negative IGRA does not rule out active TB.', ['ng33', 'cm']],
      ['Chest X-ray and abdominal ultrasound', 'Many centres go to CT chest, abdomen and pelvis at this stage.', ['cm', 'pp']],
      ['Fundoscopy', 'Roth spots, choroidal tubercles, candida, vasculitis.', ['cm']],
      ['Thyroid function', '', ['wa']]]],
    ['Follow the clues', [
      ['Send targeted serology only; do not send a random panel', 'Untargeted serology has a low yield and many false positives.', ['cm']],
      ['Animals, farm, abattoir or unpasteurised dairy: Q fever and Brucella serology', 'Cat scratch or flea exposure: Bartonella. Rats or fresh water: leptospirosis.', ['qf', 'zo']],
      ['Travel or migration: discuss with the UKHSA Imported Fever Service', 'Think malaria, enteric fever, visceral leishmaniasis, endemic fungi, Strongyloides and amoebic liver abscess.', ['ifs', 'bh']],
      ['Murmur, prosthetic valve, device or injecting drug use: echocardiogram', 'Culture-negative endocarditis: Coxiella, Bartonella and Brucella serology, and 16S PCR on valve tissue.', ['ie']],
      ['Age over 50 with GCA features: urgent same-day rheumatology pathway', 'Temporal and axillary artery ultrasound or temporal artery biopsy. Do not delay steroids if GCA is strongly suspected.', ['gca']],
      ['Very high ferritin: think adult-onset Still\'s disease or HLH', 'HLH: cytopenias, high triglycerides, low fibrinogen, organomegaly. Calculate the HScore and involve haematology urgently.', ['aosd', 'hlh', 'hs']],
      ['Cytopenias: bone marrow biopsy (trephine) with culture for bacteria, mycobacteria and fungi', 'Not useful without a marrow clue.', ['bh', 'cm']],
      ['Lymph node or mass: excision or core biopsy rather than fine needle aspiration', 'Send for histology and for bacterial and mycobacterial culture, not formalin alone.', ['bh']]]],
    ['No clues: whole-body imaging', [
      ['FDG PET-CT', 'Helps in about half of cases, mainly by finding a biopsy site. PUO is an established UK indication.', ['rcr', 'cm', 'wa']],
      ['Scan before starting steroids if you can', 'Steroids reduce FDG uptake in inflammation.', ['pp']],
      ['Biopsy what PET-CT lights up', 'Uptake does not tell infection from inflammation or tumour.', ['bh']],
      ['PET-CT normal and aged over 50: consider temporal artery ultrasound or biopsy', 'PET-CT can miss GCA limited to the temporal arteries.', ['cm', 'gca']]]],
    ['Treatment while undiagnosed', [
      ['Stable: no empirical antibiotics', 'Fever alone is not an indication; blind treatment rarely cures and hides the answer.', ['bh', 'wa']],
      ['Unstable or septic: cultures first, then broad-spectrum antibiotics per local sepsis policy', 'Where possible avoid drugs active against mycobacteria (quinolones, macrolides, carbapenems) until TB samples are sent.', ['bh']],
      ['Avoid empirical steroids', 'Exception: strongly suspected GCA. Otherwise discuss with rheumatology first, and only after cultures and a biopsy if one is possible.', ['cm', 'gca']],
      ['Empirical TB, antifungal or antiparasitic treatment only after MDT discussion', 'With all samples sent first.', ['bh']],
      ['Paracetamol or an NSAID for symptoms', '', ['cm']],
      ['Ask for second opinions: ID, rheumatology, haematology', '', ['bh']]]],
    ['Still no diagnosis', [
      ['Explain that up to half of patients never get a diagnosis, and that the outlook is usually good', 'Most undiagnosed fevers settle by themselves, though it can take months.', ['br', 'cm']],
      ['Re-investigate only for new clues or deterioration', 'Review in clinic, repeat the history and examination, and repeat tests only when something changes.', ['cm']],
      ['Recurrent episodes with well periods in between: think autoinflammatory (periodic fever) syndromes', 'Refer to rheumatology; anakinra can be tried by specialists.', ['cm']]]]
  ];

  var CAT = [
    ['Classic', 'Fever of 38.3°C or more for at least 3 weeks, no cause after a set of baseline tests (in hospital or as an outpatient).', 'This page', '', ['ds', 'cm']],
    ['Nosocomial', 'Fever starting in hospital, not present or incubating on admission, no cause after 3 days including 2 days of cultures.', 'Think lines, C. difficile, drugs, VTE, sinusitis, acalculous cholecystitis', '', ['ds']],
    ['Neutropenic', 'Neutrophils under 0.5 × 10⁹/L, no cause after 3 days.', 'Neutropenic sepsis', '/diseases/#dz-neutsep', ['ds']],
    ['HIV-associated', 'Fever over 4 weeks as an outpatient or 3 days as an inpatient in someone with HIV.', 'HIV opportunistic infections (BHIVA PUO guideline if CD4 under 350)', '/hiv-oi/', ['ds', 'bh']],
    ['Returned traveller', 'Fever within weeks of travel to the tropics.', 'Returned traveller with fever (exclude malaria first)', '/returned-traveller/', ['ifs']]
  ];

  var CAUSES = [
    ['Infection', 'TB (especially extrapulmonary), endocarditis, abscess (liver, splenic, renal, psoas, dental), osteomyelitis and discitis, prosthetic and line infections, CMV and EBV, Q fever, brucellosis, Bartonella, Whipple\'s disease, visceral leishmaniasis, endemic fungi', ['cm', 'wa']],
    ['Inflammatory', 'Giant cell arteritis and polymyalgia, adult-onset Still\'s disease, SLE, other vasculitis, sarcoidosis, inflammatory bowel disease, autoinflammatory syndromes', ['cm', 'wa']],
    ['Cancer', 'Lymphoma (the classic), leukaemia, renal cell carcinoma, hepatocellular carcinoma, atrial myxoma, metastatic disease', ['cm', 'wa']],
    ['Other', 'Drug fever, venous thromboembolism, haematoma, thyroiditis, factitious fever, HLH (usually secondary to one of the above)', ['wa', 'hlh']]
  ];

  var CLUES = [
    ['Very high ferritin (thousands)', 'Adult-onset Still\'s disease, HLH, lymphoma, disseminated infection', ['aosd', 'hlh']],
    ['Raised alkaline phosphatase', 'Liver granulomas (TB, sarcoid, Q fever), GCA, lymphoma, liver abscess or metastases', ['bh', 'pp']],
    ['Very high LDH', 'Lymphoma, HLH, disseminated histoplasmosis', ['pp']],
    ['Cytopenias or splenomegaly', 'Lymphoma, HLH, visceral leishmaniasis, miliary TB, brucellosis; marrow biopsy', ['bh']],
    ['New murmur, splinters or haematuria', 'Endocarditis, including culture-negative (Coxiella, Bartonella)', ['ie']],
    ['Monocytosis or lymphopenia', 'TB, brucellosis, lymphoma', ['pp']],
    ['Eosinophilia', 'Parasites, drug reaction (DRESS), lymphoma, EGPA', ['pp']],
    ['Salmon-pink evanescent rash with arthralgia and sore throat', 'Adult-onset Still\'s disease', ['aosd']],
    ['Polyclonal raised IgG and low albumin', 'Chronic infection, autoimmune disease, visceral leishmaniasis', ['pp']],
    ['Monoclonal band', 'Lymphoma, myeloma, Castleman disease', ['pp']]
  ];

  var st = { tick: {} };
  function draw() {
    var h = '<h2 class="section-title">Is this classic PUO?</h2><div class="tbl-wrap"><table class="ab-tbl"><thead><tr><th>Type</th><th>Definition</th><th>Where to go</th></tr></thead><tbody>' +
      CAT.map(function (c) { return '<tr><td>' + esc(c[0]) + '</td><td>' + esc(c[1]) + tags(c[4]) + '</td><td>' + (c[3] ? '<a href="' + esc(url(c[3])) + '">' + esc(c[2]) + '</a>' : esc(c[2])) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<div class="ie-result" data-tone="amber"><p class="ie-eyebrow">Act now, not as PUO</p><ul>' +
      '<li>Septic or unstable: cultures and treat as sepsis</li>' +
      '<li>Recent travel to a malaria area: malaria tests today</li>' +
      '<li>Over 50 with headache, jaw claudication or visual symptoms: same-day GCA pathway</li>' +
      '<li>Cytopenias with very high ferritin: think HLH, urgent haematology</li></ul></div>';
    h += '<h2 class="section-title">Workup checklist</h2><p class="ab-note">Tick as you go. Copy for Epic lists what is done and what is still to do. Ticks are not saved.</p>';
    STEPS.forEach(function (s, i) {
      h += '<section class="iep-ph"><p class="iep-n">Step ' + (i + 1) + '</p><h2>' + esc(s[0]) + '</h2><div class="iep-list">' + s[1].map(function (it, j) {
        var k = i + '_' + j;
        return '<label class="opt toggle iep-i"><input type="checkbox" data-k="' + k + '"' + (st.tick[k] ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(it[0]) + tags(it[2]) + (it[1] ? '<small>' + esc(it[1]) + '</small>' : '') + '</span></label>';
      }).join('') + '</div></section>';
    });
    h += '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button><button type="button" class="reset" data-clear>Clear ticks</button></div>';
    h += '<h2 class="section-title">Clues that point somewhere</h2><div class="tbl-wrap"><table class="ab-tbl"><thead><tr><th>Clue</th><th>Think of</th></tr></thead><tbody>' +
      CLUES.map(function (c) { return '<tr><td>' + esc(c[0]) + '</td><td>' + esc(c[1]) + tags(c[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    h += '<h2 class="section-title">Causes</h2><p class="ab-note">In a Dutch multicentre study using a structured protocol, 16% had infection, 22% inflammatory disease, 7% cancer, 4% other causes and 51% no diagnosis.' + tags(['br']) + ' In people over 65, inflammatory causes (mainly GCA and polymyalgia) lead and fewer remain undiagnosed.' + tags(['wa']) + ' Most cases are unusual presentations of common diseases.' + tags(['cm']) + '</p>';
    h += '<div class="tbl-wrap"><table class="ab-tbl"><thead><tr><th>Group</th><th>Examples</th></tr></thead><tbody>' +
      CAUSES.map(function (c) { return '<tr><td>' + esc(c[0]) + '</td><td>' + esc(c[1]) + tags(c[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    host.innerHTML = h;
  }
  function note() {
    var L = ['PUO workup'];
    STEPS.forEach(function (s, i) {
      var done = [], todo = [];
      s[1].forEach(function (it, j) { (st.tick[i + '_' + j] ? done : todo).push(it[0].replace(/[:;,.](?=\s|$)/g, '').replace(/\s*\([^)]*\)/g, '')); });
      if (!done.length) return;
      L.push('', s[0].replace(/[?()]/g, '')); done.forEach(function (d) { L.push('Done ' + d); }); todo.forEach(function (d) { L.push('To do ' + d); });
    });
    return L.join('\n');
  }
  function copy(btn) {
    var text = note();
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy for Epic'; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }
  host.addEventListener('click', function (e) {
    if (e.target.closest('a.src-tag')) { e.stopPropagation(); return; }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
    if (e.target.closest('[data-clear]')) { st.tick = {}; var y = window.scrollY; draw(); window.scrollTo(0, y); }
  });
  host.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) st.tick[k] = e.target.checked; });
  draw();
})();
