/* Carbapenem-resistant Gram-negative treatment mapper: mechanism + site -> preferred, alternatives, inactive agents, doses.
   Sources: IDSA 2026 guidance on the treatment of antimicrobial-resistant Gram-negative infections (Tamma PD et al, published
   30 July 2026; builds on the 2024 version, Clin Infect Dis 2024, doi 10.1093/cid/ciae403); ESCMID 2022 guidelines for the
   treatment of infections caused by multidrug-resistant Gram-negative bacilli (Paul M et al, Clin Microbiol Infect 2022);
   UK SmPCs (emc) for doses; UKHSA CPE framework. Always with microbiology/ID advice and the isolate's susceptibility results. */
(function () {
  var host = document.getElementById('cpemap');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var hashMode = !!document.getElementById('view-links');
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return '/'; } }).getAttribute('data-base') || '/').replace(/\/$/, '');
  function dl(id, label) { return '<a href="' + (hashMode ? '#drug-' + id : sbase + '/antibiotics/#drug-' + id) + '">' + esc(label) + '</a>'; }

  // Doses for normal renal function (UK SmPC unless stated); all need renal adjustment
  var DOSE = {
    cza: ['Ceftazidime–avibactam', '2 g/0.5 g every 8 hours over 2 hours', 'ceftazidime-avibactam', 'UK licensed (Zavicefta); in England funded through the NHS antimicrobial subscription model'],
    mvb: ['Meropenem–vaborbactam', '2 g/2 g every 8 hours over 3 hours', '', 'UK licensed (Vaborem)'],
    irl: ['Imipenem–relebactam', '500 mg/500 mg/250 mg every 6 hours over 30 minutes', '', 'UK licensed (Recarbrio)'],
    fdc: ['Cefiderocol', '2 g every 8 hours over 3 hours (every 6 hours if creatinine clearance 120 mL/min or more)', 'cefiderocol', 'UK licensed (Fetcroja); in England funded through the NHS antimicrobial subscription model'],
    aza: ['Aztreonam–avibactam', '2 g/0.67 g loading dose over 3 hours, then 1.5 g/0.5 g every 6 hours over 3 hours (creatinine clearance over 50)', 'aztreonam-avibactam', 'UK licensed (Emblaveo)'],
    czaatm: ['Ceftazidime–avibactam plus aztreonam', 'Ceftazidime–avibactam 2.5 g every 8 hours plus aztreonam 2 g every 8 hours, infused together over 3 hours (IDSA)', 'ceftazidime-avibactam', 'Both UK licensed; the combination is off licence'],
    c_t: ['Ceftolozane–tazobactam', '1.5 g every 8 hours (urinary, intra-abdominal); 3 g every 8 hours for pneumonia and most other invasive infections', 'ceftolozane-tazobactam', 'UK licensed (Zerbaxa)'],
    col: ['Colistimethate', '9 million units loading dose, then 4.5 million units every 12 hours', 'colistin', 'UK licensed (Colomycin, Promixin)'],
    tgc: ['Tigecycline', '100 mg then 50 mg every 12 hours; high dose 200 mg then 100 mg every 12 hours (off licence, specialist)', 'tigecycline', 'UK licensed (Tygacil); high dose off licence'],
    sud: ['Sulbactam–durlobactam', '1 g/1 g every 6 hours over 3 hours, with imipenem or meropenem', '', 'Not licensed in the UK: import, specialist only'],
    ams: ['Ampicillin–sulbactam (high dose)', 'Sulbactam 9 g a day or more, e.g. 9 g/4.5 g every 8 hours over 4 hours (import; specialist)', '', 'Not marketed in the UK: import, specialist only'],
    mer: ['Meropenem (extended infusion)', '2 g every 8 hours over 3 hours', 'meropenem', 'UK licensed; extended infusion off licence'],
    sxt: ['Co-trimoxazole (high dose)', '8–12 mg/kg/day trimethoprim component in 2–3 divided doses', 'co-trimoxazole', 'UK licensed'],
    amk: ['Amikacin', '15 mg/kg once daily (single dose for cystitis)', 'amikacin', 'UK licensed'],
    gen: ['Gentamicin', '5–7 mg/kg once daily (single dose for cystitis)', 'gentamicin']
  };
  function D(k) { var d = DOSE[k]; return (d[2] ? dl(d[2], d[0]) : '<b>' + esc(d[0]) + '</b>'); }

  var MECH = [
    ['kpc', 'KPC'], ['oxa', 'OXA-48-like'], ['mbl', 'NDM, VIM or IMP (metallo)'], ['unk', 'Carbapenemase not yet known'], ['noncp', 'Carbapenem resistant, no carbapenemase'],
    ['psa', 'Pseudomonas, difficult to treat'], ['psambl', 'Pseudomonas with a metallo-β-lactamase'], ['crab', 'Carbapenem-resistant Acinetobacter'], ['steno', 'Stenotrophomonas']
  ];
  var SITE = [['blood', 'Bloodstream or severe sepsis'], ['lung', 'Pneumonia'], ['cuti', 'Pyelonephritis or complicated UTI'], ['cyst', 'Cystitis'], ['abdo', 'Intra-abdominal']];
  var st = { m: 'kpc', s: 'blood', travel: false };

  function plan() {
    var m = st.m, s = st.s, o = { pref: [], alt: [], no: [], notes: [], doses: [] };
    function P(k, why) { o.pref.push([k, why || '']); o.doses.push(k); }
    function A(k, why) { o.alt.push([k, why || '']); o.doses.push(k); }
    if (s === 'cyst' && ['kpc', 'oxa', 'mbl', 'unk', 'noncp'].indexOf(m) !== -1) {
      o.notes.push('Cystitis: if susceptible, use an oral or single-dose option first (IDSA): nitrofurantoin, co-trimoxazole, ciprofloxacin or levofloxacin, oral fosfomycin (E. coli), pivmecillinam, or a single IV dose of an aminoglycoside.');
      o.pref.push(['gen', 'Single dose, if susceptible']); o.doses.push('gen');
    }
    if (m === 'kpc') {
      P('mvb', 'ESCMID 2022; slight preference in IDSA 2026'); P('cza', 'ESCMID 2022 and IDSA 2026'); P('irl', 'IDSA 2026');
      A('fdc', 'If the newer β-lactam/β-lactamase inhibitors are inactive or not tolerated');
      o.no.push('Aztreonam alone, ceftolozane–tazobactam, piperacillin–tazobactam, all carbapenems alone: KPC hydrolyses them.');
      o.notes.push('KPC with ceftazidime–avibactam resistance can emerge on treatment (often D179Y mutation, which restores carbapenem activity): repeat susceptibility testing if relapse.');
    }
    if (m === 'oxa') {
      P('cza', 'ESCMID 2022 and IDSA 2026');
      A('fdc');
      o.no.push('Meropenem–vaborbactam and imipenem–relebactam: vaborbactam and relebactam do not inhibit OXA-48.');
      o.no.push('Temocillin: OXA-48 gives high-level temocillin resistance.');
      o.notes.push('OXA-48 producers often carry an ESBL too; some remain susceptible to non-β-lactams (aminoglycosides, fosfomycin, quinolones).');
    }
    if (m === 'mbl') {
      P('aza', 'IDSA 2026: preferred over ceftazidime–avibactam plus aztreonam; now UK licensed');
      P('fdc', 'IDSA 2026. Check the MIC: NDM can raise cefiderocol MICs');
      A('czaatm', 'If aztreonam–avibactam is unavailable (IDSA 2026; ESCMID 2022 prefers it); given at the same time, as avibactam protects aztreonam from co-carried ESBL and AmpC');
      o.no.push('Ceftazidime–avibactam alone, meropenem–vaborbactam, imipenem–relebactam, ceftolozane–tazobactam: avibactam, vaborbactam and relebactam do not inhibit metallo-β-lactamases.');
      o.no.push('Aztreonam alone: stable to metallo enzymes but destroyed by the ESBL or AmpC that nearly all MBL producers also carry.');
    }
    if (m === 'unk') {
      o.notes.push('Ask for a rapid carbapenemase test (immunochromatographic or PCR): most UK laboratories can identify KPC, OXA-48, NDM, VIM and IMP within hours.');
      if (st.travel) {
        P('aza', 'Covers metallo, KPC and most OXA-48 producers until the mechanism is known');
        P('czaatm', 'Alternative way to cover metallo-β-lactamases');
        A('fdc');
      } else {
        P('cza', 'Covers KPC and OXA-48, the commonest UK carbapenemases besides NDM');
        A('fdc', 'If a metallo-β-lactamase is possible');
        o.notes.push('Tick "Healthcare abroad or known metallo producer" if the patient was in hospital in South Asia, the Middle East or Eastern Europe, or has carried NDM, VIM or IMP before: then cover metallo enzymes empirically.');
      }
    }
    if (m === 'noncp') {
      o.notes.push('Ertapenem resistant but meropenem susceptible, no carbapenemase: usually ESBL or AmpC with porin loss.');
      P('mer', 'If meropenem susceptible (IDSA)');
      A('cza', 'If resistant to both ertapenem and meropenem');
      A('mvb'); A('irl');
    }
    if (m === 'psa') {
      P('c_t'); P('cza'); P('irl');
      A('fdc');
      o.notes.push('Difficult-to-treat resistance means resistant to piperacillin–tazobactam, ceftazidime, cefepime, aztreonam, meropenem, imipenem, ciprofloxacin and levofloxacin. Resistance can emerge during treatment with any of the preferred agents (IDSA 2026): repeat testing if not improving.');
      o.no.push('Aztreonam–avibactam adds little: Pseudomonas aztreonam resistance is often efflux and porin related, not enzymatic.');
    }
    if (m === 'psambl') {
      P('fdc', 'Usually the only active β-lactam');
      A('col', 'In combination, specialist advice');
      o.no.push('Ceftolozane–tazobactam, ceftazidime–avibactam, imipenem–relebactam and meropenem–vaborbactam: metallo enzymes destroy them.');
      o.notes.push('Aztreonam or aztreonam–avibactam only if the isolate tests susceptible.');
    }
    if (m === 'crab') {
      o.notes.push('UK practice: sulbactam–durlobactam (IDSA 2026 priority) is not licensed in the UK, so most UK regimens follow ESCMID 2022: a polymyxin or high-dose tigecycline, in combination, guided by susceptibility.');
      A('sud', 'IDSA 2026 priority, with imipenem or meropenem; import only in the UK');
      P('col', 'In combination (ESCMID 2022 if sulbactam not an option)'); P('tgc', 'High dose, in combination; low blood levels (ESCMID 2022)');
      A('ams', 'If sulbactam susceptible, with at least one other active agent (ESCMID 2022); import only in the UK');
      A('fdc', 'Usually in combination; ESCMID 2022 advised against routine use, IDSA lists it as an alternative');
      o.notes.push('Treat infection, not colonisation: CRAB in sputum or wounds is often a coloniser.');
      o.notes.push('UK availability of sulbactam–durlobactam and ampicillin–sulbactam is limited (import): involve microbiology and pharmacy early.');
    }
    if (m === 'steno') {
      P('fdc', 'IDSA 2026: preferred monotherapy for invasive infection (based mainly on laboratory and animal data)');
      A('aza', 'Preferably with a second agent');
      A('sxt', 'With a second agent; still first line in most UK units (practice point); ESCMID 2022 made no firm recommendation');
      o.notes.push('Stenotrophomonas is intrinsically resistant to carbapenems (L1 metallo-β-lactamase). Often a coloniser: treat only clear infection.');
      o.notes.push('Other second agents: levofloxacin, or minocycline (oral only in the UK; IV is import).');
    }
    // Site modifiers
    if (s === 'lung') o.notes.push('Pneumonia: use the higher doses (e.g. ceftolozane–tazobactam 3 g); avoid tigecycline or colistin alone (poor lung or blood levels). Nebulised antibiotics are not routine.');
    if (s === 'abdo') {
      var noAna = o.pref.concat(o.alt).some(function (p) { return ['cza', 'aza', 'czaatm', 'fdc', 'c_t', 'col'].indexOf(p[0]) !== -1; });
      if (noAna) o.notes.push('Intra-abdominal: add metronidazole to ceftazidime–avibactam, aztreonam–avibactam, cefiderocol, ceftolozane–tazobactam or colistin (no reliable anaerobic cover). Meropenem–vaborbactam and imipenem–relebactam cover anaerobes. Source control matters most.');
    }
    if (s === 'blood') o.notes.push('Bacteraemia: find and control the source, remove lines, repeat blood cultures; usually 7–14 days from the first negative culture depending on source.');
    if (s === 'cuti' || s === 'cyst') o.notes.push('Urinary: aminoglycosides and fosfomycin concentrate in urine and are useful when susceptible.');
    if (['mbl', 'psambl', 'crab', 'unk'].indexOf(m) !== -1) o.notes.push('Unusual or pan-resistant isolates: the laboratory can refer to the UKHSA Antimicrobial Resistance and Healthcare Associated Infections (AMRHAI) reference unit for confirmation and extended testing (for example aztreonam–avibactam or cefiderocol).');
    o.notes.push('Infection control: contact precautions and a side room; CPE screening of contacts per the UKHSA framework. Laboratories in England must notify acquired carbapenemase-producing Gram-negative bacteria to UKHSA.');
    return o;
  }

  function chips(key, arr) {
    return '<div class="opts wide">' + arr.map(function (x) { var on = st[key] === x[0]; return '<button type="button" class="opt' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-' + key + '="' + x[0] + '"><span class="opt-text">' + esc(x[1]) + '</span></button>'; }).join('') + '</div>';
  }
  function draw() {
    host.innerHTML = '<div class="ab-sec" style="margin-top:0"><h4>Organism or mechanism</h4>' + chips('m', MECH) + '</div>' +
      '<div class="ab-sec"><h4>Site</h4>' + chips('s', SITE) + '</div>' +
      (st.m === 'unk' ? '<div class="ab-sec"><label class="opt toggle"><input type="checkbox" id="cp-travel"' + (st.travel ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">Healthcare abroad or known metallo producer</span></label></div>' : '') +
      '<div id="cp-out" aria-live="polite"></div>';
    calc();
  }
  function li(arr) { return arr.map(function (p) { return '<li>' + D(p[0]) + (p[1] ? ' <span class="cp-why">' + esc(p[1]) + '</span>' : '') + '</li>'; }).join(''); }
  function calc() {
    var o = plan(), seen = {}, doses = o.doses.filter(function (k) { if (seen[k]) return false; seen[k] = 1; return true; });
    var h = '<div class="cp-grid"><div class="cp-col cp-pref"><h4 class="vc-h">Preferred</h4><ul>' + li(o.pref) + '</ul></div>' +
      (o.alt.length ? '<div class="cp-col"><h4 class="vc-h">Alternatives</h4><ul>' + li(o.alt) + '</ul></div>' : '') + '</div>';
    if (o.no.length) h += '<h4 class="vc-h">Not active or not advised</h4><ul class="is-list cp-no">' + o.no.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (o.notes.length) h += '<h4 class="vc-h">Points to note</h4><ul class="is-list">' + o.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    h += '<h4 class="vc-h">Doses and UK availability (adult, normal renal function)</h4><table class="ab-tbl cp-doses">' + doses.map(function (k) { return '<tr><th>' + esc(DOSE[k][0]) + '</th><td>' + esc(DOSE[k][1]) + '<span class="cp-uk">' + esc(DOSE[k][3]) + '</span></td></tr>'; }).join('') + '</table>' +
      '<p class="ab-note">All need renal dose adjustment. Choose using the isolate’s susceptibility results, with microbiology or ID advice.</p>';
    host.querySelector('#cp-out').innerHTML = h;
  }
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-m],button[data-s]');
    if (!b) return;
    if (b.hasAttribute('data-m')) st.m = b.getAttribute('data-m'); else st.s = b.getAttribute('data-s');
    var y = window.scrollY; draw(); window.scrollTo(0, y);
  });
  host.addEventListener('change', function (e) { if (e.target.id === 'cp-travel') { st.travel = e.target.checked; calc(); } });
  draw();
})();
