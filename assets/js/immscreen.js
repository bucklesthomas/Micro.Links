/* Infection screen before immunosuppression.
   Sources: Green Book chapters 6 (live vaccines and immunosuppression), 7, 25 (PCV20, 2026) and 28a (Shingrix for severely
   immunosuppressed adults from 18, September 2025); EULAR 2022 recommendations for screening and prophylaxis of chronic and
   opportunistic infections in AIIRD (and supporting SLR, Fragoulis et al. RMD Open 2022); EASL 2025 hepatitis B guideline;
   MHRA Drug Safety Update (rituximab: screen all for HBV); UKHSA migrant health guide (Strongyloides); NICE NG33 (TB). */
(function () {
  var host = document.getElementById('imms');
  if (!host) return;
  var SRC = {
    mhra: { l: 'MHRA 2013', t: 'MHRA Drug Safety Update: rituximab, screen for hepatitis B virus before treatment (December 2013)', u: 'https://www.gov.uk/drug-safety-update/rituximab-screen-for-hepatitis-b-virus-before-treatment' },
    eular1: { l: 'EULAR 2022 R1', t: 'EULAR 2022 recommendation 1: latent TB screening before bDMARDs and tsDMARDs', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular3: { l: 'EULAR 2022 R3', t: 'EULAR 2022 recommendation 3: latent TB treatment per national guidelines', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular4: { l: 'EULAR 2022 R4', t: 'EULAR 2022 recommendation 4: screen for HBV before immunosuppression', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular5: { l: 'EULAR 2022 R5', t: 'EULAR 2022 recommendation 5: consider HCV screening', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular6: { l: 'EULAR 2022 R6', t: 'EULAR 2022 recommendation 6: HIV screening recommended before bDMARDs', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular7: { l: 'EULAR 2022 R7', t: 'EULAR 2022 recommendation 7: VZV non-immune patients to be told about post-exposure prophylaxis', u: 'https://doi.org/10.1136/ard-2022-223335' },
    eular8: { l: 'EULAR 2022 R8', t: 'EULAR 2022 recommendation 8: PJP prophylaxis with high-dose glucocorticoids (over 15–30 mg prednisolone for over 2–4 weeks)', u: 'https://doi.org/10.1136/ard-2022-223335' },
    easl: { l: 'EASL 2025', t: 'EASL 2025 clinical practice guidelines on hepatitis B', u: 'https://pubmed.ncbi.nlm.nih.gov/?term=EASL+clinical+practice+guidelines+management+hepatitis+B+virus+infection+2025+J+Hepatol' },
    ng33: { l: 'NICE NG33', t: 'NICE NG33 Tuberculosis', u: 'https://www.nice.org.uk/guidance/ng33' },
    bia: { l: 'BIA 2024', t: 'UK guidelines for eosinophilia in returning travellers and migrants (BIA 2024): Strongyloides screening before immunosuppression', u: 'https://doi.org/10.1016/j.jinf.2024.106328' },
    mhg: { l: 'UKHSA migrant guide', t: 'UKHSA migrant health guide: helminth infections', u: 'https://www.gov.uk/guidance/helminth-infections-migrant-health-guide' },
    bsrrtx: { l: 'BSR rituximab', t: 'BSR and BHPR guideline on the use of rituximab in rheumatoid arthritis: immunoglobulins before treatment, 4–6 months after and before re-treatment', u: 'https://pubmed.ncbi.nlm.nih.gov/?term=BSR+BHPR+guideline+rituximab+rheumatoid+arthritis' },
    igrt: { l: 'UK IGRT consensus 2019', t: 'Wijetilleka S et al. Recommendations for immunoglobulin replacement therapy after B-cell targeted therapies in autoimmune rheumatic diseases. Rheumatology 2019', u: 'https://discovery.ucl.ac.uk/id/eprint/10084176/' },
    gb6: { l: 'Green Book ch 6', t: 'Green Book chapter 6: contraindications and special considerations (live vaccines and immunosuppression)', u: 'https://www.gov.uk/government/publications/contraindications-and-special-considerations-the-green-book-chapter-6' },
    gb7: { l: 'Green Book ch 7', t: 'Green Book chapter 7: immunisation of individuals with underlying medical conditions', u: 'https://www.gov.uk/government/publications/immunisation-of-individuals-with-underlying-medical-conditions-the-green-book-chapter-7' },
    gb18: { l: 'Green Book ch 18', t: 'Green Book chapter 18: hepatitis B', u: 'https://www.gov.uk/government/publications/hepatitis-b-the-green-book-chapter-18' },
    gb21: { l: 'Green Book ch 21', t: 'Green Book chapter 21: measles', u: 'https://www.gov.uk/government/publications/measles-the-green-book-chapter-21' },
    gb25: { l: 'Green Book ch 25', t: 'Green Book chapter 25: pneumococcal (PCV20)', u: 'https://www.gov.uk/government/publications/pneumococcal-the-green-book-chapter-25' },
    gb28a: { l: 'Green Book ch 28a', t: 'Green Book chapter 28a: shingles (Shingrix for severely immunosuppressed adults from 18)', u: 'https://www.gov.uk/government/publications/shingles-herpes-zoster-the-green-book-chapter-28a' },
    gb34: { l: 'Green Book ch 34', t: 'Green Book chapter 34: varicella', u: 'https://www.gov.uk/government/publications/varicella-the-green-book-chapter-34' },
    bnf: { l: 'BNF', t: 'BNF: co-trimoxazole prophylaxis doses', u: 'https://bnf.nice.org.uk/drugs/co-trimoxazole/' },
    smpc: { l: 'SmPC', t: 'Summary of product characteristics for the drug (emc)', u: 'https://www.medicines.org.uk/emc' },
    pp: { l: 'Practice point', t: 'Common UK practice; no single guideline source', u: '' }
  };
  var T = [
    ['ster', 'High-dose corticosteroids', 'Prednisolone 20 mg or more a day for over 2 weeks, or 40 mg or more for over a week'],
    ['csd', 'Conventional DMARDs or antimetabolites', 'Methotrexate, azathioprine, mycophenolate, ciclosporin, tacrolimus, leflunomide'],
    ['tnf', 'Anti-TNF', 'Infliximab, adalimumab, etanercept, golimumab, certolizumab'],
    ['bio', 'Other biologics', 'Tocilizumab, IL-17 or IL-23 inhibitors, ustekinumab, abatacept, vedolizumab'],
    ['cd20', 'Anti-CD20', 'Rituximab, ocrelizumab, ofatumumab, obinutuzumab'],
    ['jak', 'JAK inhibitor', 'Tofacitinib, baricitinib, upadacitinib, filgotinib'],
    ['cyc', 'Cyclophosphamide or chemotherapy', 'Including cancer chemotherapy'],
    ['alem', 'Alemtuzumab', ''],
    ['comp', 'Complement inhibitor', 'Eculizumab, ravulizumab, other C5 or proximal complement inhibitors'],
    ['s1p', 'S1P modulator or cladribine', 'Fingolimod, siponimod, ozanimod, ponesimod, cladribine'],
    ['nat', 'Natalizumab', ''],
    ['sot', 'Solid organ transplant', 'Before listing or transplant'],
    ['hsct', 'Stem cell transplant', 'Autologous or allogeneic']
  ];
  var P = [
    ['trop', 'Lived in or travelled to the tropics or subtropics', 'Any time, however long ago'],
    ['tbr', 'TB risk factor', 'Born or lived in a high-incidence country, previous TB or TB contact'],
    ['novzv', 'No reliable history of chickenpox or shingles', ''],
    ['nomeas', 'Not known to be measles immune', 'No 2 doses of MMR and no past measles']
  ];
  var st = { t: {}, p: {} };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function any(keys) { return keys.some(function (k) { return st.t[k]; }); }

  function box(group, k, label, sub) {
    var on = st[group][k];
    return '<label class="opt toggle"><input type="checkbox" data-g="' + group + '" data-k="' + k + '"' + (on ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(label) + (sub ? '<small class="is-sub">' + esc(sub) + '</small>' : '') + '</span></label>';
  }
  function form() {
    host.innerHTML = '<div class="ab-sec"><h4>Planned treatment (tick all that apply)</h4><div class="is-grid">' + T.map(function (x) { return box('t', x[0], x[1], x[2]); }).join('') + '</div></div>' +
      '<div class="ab-sec"><h4>Patient</h4><div class="is-grid">' + P.map(function (x) { return box('p', x[0], x[1], x[2]); }).join('') + '</div></div>' +
      '<div id="is-out" class="bp-result" aria-live="polite"></div>';
    calc();
  }

  function calc() {
    var out = host.querySelector('#is-out');
    if (!Object.keys(st.t).some(function (k) { return st.t[k]; })) { out.innerHTML = '<p class="ab-note">Tick the planned treatment to build the screen.</p>'; out.removeAttribute('data-text'); return; }
    var tests = [], pre = [], vac = [], during = [];
    var tx = function (k) { return !!st.t[k]; }, pf = function (k) { return !!st.p[k]; };
    var transplant = tx('sot') || tx('hsct');

    // Each line: [text, [source keys]]. Keys map to SRC (label + link); 'pp' marks common UK practice without a specific source.
    function L(text, keys) { return [text, keys || []]; }
    // Tests
    tests.push(L('Hepatitis B: HBsAg, anti-HBc and anti-HBs' + (tx('cd20') ? ' (mandatory before anti-CD20)' : ''), tx('cd20') ? ['mhra', 'eular4'] : ['eular4']));
    tests.push(L('Hepatitis C antibody, and HIV test', ['eular5', 'eular6']));
    if (any(['tnf', 'bio', 'jak', 'alem', 'cd20']) || transplant || (tx('ster') && pf('tbr')) || pf('tbr')) tests.push(L('TB: IGRA (with chest X-ray and symptom review)' + (any(['tnf', 'bio', 'jak', 'cd20']) ? ': recommended before all biologics and JAK inhibitors' : ''), ['eular1', 'ng33']));
    if (pf('trop')) tests.push(L('Strongyloides serology (plus stool microscopy if from sub-Saharan Africa, with schistosoma serology)', ['bia', 'mhg']));
    if (pf('novzv') || any(['s1p', 'alem', 'jak']) || transplant) tests.push(L('VZV IgG', ['eular7', 'gb34']));
    if (pf('nomeas') || transplant) tests.push(L('Measles IgG', ['gb21']));
    if (tx('cd20')) tests.push(L('Immunoglobulins (IgG, IgA, IgM) at baseline, 4–6 months after infusions and before re-treatment', ['bsrrtx', 'igrt']));
    if (tx('nat')) tests.push(L('JC virus antibody (index) to estimate PML risk', ['smpc']));
    if (tx('alem')) tests.push(L('Cervical (HPV) screening up to date', ['smpc']));
    if (transplant) tests.push(L('CMV IgG, EBV IgG, syphilis serology' + (tx('hsct') ? ', toxoplasma IgG' : '') + (tx('sot') ? ', toxoplasma IgG (heart transplant)' : ''), ['pp']));

    // Before starting
    pre.push(L('HBsAg positive: refer to hepatology and start entecavir or tenofovir before treatment.', ['easl', 'eular4']));
    if (tx('cd20') || tx('hsct') || tx('alem')) pre.push(L('HBsAg negative, anti-HBc positive: high reactivation risk with this treatment. Give antiviral prophylaxis (entecavir or tenofovir) and continue for at least 18 months after the last anti-CD20 dose or a stem cell transplant, and at least 12 months after other treatments.', ['easl', 'mhra']));
    else pre.push(L('HBsAg negative, anti-HBc positive: check HBV DNA first. If detectable, treat as high risk and give prophylaxis, including with anti-TNF or JAK inhibitors. If not, monitor HBV DNA (or HBsAg) every 3 months, because ALT alone is not enough. Discuss with hepatology.', ['easl']));
    pre.push(L('Positive IGRA or other evidence of TB infection: exclude active TB, then treat TB infection (e.g. 3 months rifampicin plus isoniazid) through the TB service, ideally before starting.', ['ng33', 'eular3']));
    if (pf('trop')) pre.push(L('Strongyloides serology positive: treat with ivermectin before starting. If treatment is urgent and results will be late, consider empirical ivermectin.', ['bia']));
    if (tx('comp')) pre.push(L('Complement inhibitor: MenACWY and MenB at least 2 weeks before the first dose. If treatment cannot wait, give antibiotic prophylaxis until 2 weeks after vaccination; many UK services continue phenoxymethylpenicillin throughout treatment. Give a patient alert card.', ['gb7', 'smpc']));

    // Vaccines
    vac.push(L('Give inactivated vaccines at least 2 weeks before starting where possible (responses are poor after anti-CD20, alemtuzumab and transplant).', ['gb7']));
    vac.push(L('Influenza every autumn, and COVID-19 as per the current programme.', ['gb7']));
    vac.push(L('Pneumococcal: PCV20, one dose; two doses at least 4 weeks apart if severely immunocompromised (e.g. transplant, chemotherapy, anti-CD20, alemtuzumab).', ['gb25']));
    vac.push(L('Shingles: Shingrix, 2 doses, for severely immunosuppressed adults aged 18 and over (including those about to start).', ['gb28a']));
    if (tx('comp')) vac.push(L('MenACWY and MenB (see above), plus PCV20.', ['gb7']));
    vac.push(L('Hepatitis B vaccine if non-immune and at risk (including transplant candidates).', ['gb18']));
    if (pf('novzv') || pf('nomeas')) vac.push(L('Non-immune to varicella or measles: give the live vaccine at least 4 weeks before starting if there is time (varicella vaccine at least 1 month before S1P modulators).', ['gb6', 'smpc']));
    vac.push(L('Live vaccines (MMR, varicella, yellow fever, BCG, live influenza): not during treatment, nor for 3 months after high-dose steroids or non-biological immunosuppressants, 6 months after chemotherapy or a solid organ transplant, or 12 months after biologics such as rituximab, unless a specialist advises otherwise.', ['gb6']));

    // During treatment
    if (tx('ster') || tx('cyc') || tx('cd20') || transplant || tx('alem')) during.push(L('PJP prophylaxis: consider co-trimoxazole 480 mg daily or 960 mg three times a week with prednisolone 15–30 mg a day or more for over 2–4 weeks, especially with other immunosuppressants; usual after transplant and with alemtuzumab.', ['eular8', 'bnf']));
    if (tx('jak')) during.push(L('JAK inhibitors carry a higher risk of shingles: Shingrix before starting if eligible.', ['gb28a']));
    if (tx('alem')) during.push(L('Alemtuzumab: aciclovir prophylaxis from the first day of each course for at least a month; Listeria dietary advice; yearly HPV screening.', ['smpc']));
    if (tx('nat')) during.push(L('Natalizumab: recheck JC virus antibody every 6 months; any new neurological symptom needs urgent assessment for PML.', ['smpc']));
    if (transplant) during.push(L('CMV prophylaxis or pre-emptive monitoring by donor and recipient serostatus, and antifungal prophylaxis, per the transplant protocol.', ['pp']));
    if (tx('cd20')) during.push(L('Recurrent or serious infections with low IgG after anti-CD20: refer to immunology to consider immunoglobulin replacement.', ['igrt']));
    during.push(L('Varicella or measles exposure while immunosuppressed: urgent assessment for post-exposure prophylaxis.', ['eular7', 'gb34', 'gb21']));

    function tag(k) { var x = SRC[k]; return x.u ? '<a class="src-tag" href="' + x.u + '" target="_blank" rel="noopener" title="' + esc(x.t) + '">' + esc(x.l) + '</a>' : '<span class="src-tag pp" title="' + esc(x.t) + '">' + esc(x.l) + '</span>'; }
    function ul(a) { return '<ul class="is-list">' + a.map(function (x) { return '<li>' + esc(x[0]) + (x[1].length ? ' <span class="src-tags">' + x[1].map(tag).join('') + '</span>' : '') + '</li>'; }).join('') + '</ul>'; }
    var chosen = T.filter(function (x) { return st.t[x[0]]; }).map(function (x) { return x[1]; });
    var h = '<h4 class="vc-h">Tests</h4>' + ul(tests) + '<h4 class="vc-h">Act on results before starting</h4>' + ul(pre) +
      '<h4 class="vc-h">Vaccines</h4>' + ul(vac) + (during.length ? '<h4 class="vc-h">During treatment</h4>' + ul(during) : '') +
      '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button></div>';
    function tx0(x) { return '- ' + x[0]; }
    var t = ['Infection screen before: ' + chosen.join(', ') + '.', '', 'Tests:'].concat(tests.map(tx0), ['', 'Before starting:'], pre.map(tx0), ['', 'Vaccines:'], vac.map(tx0));
    if (during.length) t = t.concat(['', 'During treatment:'], during.map(tx0));
    t.push('', 'From Micro.Links infection screen before immunosuppression; check local protocols.');
    out.innerHTML = h;
    out.setAttribute('data-text', t.join('\n'));
  }

  function copy(btn) {
    var text = host.querySelector('#is-out').getAttribute('data-text') || '';
    function done(ok) { var o = btn.textContent; btn.textContent = ok ? 'Copied' : 'Select and copy below'; setTimeout(function () { btn.textContent = o; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.className = 'mc-copy-box'; btn.parentNode.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} if (ok) ta.parentNode.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }
  host.addEventListener('change', function (e) {
    var g = e.target.getAttribute('data-g');
    if (!g) return;
    st[g][e.target.getAttribute('data-k')] = e.target.checked;
    calc();
  });
  host.addEventListener('click', function (e) { var c = e.target.closest('[data-copy]'); if (c) copy(c); });
  form();
  window.IMM_SCREEN = { st: st, calc: calc };
})();
