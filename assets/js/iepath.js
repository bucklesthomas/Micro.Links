/* Endocarditis workup and management pathway: from suspicion to follow-up.
   Main source: 2023 ESC Guidelines for the management of endocarditis (Delgado V et al. Eur Heart J 2023;44:3948),
   Recommendation Tables 3-5 (diagnosis, imaging), 11 (outpatient/oral), 12-13 (surgery), 14-16 (complications, CIED,
   pre-operative), 17 (right-sided IE) and Sections 4, 8, 9 and 10. Items marked "Practice point" are common UK practice
   and do not carry an ESC class. No patient data is stored: ticks live only in this page until it is closed. */
(function () {
  var host = document.getElementById('iep');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var PP = 'Practice point';

  // [key, label, detail, class]
  var PH = [
    { id: 'p1', t: 'First hours: suspect and stabilise', lede: 'Suspect IE with fever plus a predisposing heart lesion, a prosthetic valve or device, injecting drug use, embolic events or a new murmur, and with any S. aureus, enterococcal or viridans streptococcal bacteraemia.', items: [
      ['bc', 'Three sets of blood cultures before antibiotics', 'At 30-minute intervals, 10 mL in each bottle, from a peripheral vein (not a line). In a stable patient, wait for them before starting antibiotics.', 'ESC 2023'],
      ['abx', 'Start empirical antibiotics if acutely unwell, after cultures', 'Use the antibiotic chooser below. In subacute, stable presentations, cultures first matters more than speed.', 'ESC 2023'],
      ['ecg', 'Baseline 12-lead ECG', 'Record PR interval, AV block and bundle branch block. A new AV conduction abnormality suggests paravalvular (root) extension.', 'ESC 2023 §9.5'],
      ['tte', 'Transthoracic echo (TTE) first line', 'Then TOE in suspected IE even when TTE is positive, except isolated right-sided native valve IE with a good-quality, unequivocal TTE.', 'I-C'],
      ['exam', 'Full examination', 'Murmur, heart failure, peripheral stigmata, full neurological examination, teeth and gums, spine, joints, and every line, port or device.', PP],
      ['bloods', 'Baseline bloods and urine', 'FBC, U&E, LFT, CRP, coagulation, urine dip for haematuria; HIV, hepatitis B and C if injecting drug use or other risk.', PP],
      ['duke', 'Score the 2023 Duke-ISCVID criteria', 'Definite, possible or rejected. Re-score as imaging and cultures come back.', 'ESC 2023'],
      ['team', 'Contact the Endocarditis Team early', 'Complicated IE is managed early at a Heart Valve Centre with on-site surgery. Uncomplicated IE can stay local, with early and regular contact with the team.', 'I-B'],
    ] },
    { id: 'p2', t: 'Confirm the diagnosis: echo, CT and PET', lede: 'Use the helper to see which test comes next.', helper: 'img', items: [
      ['toe', 'TOE', 'If TTE is negative or non-diagnostic with ongoing suspicion (I-B), with a prosthetic valve or device (I-B), and before any switch to oral antibiotics (I-B).', 'I-B'],
      ['reecho', 'Repeat TTE/TOE in 5–7 days if the first was negative or inconclusive', 'When clinical suspicion remains high.', 'I-C'],
      ['cta', 'Cardiac CT angiography', 'In possible native valve IE to detect valve lesions (I-B), and for paravalvular or periprosthetic complications when echo is inconclusive (I-B).', 'I-B'],
      ['pet', 'FDG-PET/CT (with cardiac CTA)', 'In possible prosthetic valve IE (I-B). Should be considered in possible device (CIED) infection (IIa-B).', 'I-B'],
      ['spect', 'WBC SPECT/CT', 'In possible prosthetic valve IE when FDG-PET/CT is not available.', 'IIa-C'],
      ['cneg', 'Culture-negative: send serology and talk to microbiology', 'Coxiella, Bartonella and Brucella serology; send any valve or embolus for culture, 16S PCR and histology. Review recent antibiotics.', 'ESC 2023 §5.3'],
    ] },
    { id: 'p3', t: 'Extracardiac workup', lede: 'Look for emboli, metastatic infection and the source.', items: [
      ['brain', 'Brain imaging if there are neurological signs or symptoms', 'CT or MRI. Whole-body imaging (CT, PET/CT and/or MRI) can find other emboli. May be considered as screening in patients with no symptoms (IIb-B).', 'I-B'],
      ['mycotic', 'CT or MR angiography if an infective (mycotic) aneurysm is suspected', 'Headache, focal signs or bleeding. Large, growing or ruptured aneurysms: neurosurgery or endovascular treatment (I-C).', 'I-B'],
      ['spine', 'MRI or PET/CT if back pain or suspected spondylodiscitis', 'Vertebral osteomyelitis and spondylodiscitis are common, especially with S. aureus and streptococci.', 'I-C'],
      ['spleen', 'Splenic infarct or abscess on CT', 'Persistent fever or left upper quadrant pain. A large abscess may need splenectomy, or percutaneous drainage if surgical risk is high.', 'ESC 2023 §9.3'],
      ['dent', 'Dental review and orthopantomogram', 'Treat dental sepsis before valve surgery where possible.', PP],
      ['src', 'Find and treat the source', 'S. gallolyticus (bovis): colonoscopy for colorectal neoplasia. Enterococcus: urinary and gastrointestinal tract. S. aureus: lines, skin, injecting sites.', PP],
      ['lines', 'Remove infected lines and drain abscesses', 'Within the first two weeks of in-hospital treatment.', 'ESC 2023'],
    ] },
    { id: 'p4', t: 'Monitoring during treatment', lede: 'Count the duration of therapy from the first day of effective antibiotics with negative blood cultures, not from admission.', items: [
      ['rebc', 'Repeat blood cultures every 24–48 hours until negative', 'The first negative set marks day 1. Cultures still positive after a week of effective treatment is a surgical indication (see below).', PP],
      ['ecgm', 'Repeat ECG regularly and with any new symptom', 'Daily for aortic valve or root involvement until stable, and whenever palpitations, syncope or a new rhythm appears. A new or lengthening PR interval or AV block means TOE and an urgent call to the surgeons. Use telemetry if AV conduction is already abnormal.', PP],
      ['clin', 'Daily review', 'Temperature, haemodynamics, signs of heart failure, change in murmur, new neurology, new emboli, line sites.', PP],
      ['lvl', 'Drug levels and renal function', 'Close monitoring of gentamicin and vancomycin levels and creatinine. Acute kidney injury is common: check drug toxicity, contrast and immune complex disease.', 'ESC 2023'],
      ['labs', 'Bloods at least twice a week', 'FBC, U&E, LFT and CRP. A falling CRP supports response; a rise prompts a search for a complication.', PP],
      ['echocx', 'Repeat echo as soon as a new complication is suspected', 'New murmur, heart failure, emboli, AV block or persistent fever. Consider repeat imaging during treatment to find silent complications (IIa-B).', 'I-B'],
      ['fever', 'Persistent fever beyond 7 days: look again', 'Perivalvular abscess, embolic focus, infected line, inadequate regimen, drug fever, C. difficile or VTE.', PP],
      ['mdt', 'Discuss weekly with the Endocarditis Team', 'Cardiology, imaging, cardiac surgery, ID, microbiology and the OPAT team.', 'ESC 2023 §4'],
    ] },
    { id: 'p5', t: 'When to call the cardiac surgeons', lede: 'Tick any that apply. The highest urgency wins.', helper: 'surg' },
    { id: 'p6', t: 'Special situations', lede: '', special: true },
    { id: 'p7', t: 'Oral or OPAT step-down', lede: 'For stable left-sided IE with streptococci, E. faecalis, S. aureus or CoNS (POET). Tick each criterion.', helper: 'oral' },
    { id: 'p8', t: 'End of treatment and follow-up', lede: '', items: [
      ['eot', 'TTE (or TOE) at the end of treatment', 'A new baseline for valve function and vegetation size.', 'I-C'],
      ['bcpost', 'Blood cultures in the first week after stopping', 'Picks up early relapse.', 'ESC 2023'],
      ['edu', 'Teach the patient about relapse and dental health', 'Seek help with fever; regular dental check-ups and good oral hygiene; avoid tattoos and piercings. Previous IE puts them in the high-risk group for a future episode.', 'I-C'],
      ['proph', 'Agree a plan for antibiotic prophylaxis before dental work', 'ESC 2023 recommends it after previous IE. NICE CG64 does not recommend routine prophylaxis in the UK: follow your cardiology and dental policy and write the decision in the letter.', 'ESC vs NICE'],
      ['pwid', 'Injecting drug use: addiction services and harm reduction', 'Opioid substitution, needle exchange, naloxone and BBV follow-up before discharge.', PP],
      ['fu', 'Clinic follow-up with echo in the first year', 'Many centres review at about 1, 3, 6 and 12 months, watching for relapse, heart failure and valve deterioration.', PP],
    ] },
  ];

  var SURG = [
    ['hfE', 'e', 'Severe acute regurgitation, obstruction or fistula with refractory pulmonary oedema or cardiogenic shock', 'I-B'],
    ['hfU', 'u', 'Severe regurgitation or obstruction with heart failure symptoms or poor haemodynamic tolerance', 'I-B'],
    ['loc', 'u', 'Locally uncontrolled infection: abscess, false aneurysm, fistula, enlarging vegetation, prosthetic dehiscence or new AV block', 'I-B'],
    ['bc7', 'u', 'Blood cultures still positive after more than 1 week of appropriate antibiotics, with metastatic foci controlled', 'IIa-B'],
    ['fung', 'u', 'Fungal or multidrug-resistant organism', 'I-C'],
    ['pveSa', 'u', 'Prosthetic valve IE caused by S. aureus or non-HACEK Gram-negative bacteria', 'IIa-C'],
    ['early', 'u', 'Early prosthetic valve IE (within 6 months of valve surgery)', 'ESC 2023'],
    ['veg1', 'u', 'Vegetation 10 mm or more after one or more embolic episodes despite appropriate antibiotics', 'I-B'],
    ['veg2', 'u', 'Vegetation 10 mm or more with another indication for surgery', 'I-C'],
    ['veg3', 'c', 'Aortic or mitral vegetation 10 mm or more, no severe valve dysfunction, no embolism, low surgical risk', 'IIb'],
    ['rhf', 'r', 'Right-sided: RV dysfunction from acute severe tricuspid regurgitation not responding to diuretics', 'I-B'],
    ['rresp', 'r', 'Right-sided: persistent vegetation with respiratory failure after recurrent pulmonary emboli', 'I-B'],
    ['r20', 'r', 'Right-sided: tricuspid vegetation over 20 mm after recurrent septic pulmonary emboli', 'I-C'],
    ['rbc', 'r', 'Right-sided: bacteraemia persisting after 1 week of appropriate antibiotics', 'IIa-C'],
  ];
  var NEURO = [
    ['tia', 'TIA or silent embolism on imaging', 'Do not delay surgery if indicated.', 'I-B'],
    ['isch', 'Ischaemic stroke, no coma, no haemorrhage', 'Do not delay surgery if heart failure, uncontrolled infection or a high embolic risk is present.', 'I-B'],
    ['ich', 'Significant intracranial haemorrhage', 'Generally delay surgery for at least 4 weeks; decide with neurology and neurosurgery.', 'ESC 2023'],
    ['coma', 'Coma or haemorrhage not yet excluded', 'Image the brain first; surgery is not recommended until this is clear.', 'ESC 2023'],
  ];
  var ORAL = [
    ['o10', 'At least 10 days of appropriate IV antibiotics, and at least 7 days after any cardiac surgery'],
    ['ofev', 'No fever for more than 2 days'],
    ['ocrp', 'CRP below 25% of its peak, or below 20 mg/L'],
    ['otoe', 'TOE shows no abscess and no valve abnormality needing surgery'],
    ['ostab', 'Clinically stable and blood cultures negative'],
    ['oabs', 'Able to take and absorb oral drugs, and to attend follow-up'],
  ];
  var IMG = {
    v: [['nve', 'Native valve'], ['pve', 'Prosthetic valve'], ['cied', 'Pacemaker or ICD']],
    e: [['pos', 'Echo diagnostic'], ['inc', 'Echo inconclusive'], ['neg', 'Echo negative, suspicion high']]
  };
  var st = { tk: {}, v: 'nve', e: 'neg' };

  function badge(c) {
    var cls = c === PP ? ' pp' : /^ESC vs/.test(c) ? ' vs' : /^(I|IIa|IIb|III)(-|$)/.test(c) ? '' : ' ref';
    return '<span class="iep-c' + cls + '">' + esc(c === PP ? 'Practice' : c) + '</span>';
  }
  function tick(k, label, sub, c) {
    return '<label class="opt toggle iep-i"><input type="checkbox" data-k="' + k + '"' + (st.tk[k] ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span>' +
      '<span class="opt-text">' + esc(label) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' + (c ? badge(c) : '') + '</label>';
  }
  function chips(key, arr) {
    return '<div class="opts wide">' + arr.map(function (x) { return '<button type="button" class="opt' + (st[key] === x[0] ? ' on' : '') + '" aria-pressed="' + (st[key] === x[0]) + '" data-' + key + '="' + x[0] + '"><span class="opt-text">' + esc(x[1]) + '</span></button>'; }).join('') + '</div>';
  }

  function imgAdvice() {
    var v = st.v, e = st.e, a = [];
    if (e === 'pos') {
      a.push('Still do TOE to look for abscess, perforation and fistula, and to measure the vegetation (I-C).');
      if (v !== 'nve') a.push('With a prosthetic valve or device, add cardiac CTA if a periprosthetic complication is suspected but echo is unclear (I-B).');
      a.push('Image the brain and body if there are neurological signs or symptoms (I-B).');
    } else if (e === 'inc') {
      a.push('TOE if not already done (I-B).');
      if (v === 'nve') a.push('Cardiac CTA for valve lesions and paravalvular complications (I-B).');
      if (v === 'pve') a.push('Cardiac CTA plus FDG-PET/CT (I-B). WBC SPECT/CT if PET is not available (IIa-C).');
      if (v === 'cied') a.push('FDG-PET/CT should be considered for pocket, lead and valve involvement (IIa-B). Do not remove a device after one positive blood culture alone, with no other evidence of infection (III-C).');
      a.push('Repeat TTE/TOE within 5–7 days (I-C).');
    } else {
      a.push('TOE now if not done (I-B), and repeat TTE/TOE in 5–7 days (I-C).');
      if (v === 'nve') a.push('If IE stays "possible", cardiac CTA can find valve lesions that echo missed (I-B).');
      if (v === 'pve') a.push('Echo often misses prosthetic valve IE: cardiac CTA plus FDG-PET/CT (I-B), or WBC SPECT/CT (IIa-C).');
      if (v === 'cied') a.push('FDG-PET/CT should be considered (IIa-B). Lead vegetations are best seen on TOE and intracardiac echo.');
      a.push('Brain and whole-body imaging can add a minor criterion by showing emboli (I-B if symptomatic).');
    }
    return '<ul class="iep-adv">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  function surgVerdict() {
    var on = SURG.filter(function (s) { return st.tk['s_' + s[0]]; });
    var ne = NEURO.filter(function (s) { return st.tk['n_' + s[0]]; });
    var lvl = on.some(function (s) { return s[1] === 'e'; }) ? 'e' : on.some(function (s) { return s[1] === 'u' || s[1] === 'r'; }) ? 'u' : on.some(function (s) { return s[1] === 'c'; }) ? 'c' : '';
    var t, tone, msg;
    if (lvl === 'e') { t = 'Emergency surgery (within 24 hours)'; tone = 'red'; msg = 'Call the on-call cardiac surgeon and the Heart Valve Centre now, and arrange transfer.'; }
    else if (lvl === 'u') { t = 'Urgent surgery (within 3–5 days)'; tone = 'amber'; msg = 'Refer to the cardiac surgeons and the Endocarditis Team today.'; }
    else if (lvl === 'c') { t = 'Surgery may be considered'; tone = 'amber'; msg = 'Discuss at the Endocarditis Team meeting this week.'; }
    else { t = 'No surgical indication ticked'; tone = 'green'; msg = 'Keep reassessing. Non-urgent surgery within the same admission may still be advised for severe valve disease without heart failure.'; }
    var h = '<div class="ie-result iep-verdict" data-tone="' + tone + '"><p class="ie-eyebrow">Surgical urgency</p><h3>' + esc(t) + '</h3><p>' + esc(msg) + '</p>';
    if (ne.length) h += '<p><strong>Neurology:</strong> ' + ne.map(function (n) { return esc(n[2]); }).join(' ') + '</p>';
    if (st.tk.s_loc) h += '<p>New complete AV block: an epicardial pacing lead should be considered at surgery (IIa-C).</p>';
    return h + '</div>';
  }

  function oralVerdict() {
    var miss = ORAL.filter(function (o) { return !st.tk['o_' + o[0]]; });
    if (!miss.length) return '<div class="ie-result" data-tone="green"><p class="ie-eyebrow">Step-down</p><h3>Meets the criteria for oral or OPAT step-down</h3><p>Partial oral treatment should be considered (IIa-A). Choose a two-drug oral regimen with microbiology, and confirm the TOE was done before the switch (I-B).</p></div>';
    return '<div class="ie-result" data-tone="amber"><p class="ie-eyebrow">Step-down</p><h3>Not yet: ' + miss.length + ' criteri' + (miss.length === 1 ? 'on' : 'a') + ' outstanding</h3><ul>' + miss.map(function (o) { return '<li>' + esc(o[1]) + '</li>'; }).join('') + '</ul></div>';
  }

  function special() {
    var S = [
      ['Device (pacemaker or ICD) infection', ['Complete device and lead extraction without delay once CIED infection is definite (I-B).', 'Consider extraction in valve IE even without definite lead involvement (IIa-C).', 'After extraction: 4–6 weeks of antibiotics if there are septic emboli or a prosthetic valve (IIa-C).', 'Do not extract after a single positive blood culture with no other evidence of infection (III-C).']],
      ['Right-sided IE (often injecting drug use)', ['See the right-sided surgical indications above.', 'Valve repair is preferred over replacement (IIa-B).', 'Look for left-sided involvement: it becomes an indication for surgery (I-C).']],
      ['Anticoagulants and antiplatelets', ['Stop antiplatelets or anticoagulants with major bleeding, including intracranial haemorrhage (I-C).', 'Mechanical valve with intracranial haemorrhage: restart unfractionated heparin as soon as possible after MDT discussion (IIa-C).', 'Switch oral anticoagulants to unfractionated heparin when surgery is likely (IIa-C).', 'Do not give thrombolysis for embolic stroke in IE (III-C). Mechanical thrombectomy may be considered for large-vessel occlusion.']],
      ['Before surgery', ['Coronary assessment: CT coronary angiography when there are aortic vegetations (avoid passing a catheter); invasive angiography if no aortic vegetation and coronary risk is high (ESC 2023 §10.1.1).', 'Intra-operative TOE (I-C).', 'Send valve tissue for culture, 16S PCR and histology. If the valve culture is positive, discuss restarting the course from the day of surgery (practice point).']],
    ];
    return S.map(function (s) { return '<details class="tp-dp iep-sp"><summary>' + esc(s[0]) + '</summary><ul>' + s[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>'; }).join('');
  }

  function phase(p, n) {
    var h = '<section class="iep-ph" id="iep-' + p.id + '"><p class="iep-n">Step ' + n + '</p><h2>' + esc(p.t) + '</h2>' + (p.lede ? '<p class="iep-lede">' + esc(p.lede) + '</p>' : '');
    if (p.helper === 'img') h += '<div class="iep-help"><div class="ab-sec"><h4>Valve</h4>' + chips('v', IMG.v) + '</div><div class="ab-sec"><h4>Echo so far</h4>' + chips('e', IMG.e) + '</div><div id="iep-img">' + imgAdvice() + '</div></div>';
    if (p.items) h += '<div class="iep-list">' + p.items.map(function (i) { return tick(i[0], i[1], i[2], i[3]); }).join('') + '</div>';
    if (p.helper === 'surg') {
      h += '<div class="ab-sec"><h4>Heart failure</h4><div class="iep-list">' + SURG.slice(0, 2).map(sIt).join('') + '</div></div>' +
        '<div class="ab-sec"><h4>Uncontrolled infection</h4><div class="iep-list">' + SURG.slice(2, 7).map(sIt).join('') + '</div></div>' +
        '<div class="ab-sec"><h4>Preventing embolism</h4><div class="iep-list">' + SURG.slice(7, 10).map(sIt).join('') + '</div></div>' +
        '<div class="ab-sec"><h4>Right-sided IE</h4><div class="iep-list">' + SURG.slice(10).map(sIt).join('') + '</div></div>' +
        '<div class="ab-sec"><h4>Neurological complications</h4><div class="iep-list">' + NEURO.map(function (x) { return tick('n_' + x[0], x[1], x[2], x[3]); }).join('') + '</div></div>' +
        '<div id="iep-surg" aria-live="polite">' + surgVerdict() + '</div>';
    }
    if (p.helper === 'oral') h += '<div class="iep-list">' + ORAL.map(function (o) { return tick('o_' + o[0], o[1], '', ''); }).join('') + '</div><div id="iep-oral" aria-live="polite">' + oralVerdict() + '</div>';
    if (p.special) h += '<div class="tp-deep">' + special() + '</div>';
    return h + '</section>';
  }
  function sIt(s) { var u = { e: 'Emergency', u: 'Urgent', r: 'Urgent', c: 'Consider' }[s[1]]; return tick('s_' + s[0], s[2], u, s[3]); }

  function render() {
    host.innerHTML = '<nav class="tp-toc iep-toc" aria-label="Steps">' + PH.map(function (p, i) { return '<button type="button" class="tw-seg-l" data-go="iep-' + p.id + '">' + (i + 1) + '. ' + esc(p.t.split(':')[0]) + '</button>'; }).join('') + '<button type="button" class="tw-seg-l" data-go="ie-abx">Antibiotics</button></nav>' +
      '<p class="iep-key"><span class="iep-c">I-B</span> ESC 2023 class and level of evidence <span class="iep-c pp">Practice</span> common UK practice, no ESC class</p>' +
      PH.map(function (p, i) { return phase(p, i + 1); }).join('') +
      '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button><button type="button" class="reset" data-clear>Clear ticks</button></div>';
  }

  function note() {
    var L = ['Infective endocarditis: workup checklist (ESC 2023)'];
    PH.forEach(function (p) {
      if (!p.items) return;
      var done = p.items.filter(function (i) { return st.tk[i[0]]; }).map(function (i) { return i[1]; });
      var todo = p.items.filter(function (i) { return !st.tk[i[0]]; }).map(function (i) { return i[1]; });
      if (!done.length) return;
      L.push('', p.t);
      done.forEach(function (d) { L.push('- Done: ' + d); });
      todo.forEach(function (d) { L.push('- Outstanding: ' + d); });
    });
    var on = SURG.filter(function (s) { return st.tk['s_' + s[0]]; }), ne = NEURO.filter(function (s) { return st.tk['n_' + s[0]]; });
    var v = host.querySelector('#iep-surg h3');
    L.push('', 'Surgical review: ' + (v ? v.textContent : ''));
    on.forEach(function (s) { L.push('- ' + s[2] + ' (' + s[3] + ')'); });
    ne.forEach(function (s) { L.push('- ' + s[1] + ': ' + s[2]); });
    var miss = ORAL.filter(function (o) { return !st.tk['o_' + o[0]]; });
    L.push('', 'Oral/OPAT step-down: ' + (miss.length ? 'not yet (' + miss.map(function (o) { return o[1]; }).join('; ') + ')' : 'criteria met'));
    return L.join('\n');
  }
  function copy(btn) {
    var text = note();
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy for Epic'; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }

  host.addEventListener('change', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return;
    st.tk[k] = e.target.checked;
    if (/^[sn]_/.test(k)) host.querySelector('#iep-surg').innerHTML = surgVerdict();
    if (/^o_/.test(k)) host.querySelector('#iep-oral').innerHTML = oralVerdict();
  });
  host.addEventListener('click', function (e) {
    var v = e.target.closest('[data-v]'), x = e.target.closest('[data-e]');
    if (v || x) {
      if (v) st.v = v.getAttribute('data-v'); else st.e = x.getAttribute('data-e');
      Array.prototype.forEach.call(host.querySelectorAll(v ? '[data-v]' : '[data-e]'), function (b) { var on = b === (v || x); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      host.querySelector('#iep-img').innerHTML = imgAdvice();
      return;
    }
    var g = e.target.closest('[data-go]');
    if (g) { var t = document.getElementById(g.getAttribute('data-go')); if (t) t.scrollIntoView({ block: 'start' }); return; }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
    if (e.target.closest('[data-clear]')) { st.tk = {}; render(); }
  });
  render();
})();
