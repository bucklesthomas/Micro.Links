/* Viral serology interpreter: hepatitis A, B, C and E, EBV, CMV, VZV and measles.
   Pick each result (positive, negative or not done) and get the usual interpretation, next steps and a plain note.
   Sources: UKHSA Green Book (hepatitis B chapter 18: anti-HBs 10 mIU/mL or more protective; varicella chapter 34;
   measles chapter 21), UKHSA hepatitis A and E guidance, NICE PH43 and EASL (hepatitis C), EASL hepatitis B guideline,
   UKHSA post-exposure guidance (varicella, measles), standard virology interpretation. No patient data is stored. */
(function () {
  // mount(host, only): only = a virus id to show that virus alone (used on the disease pages)
  function mount(host, only) {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var PN = [['P', 'Positive'], ['N', 'Negative']];
  // marker: [key, label, note short name, options]
  var V = [
    { id: 'hbv', n: 'Hepatitis B', m: [['sag', 'HBsAg', 'HBsAg', PN], ['cab', 'Anti-HBc (total)', 'anti-HBc', PN], ['cigm', 'Anti-HBc IgM', 'anti-HBc IgM', PN], ['sab', 'Anti-HBs (10 mIU/mL or more)', 'anti-HBs', PN], ['eag', 'HBeAg', 'HBeAg', PN], ['dna', 'HBV DNA detected', 'HBV DNA', PN]] },
    { id: 'hcv', n: 'Hepatitis C', m: [['ab', 'HCV antibody', 'HCV Ab', PN], ['rna', 'HCV RNA (or core antigen)', 'HCV RNA', PN]] },
    { id: 'hav', n: 'Hepatitis A', m: [['igm', 'HAV IgM', 'HAV IgM', PN], ['igg', 'HAV IgG (or total)', 'HAV IgG', PN]] },
    { id: 'hev', n: 'Hepatitis E', m: [['igm', 'HEV IgM', 'HEV IgM', PN], ['igg', 'HEV IgG', 'HEV IgG', PN], ['rna', 'HEV RNA (blood or stool)', 'HEV RNA', PN]] },
    { id: 'ebv', n: 'EBV', m: [['vcam', 'VCA IgM', 'VCA IgM', PN], ['vcag', 'VCA IgG', 'VCA IgG', PN], ['ebna', 'EBNA IgG', 'EBNA', PN]], foot: 'VCA is viral capsid antigen and EBNA is Epstein–Barr nuclear antigen (usually anti-EBNA-1). VCA IgM rises early in acute infection and fades over weeks to months. VCA IgG appears at the same time and stays for life. EBNA IgG only appears weeks to months after onset and then stays for life, so a positive EBNA IgG argues against recent primary infection; it can be lost when immunosuppressed.' },
    { id: 'cmv', n: 'CMV', m: [['igm', 'CMV IgM', 'CMV IgM', PN], ['igg', 'CMV IgG', 'CMV IgG', PN], ['av', 'IgG avidity', 'avidity', [['L', 'Low'], ['H', 'High']]]] },
    { id: 'vzv', n: 'VZV', m: [['igg', 'VZV IgG', 'VZV IgG', [['P', 'Positive'], ['E', 'Equivocal or low'], ['N', 'Negative']]]] },
    { id: 'mea', n: 'Measles', m: [['igm', 'Measles IgM', 'measles IgM', PN], ['igg', 'Measles IgG', 'measles IgG', PN]] }
  ];
  // Disease page for each virus
  var DZ = { hbv: ['hepb', 'Hepatitis B'], hcv: ['hepc', 'Hepatitis C'], hav: ['hepa', 'Hepatitis A'], hev: ['hepe', 'Hepatitis E'], ebv: ['ebv', 'Glandular fever (EBV)'], cmv: ['cmv', 'CMV'], vzv: ['chickenpox', 'Chickenpox and shingles'], mea: ['measles', 'Measles'] };
  function dzHref(id) {
    if (document.getElementById('view-links')) return '#dz-' + id;
    var b = ((document.querySelector('script[data-base]') || { getAttribute: function () { return ''; } }).getAttribute('data-base') || '').replace(/\/$/, '');
    return b + '/diseases/#dz-' + id;
  }
  var st = { v: only || 'hbv', r: {}, ctx: { preg: false, imm: false } };
  function R(k) { return st.r[st.v + ':' + k] || ''; }

  function interp() {
    var v = st.v, out = { t: '', tone: 'amber', next: [], extra: [] };
    function T(t, tone) { out.t = t; out.tone = tone || 'amber'; }
    function N() { for (var i = 0; i < arguments.length; i++) out.next.push(arguments[i]); }
    var a, b, c;
    if (v === 'hbv') {
      var sag = R('sag'), cab = R('cab'), cigm = R('cigm'), sab = R('sab'), eag = R('eag'), dna = R('dna');
      if (!sag && !cab && !sab) { T('Choose results to interpret', 'none'); N('Screening set: HBsAg and anti-HBc (plus anti-HBs if immunity matters)'); return out; }
      if (sag === 'P') {
        if (cigm === 'P') { T('Acute hepatitis B (or a flare of chronic infection)', 'red'); N('LFTs and INR', 'HBV DNA, HBeAg, anti-HDV', 'Test for HIV and hepatitis C', 'Notify UKHSA; vaccinate sexual and household contacts', 'Repeat HBsAg at 6 months: still positive means chronic infection'); }
        else if (cab === 'N') { T('HBsAg without anti-HBc: very early acute infection, recent vaccination (within about 2–4 weeks) or a false positive', 'amber'); N('Ask the laboratory to confirm HBsAg (neutralisation)', 'Repeat HBsAg and anti-HBc in 1–2 weeks'); }
        else { T(cab === 'P' ? 'Hepatitis B infection: chronic if HBsAg has been positive for over 6 months' : 'Current hepatitis B infection (HBsAg positive)', 'red'); if (!cab && !cigm) N('Anti-HBc IgM if acute infection is possible'); N('HBeAg and anti-HBe, HBV DNA, anti-HDV', 'LFTs, FBC, INR, liver ultrasound and fibrosis assessment', 'Test for HIV, hepatitis C and hepatitis A immunity', 'Refer to hepatology', 'Vaccinate household and sexual contacts', 'Before immunosuppression: antiviral prophylaxis (specialist)'); }
        if (eag === 'P') out.extra.push('HBeAg positive: high viral replication and infectivity.');
        if (eag === 'N' && dna === 'P') out.extra.push('HBeAg negative with detectable DNA: HBeAg-negative chronic infection or hepatitis; DNA level and ALT decide treatment.');
      } else if (sag === 'N') {
        if (cab === 'P' && sab === 'P') { T('Past hepatitis B infection, resolved (natural immunity)', 'green'); N('No treatment or vaccine needed', 'Reactivation risk with rituximab, chemotherapy and other strong immunosuppression: monitor HBV DNA or give prophylaxis (specialist)'); }
        else if (cab === 'P' && sab === 'N') { T('Isolated anti-HBc: past infection with waning anti-HBs, occult infection, the window period of acute infection, or a false positive', 'amber'); N('Anti-HBc IgM and HBV DNA', 'Repeat serology', 'Reactivation risk with immunosuppression: specialist advice'); }
        else if (cab === 'P') { T('Past or occult hepatitis B infection', 'amber'); N('Send anti-HBs', 'HBV DNA if immunosuppression is planned'); }
        else if (cab === 'N' && sab === 'P') { T('Immune from vaccination', 'green'); N('No further action; boosters only for specific groups (Green Book)'); }
        else if (cab === 'N' && sab === 'N') { T('Not infected and not immune', 'amber'); N('Offer hepatitis B vaccination if at risk', 'After a significant exposure: see the needlestick guide (vaccine with or without HBIG)'); }
        else if (cab === 'N') { T('No evidence of hepatitis B infection', 'green'); N('Check anti-HBs if immunity matters (healthcare workers, dialysis, exposure)'); }
        else { T('HBsAg negative', 'amber'); N('Send anti-HBc to exclude past infection, especially before immunosuppression'); }
        if (dna === 'P') { out.extra.push('HBV DNA detected with negative HBsAg: occult hepatitis B infection. Refer to hepatology.'); out.tone = 'red'; }
      } else { T('Send HBsAg', 'amber'); N('HBsAg is the key test for current infection'); }
      if (cigm === 'P' && sag !== 'P') out.extra.push('Anti-HBc IgM with negative HBsAg: recovering acute infection (window period). Repeat HBsAg, anti-HBs and HBV DNA.');
    }
    if (v === 'hcv') {
      a = R('ab'); b = R('rna');
      if (!a && !b) { T('Choose results to interpret', 'none'); return out; }
      if (b === 'P') { T(a === 'N' ? 'Current hepatitis C infection with no antibody yet: very early acute infection or immunosuppression' : 'Current hepatitis C infection', 'red'); N('Refer to the hepatitis C Operational Delivery Network for treatment', 'HCV genotype, LFTs and fibrosis assessment', 'HBsAg and anti-HBc (reactivation risk on treatment), HIV test', 'Hepatitis A and B vaccination if not immune'); }
      else if (a === 'P' && b === 'N') { T('Past hepatitis C infection, cleared or treated', 'green'); N('Antibody stays positive for life: use HCV RNA for future testing', 'Recent exposure (within 6 months): repeat HCV RNA in 3 months, as RNA can fluctuate early', 'Reinfection is possible if risk continues'); }
      else if (a === 'P') { T('HCV antibody positive: current or past infection', 'amber'); N('Send HCV RNA or core antigen (ideally on the same sample)'); }
      else if (a === 'N') { T('No evidence of hepatitis C infection', 'green'); N('Antibody can take up to 3 months to appear, and may be absent in immunosuppression: test HCV RNA if exposure was recent'); }
    }
    if (v === 'hav') {
      a = R('igm'); b = R('igg');
      if (!a && !b) { T('Choose results to interpret', 'none'); return out; }
      if (a === 'P') { T('Acute hepatitis A', 'red'); N('LFTs and INR (acute liver failure is rare, commoner with age and liver disease)', 'Notify UKHSA', 'Contacts: vaccine (or immunoglobulin) within 14 days', 'Exclude from work or school for 7 days after jaundice or symptom onset'); }
      else if (b === 'P') { T('Immune to hepatitis A (past infection or vaccination)', 'green'); N('No vaccine needed'); }
      else if (a === 'N' && b === 'N') { T('Not immune to hepatitis A', 'amber'); N('Vaccinate if at risk (travel, chronic liver disease, MSM, outbreak)'); }
      else { T('Incomplete results', 'amber'); N('Send HAV IgM for acute infection and IgG for immunity'); }
    }
    if (v === 'hev') {
      a = R('igm'); b = R('igg'); c = R('rna');
      if (!a && !b && !c) { T('Choose results to interpret', 'none'); return out; }
      if (c === 'P') { T('Current hepatitis E infection', 'red'); N('Usually self-limiting: repeat LFTs', 'Immunosuppressed: repeat HEV RNA at 3 months; persisting RNA means chronic infection (reduce immunosuppression, then ribavirin, specialist)', 'Ask about undercooked pork, game and shellfish; notify UKHSA'); }
      else if (a === 'P') { T('Recent hepatitis E infection likely', 'amber'); N('Confirm with HEV RNA in blood or stool (IgM can be falsely positive)', 'Repeat LFTs'); }
      else if (b === 'P') { T('Past hepatitis E infection', 'green'); N('Immunosuppressed with abnormal LFTs: check HEV RNA, as antibodies can be unreliable'); }
      else { T('No evidence of hepatitis E infection', 'green'); if (st.ctx.imm) N('Immunosuppressed: antibodies may not form; send HEV RNA if hepatitis is unexplained'); }
    }
    if (v === 'ebv') {
      a = R('vcam'); b = R('vcag'); c = R('ebna');
      if (!a && !b && !c) { T('Choose results to interpret', 'none'); return out; }
      if (a === 'P' && c !== 'P') { T(b === 'N' ? 'Very early primary EBV infection, or a false-positive IgM' : 'Primary EBV infection (glandular fever)', b === 'N' ? 'amber' : 'red'); N(b === 'N' ? 'Repeat in 1–2 weeks: VCA IgG should appear' : 'Supportive care; avoid contact sports for at least 3–4 weeks', 'Avoid amoxicillin (rash)'); }
      else if (a === 'P' && c === 'P') { T('Past EBV infection most likely (persisting IgM, reactivation or cross-reaction, e.g. CMV)', 'amber'); N('Check CMV serology if the illness fits glandular fever', 'Immunosuppressed: blood EBV PCR'); }
      else if (b === 'P' && c === 'P') { T('Past EBV infection', 'green'); N('No action'); }
      else if (b === 'P' && c !== 'P') { T('Indeterminate: recent past infection, or past infection with loss of EBNA (common when immunosuppressed)', 'amber'); N('Repeat in 2–4 weeks if it matters clinically'); }
      else if (b === 'N' && a !== 'P') { T('No evidence of EBV infection (seronegative)', 'green'); N('Transplant: EBV-negative recipients of positive donors are at higher risk of PTLD; monitor EBV PCR'); }
    }
    if (v === 'cmv') {
      a = R('igm'); b = R('igg'); c = R('av');
      if (!a && !b) { T('Choose results to interpret', 'none'); return out; }
      if (b === 'P' && a === 'P') {
        if (c === 'L') { T('Recent primary CMV infection (within about 3 months)', 'red'); N(st.ctx.preg ? 'Pregnant: urgent referral to fetal medicine and virology' : 'Usually self-limiting', 'Blood CMV PCR if unwell'); }
        else if (c === 'H') { T('Past CMV infection (over about 3 months ago), with persisting IgM or reactivation', 'amber'); N(st.ctx.preg ? 'Pregnant: discuss with virology (non-primary infection still carries some fetal risk)' : 'No action if well'); }
        else { T('IgM and IgG positive: recent or past infection', 'amber'); N('Request IgG avidity (or test a stored earlier sample, e.g. antenatal booking blood)'); }
      } else if (b === 'P') { T('Past CMV infection (CMV IgG positive)', 'green'); N('Transplant: record serostatus for donor and recipient matching and prophylaxis planning'); }
      else if (a === 'P') { T('IgM alone: very early primary infection or a false positive', 'amber'); N('Repeat IgG and IgM in 2 weeks: IgG seroconversion confirms primary infection'); }
      else { T('CMV seronegative: not previously infected', 'green'); N('At-risk patients (transplant, pregnancy, neonates): CMV-safe (leucodepleted) blood products', 'Pregnancy: hygiene advice to reduce exposure to young children’s saliva and urine'); }
      if (st.ctx.imm) out.extra.push('Immunosuppressed: serology is unreliable for active disease; use blood CMV PCR (viral load).');
    }
    if (v === 'vzv') {
      a = R('igg');
      if (!a) { T('Choose results to interpret', 'none'); return out; }
      if (a === 'P') { T('Immune to varicella', 'green'); N('No post-exposure prophylaxis needed'); }
      else { T(a === 'E' ? 'Equivocal or low VZV IgG: treat as not immune for post-exposure decisions' : 'Not immune to varicella', 'amber'); N(st.ctx.preg || st.ctx.imm ? 'Significant exposure: antiviral prophylaxis from day 7 to 14 (oral aciclovir or valaciclovir); see the contact prophylaxis guide' : 'Offer varicella vaccine if eligible and not pregnant or immunosuppressed', 'Healthcare workers: vaccinate before patient contact'); }
    }
    if (v === 'mea') {
      a = R('igm'); b = R('igg');
      if (!a && !b) { T('Choose results to interpret', 'none'); return out; }
      if (a === 'P') { T('Acute or recent measles (or MMR vaccine within about 6 weeks)', 'red'); N('Confirm with measles PCR on oral fluid or a throat swab', 'Notify UKHSA and isolate (airborne precautions)', 'Identify susceptible contacts'); }
      else if (b === 'P') { T('Immune to measles', 'green'); N('No post-exposure prophylaxis needed'); }
      else if (b === 'N') { T('Not immune to measles', 'amber'); N('After exposure: MMR within 72 hours, or immunoglobulin within 6 days if pregnant, immunosuppressed or an infant (UKHSA)', 'Otherwise offer MMR (not in pregnancy)'); }
      else { T('Incomplete results', 'amber'); N('Send measles IgG for immunity and IgM (with PCR) for acute infection'); }
    }
    return out;
  }

  function chips(m) {
    var k = st.v + ':' + m[0], cur = st.r[k] || '';
    return '<div class="sero-row"><span class="sero-lab">' + esc(m[1]) + '</span><div class="sero-opts">' + m[3].concat([['', 'Not done']]).map(function (o) {
      var on = cur === o[0];
      return '<button type="button" class="sp-chip' + (on ? ' on' : '') + (o[0] === 'P' ? ' sp-pos' : o[0] === 'N' ? ' sp-neg' : '') + '" aria-pressed="' + on + '" data-mk="' + m[0] + '" data-val="' + o[0] + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div></div>';
  }
  // Only offer the patient context that changes the interpretation for that virus.
  var CTX = { hev: ['imm'], cmv: ['preg', 'imm'], vzv: ['preg', 'imm'] };
  function tog(id, label, on) { return '<label class="opt toggle"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(label) + '</span></label>'; }
  function draw() {
    var vir = V.filter(function (x) { return x.id === st.v; })[0];
    host.innerHTML = (only ? '' : '<div class="ab-sec" style="margin-top:0"><h4>Virus</h4><div class="opts wide">' + V.map(function (x) { return '<button type="button" class="opt' + (st.v === x.id ? ' on' : '') + '" aria-pressed="' + (st.v === x.id) + '" data-vir="' + x.id + '"><span class="opt-text">' + esc(x.n) + '</span></button>'; }).join('') + '</div></div>') +
      '<div class="ab-sec"' + (only ? ' style="margin-top:0"' : '') + '><h4>Results</h4>' + vir.m.map(chips).join('') + (vir.foot ? '<p class="ab-note sero-foot">' + esc(vir.foot) + '</p>' : '') + '</div>' +
      (CTX[st.v] ? '<div class="ab-sec"><div class="iep-list sero-ctx">' + (CTX[st.v].indexOf('preg') !== -1 ? tog('se-preg', 'Pregnant', st.ctx.preg) : '') + (CTX[st.v].indexOf('imm') !== -1 ? tog('se-imm', 'Immunosuppressed', st.ctx.imm) : '') + '</div></div>' : '') +
      '<div id="se-out" class="bp-result" aria-live="polite"></div>' +
      (only || !DZ[st.v] ? '' : '<p class="dzm-link"><a href="' + esc(dzHref(DZ[st.v][0])) + '">' + esc(DZ[st.v][1]) + ': everything on one page</a></p>');
    calc();
  }
  function calc() {
    var vir = V.filter(function (x) { return x.id === st.v; })[0], o = interp(), h = '';
    if (o.tone === 'none') { host.querySelector('#se-out').innerHTML = '<p class="ab-note">' + esc(o.t) + (o.next.length ? '. ' + esc(o.next[0]) + '.' : '.') + '</p>'; host.querySelector('#se-out').removeAttribute('data-text'); return; }
    h += '<div class="ie-result" data-tone="' + o.tone + '"><p class="ie-eyebrow">' + esc(vir.n) + '</p><h3>' + esc(o.t) + '</h3>' + o.extra.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</div>';
    if (o.next.length) h += '<h4 class="vc-h">Next steps</h4><ul class="is-list">' + o.next.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    h += '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button></div>';
    // Plain note: minimal punctuation
    var res = vir.m.filter(function (m) { return R(m[0]); }).map(function (m) { var v = R(m[0]); return m[2] + ' ' + ({ P: 'pos', N: 'neg', E: 'equivocal', L: 'low', H: 'high' }[v]); });
    function plain(s) { return s.replace(/\s*\([^)]*\)/g, '').replace(/[:;,.](?=\s|$)/g, '').replace(/\s+/g, ' ').trim(); }
    var T = [vir.n + ' serology', res.join(' '), plain(o.t)].concat(o.extra.map(plain)).concat(o.next.length ? ['', 'Plan'].concat(o.next.map(plain)) : []);
    var out = host.querySelector('#se-out'); out.innerHTML = h; out.setAttribute('data-text', T.join('\n'));
  }
  function copy(btn) {
    var text = host.querySelector('#se-out').getAttribute('data-text') || '';
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy for Epic'; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }
  host.addEventListener('click', function (e) {
    var v = e.target.closest('[data-vir]'), m = e.target.closest('[data-mk]');
    if (v) { st.v = v.getAttribute('data-vir'); var y = window.scrollY; draw(); window.scrollTo(0, y); return; }
    if (m) {
      st.r[st.v + ':' + m.getAttribute('data-mk')] = m.getAttribute('data-val');
      Array.prototype.forEach.call(host.querySelectorAll('[data-mk="' + m.getAttribute('data-mk') + '"]'), function (b) { var on = b === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      calc(); return;
    }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
  });
  host.addEventListener('change', function (e) {
    if (e.target.id === 'se-preg') { st.ctx.preg = e.target.checked; calc(); }
    if (e.target.id === 'se-imm') { st.ctx.imm = e.target.checked; calc(); }
  });
  draw();
  }
  window.SERO_MOUNT = mount;
  var h = document.getElementById('sero');
  if (h) mount(h);
})();
