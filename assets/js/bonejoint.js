/* Bone and joint infection: start-to-finish pathway for five infections.
   UK sources first: BOA Speciality Standards for peri-prosthetic joint infection (April 2024) and BOAST acute PJI;
   BSR/BOA/BSAC hot swollen joint guideline 2006 (BSR update in development, scope 2025); NICE NG19 (diabetic foot);
   BASHH (gonorrhoea). International: EBJIS 2021 PJI definition; IWGDF/IDSA 2023 diabetes-related foot infection;
   IDSA 2015 native vertebral osteomyelitis; FRI consensus (Metsemakers 2018, Depypere 2020).
   Trials: OVIVA (Li, NEJM 2019), DATIPO (Bernard, NEJM 2021), Bernard (Lancet 2015), Gjika (Ann Rheum Dis 2019).
   Items marked "practice point" are common UK practice rather than a specific guideline recommendation. Nothing is stored. */
(function () {
  var host = document.getElementById('bji');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var T = [['sa', 'Native septic arthritis'], ['pji', 'Prosthetic joint infection'], ['vo', 'Vertebral osteomyelitis and discitis'], ['dfo', 'Diabetic foot osteomyelitis'], ['fri', 'Fracture-related infection and chronic osteomyelitis']];
  var OVIVA = 'Oral switch: OVIVA showed oral antibiotics were non-inferior to IV for bone and joint infection when switched within 7 days of surgery or starting treatment. Choose a well-absorbed oral agent active against the organism (e.g. doxycycline, co-trimoxazole, a quinolone, clindamycin or linezolid), with the bone infection team.';
  var RIF = 'Rifampicin for staphylococci on retained metalwork (biofilm): add rifampicin 450 mg twice daily (or 600 mg once daily) to a partner drug once the wound is dry and bacteraemia has cleared; never alone. Check interactions (it induces many drugs).';
  var G = {
    sa: {
      lede: 'A hot, swollen joint is septic until proven otherwise. Case fatality is around 1 in 10 and delay destroys cartilage.',
      steps: [
        ['Suspect and stabilise', [
          ['Aspirate the joint before antibiotics, unless septic', 'Gram stain, culture, cell count and crystals. Crystals do not exclude infection.', 'BSR 2006'],
          ['Blood cultures', 'At least two sets.', 'BSR 2006'],
          ['Sexually active: gonococcal NAAT', 'Urine, throat and rectal swabs as relevant; joint fluid NAAT if available.', 'BASHH'],
          ['FBC, U&E, CRP, urate; X-ray of the joint', 'Baseline for comparison; X-ray is often normal early.', 'Practice point']]],
        ['Call the orthopaedic team', [
          ['All suspected septic arthritis: same-day orthopaedic review', 'Washout (arthroscopic or open) or repeated closed aspiration to dryness.', 'BSR 2006'],
          ['Prosthetic joint in the same joint: see Prosthetic joint infection', 'Different pathway and MDT.', '']]],
        ['Empirical antibiotics (after aspiration)', [
          ['IV flucloxacillin 2 g four times daily', 'Add gentamicin if Gram-negative risk (elderly, recurrent UTI, recent surgery, injecting drug use).', 'Site disease lookup'],
          ['MRSA risk: vancomycin', 'Penicillin allergy: vancomycin or clindamycin.', ''],
          ['Suspected gonococcal arthritis: ceftriaxone 1 g IV or IM every 24 hours', 'Then switch on susceptibility (BASHH).', 'BASHH 2025']]],
        ['Duration and oral switch', [
          ['Usually 2–6 weeks in total', 'After surgical drainage, 2 weeks was non-inferior to 4 weeks (Gjika 2019); longer for S. aureus with bacteraemia, slow response or adjacent osteomyelitis.', 'Gjika 2019'],
          ['Early oral switch when improving', OVIVA, 'OVIVA'],
          ['Gonococcal: 7–14 days in total', '', 'BASHH']]],
        ['Follow-up', [
          ['Physiotherapy early', 'To preserve range of movement.', 'Practice point'],
          ['If S. aureus bacteraemia, follow the SAB pathway', 'Echo and source search.', 'Site SAB guide']]]],
      calls: ['Same day: every suspected septic native joint']
    },
    pji: {
      lede: 'Plan surgery and microbiology together through the bone and joint infection MDT. Hold antibiotics until samples are taken unless the patient is septic (BOA).',
      steps: [
        ['Suspect and stabilise', [
          ['Do not give antibiotics before aspiration or surgical sampling, unless septic', 'Antibiotics in the 2 weeks before sampling cut culture yield (practice point).', 'BOA SpecS 9.8'],
          ['FBC, U&E, CRP (with or without ESR); plain X-ray', 'Look for loosening and lucency.', 'BOA SpecS 8.1–8.2'],
          ['Blood cultures if febrile or unwell', '', 'Practice point'],
          ['Joint aspiration', 'Culture with extended incubation (Cutibacterium), synovial white cell count and neutrophil percentage.', 'BOA SpecS 9.8']]],
        ['Confirm the diagnosis', [
          ['Infection confirmed by any one of (EBJIS 2021)', 'Sinus tract or pus around the prosthesis; synovial white cells over 3000/µL or neutrophils over 80%; two or more samples growing the same organism; positive histology; sonication over 50 CFU/mL.', 'EBJIS 2021'],
          ['At surgery: five separate tissue samples for culture plus at least two for histology', 'Each with clean instruments.', 'BOA SpecS 9.2']]],
        ['Call the orthopaedic team and MDT', [
          ['Septic or acutely unwell: emergency on-call orthopaedic review', 'Manage per the acute PJI BOAST.', 'BOA SpecS'],
          ['Confirmed PJI: urgent referral to the MDT coordinator', 'MDT: arthroplasty surgeons, ID or microbiology, specialist nurses and an MDT coordinator.', 'BOA SpecS 2, 6'],
          ['Suspected chronic PJI: outpatient review within 4 weeks', '', 'BOA SpecS 6']]],
        ['Choose the operation (MDT)', [
          ['DAIR: acute infection with a well-fixed, well-functioning implant', 'Not with a sinus or loose implant; exchange modular parts. Usually within about 4 weeks of implantation or 3 weeks of symptoms (practice point).', 'BOA SpecS 11–13'],
          ['Single-stage revision: single, antibiotic-sensitive organism on pre-operative culture', 'With good soft tissues and bone.', 'BOA SpecS 14'],
          ['Two-stage revision: failed single stage, fungal, atypical or multidrug-resistant infection, or negative pre-operative cultures', '', 'BOA SpecS 15']]],
        ['Antibiotics', [
          ['After sampling: IV vancomycin plus broad Gram-negative cover (e.g. piperacillin–tazobactam or meropenem) per local policy', 'Then target to culture results.', 'Site disease lookup'],
          ['Staphylococci with retained implant (DAIR, single stage): add rifampicin', RIF, 'EBJIS/IDSA'],
          ['Oral switch', OVIVA, 'OVIVA']]],
        ['Duration and follow-up', [
          ['Duration set by the MDT: usually 12 weeks', 'In DATIPO, 6 weeks was not non-inferior to 12 weeks (more persistent infection with 6 weeks).', 'DATIPO 2021'],
          ['Long-term suppression if surgery is not possible', 'MDT decision.', ''],
          ['Single contact number or email during treatment', '', 'BOA SpecS 4']]]],
      calls: ['Emergency: septic or acutely unwell', 'Urgent: every confirmed PJI to the MDT']
    },
    vo: {
      lede: 'Back pain with fever or raised CRP. Look for the source (often endocarditis) and for spinal cord compression.',
      steps: [
        ['Suspect and stabilise', [
          ['Blood cultures before antibiotics (2–3 sets)', 'Positive in about half of cases.', 'IDSA 2015'],
          ['MRI of the whole spine with contrast', 'Skip lesions and epidural abscess are common.', 'IDSA 2015'],
          ['Full neurological examination, repeated', 'New weakness, sensory level or sphincter change needs emergency spinal surgery review.', 'IDSA 2015']]],
        ['Find the organism and source', [
          ['If stable and blood cultures negative: CT-guided biopsy before antibiotics', 'Culture, histology, mycobacterial culture; 16S PCR if cultures negative.', 'IDSA 2015'],
          ['Echo if S. aureus, streptococci or enterococci, or a new murmur', 'Endocarditis often presents as discitis.', 'IDSA 2015'],
          ['Think of TB and Brucella', 'Travel, migration, unpasteurised dairy, slow onset, thoracic spine.', 'IDSA 2015']]],
        ['Call the spinal surgeons', [
          ['Emergency: neurological deficit, epidural abscess with compression, or spinal instability', '', 'IDSA 2015'],
          ['Urgent: progressive deformity, persistent bacteraemia, or no response despite appropriate antibiotics', '', 'IDSA 2015']]],
        ['Antibiotics', [
          ['Stable with no neurology: wait for microbiology', 'Up to 1–2 weeks if needed to get a diagnosis.', 'IDSA 2015'],
          ['Septic or neurological signs: IV flucloxacillin (vancomycin if MRSA risk) plus Gram-negative cover per local policy', 'Then target.', 'Site disease lookup'],
          ['Oral switch', OVIVA, 'OVIVA']]],
        ['Duration and follow-up', [
          ['6 weeks for most cases', 'Non-inferior to 12 weeks (Bernard 2015); longer for undrained abscess, implants or slow response.', 'Bernard 2015'],
          ['Do not repeat MRI routinely if improving', 'Imaging lags behind clinical response; use symptoms and CRP.', 'IDSA 2015']]]],
      calls: ['Emergency: neurological deficit, compressive epidural abscess, instability', 'Urgent: persistent bacteraemia, progressive deformity, failure of treatment']
    },
    dfo: {
      lede: 'Grade the infection (IWGDF/IDSA), check the blood supply and involve the multidisciplinary diabetic foot team.',
      steps: [
        ['Assess', [
          ['Grade severity (IWGDF/IDSA: mild, moderate, severe)', 'Severe: systemic signs. Admit severe and complex moderate infections.', 'IWGDF/IDSA 2023'],
          ['Probe to bone and plain X-ray', 'Positive probe-to-bone with a raised ESR or CRP makes osteomyelitis likely.', 'IWGDF/IDSA 2023'],
          ['MRI if still uncertain', '', 'IWGDF/IDSA 2023, NICE NG19'],
          ['Check perfusion: pulses, ABPI or toe pressures', 'Ischaemia needs vascular referral.', 'NICE NG19']]],
        ['Samples', [
          ['Bone sample (surgical or percutaneous) for culture and histology', 'Not surface swabs.', 'IWGDF/IDSA 2023'],
          ['Deep tissue after debridement for soft tissue infection', '', 'NICE NG19']]],
        ['Call the surgeons', [
          ['Emergency: gas, necrotising infection, abscess with systemic toxicity, or critical limb ischaemia', 'Surgical debridement or drainage; vascular surgery.', 'IWGDF/IDSA 2023'],
          ['Consider surgery for exposed or extensively destroyed bone, or failure of antibiotics', 'Many forefoot osteomyelitis cases can be treated with antibiotics alone.', 'IWGDF/IDSA 2023']]],
        ['Antibiotics', [
          ['Follow NICE NG19 by severity', 'Mild: flucloxacillin. Moderate or severe: flucloxacillin with or without gentamicin and/or metronidazole, co-amoxiclav with or without gentamicin, ceftriaxone with metronidazole, or piperacillin–tazobactam.', 'NICE NG19'],
          ['Target to bone culture; oral switch early', OVIVA, 'OVIVA']]],
        ['Duration', [
          ['Soft tissue only: 1–2 weeks', '', 'IWGDF/IDSA 2023'],
          ['Osteomyelitis without resection: 6 weeks', 'Reassess if not improving at 2–4 weeks.', 'IWGDF/IDSA 2023'],
          ['After minor amputation with positive bone margin: up to 3 weeks', 'All infected bone removed: a few days.', 'IWGDF/IDSA 2023']]]],
      calls: ['Emergency: gas, necrotising infection, abscess with sepsis, critical ischaemia', 'Diabetic foot MDT for all osteomyelitis']
    },
    fri: {
      lede: 'Infection after fracture fixation, or chronic osteomyelitis: a surgical disease treated by an MDT with a bone infection unit.',
      steps: [
        ['Diagnose', [
          ['Confirmatory signs (FRI consensus)', 'Fistula, sinus or wound breakdown; pus; organisms on histology; the same organism in two or more deep samples.', 'FRI consensus 2018'],
          ['Suggestive signs', 'Pain, redness, swelling, new effusion, raised CRP, radiological lucency or non-union.', 'FRI consensus 2018'],
          ['At least 3 (ideally 5) deep samples at surgery with separate instruments; no antibiotics before sampling if stable', '', 'FRI consensus']]],
        ['Call the orthopaedic team', [
          ['All suspected fracture-related infection: refer to the treating trauma team and bone infection MDT', 'Debridement, implant retention or exchange, dead space and soft tissue management.', 'FRI consensus']]],
        ['Antibiotics', [
          ['Empirical after sampling: IV vancomycin plus Gram-negative cover per local policy', 'Then target.', 'Practice point'],
          ['Retained implant with staphylococci: rifampicin combination', RIF, 'FRI consensus 2020'],
          ['Oral switch', OVIVA, 'OVIVA']]],
        ['Duration', [
          ['About 6 weeks if implants are removed; about 12 weeks if retained', '', 'FRI consensus 2020']]]],
      calls: ['Refer all suspected fracture-related infection to the trauma team and bone infection MDT']
    }
  };
  var st = { t: 'sa', tick: {} };
  function badge(c) { return c ? '<span class="iep-c' + (/^Practice/.test(c) ? ' pp' : ' ref') + '">' + esc(/^Practice/.test(c) ? 'Practice' : c) + '</span>' : ''; }

  function draw() {
    var g = G[st.t];
    var h = '<div class="ab-sec" style="margin-top:0"><h4>Infection</h4><div class="opts wide">' + T.map(function (x) { var on = st.t === x[0]; return '<button type="button" class="opt' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-t="' + x[0] + '"><span class="opt-text">' + esc(x[1]) + '</span></button>'; }).join('') + '</div></div>';
    h += '<p class="iep-lede">' + esc(g.lede) + '</p>';
    h += '<div class="ie-result" data-tone="amber"><p class="ie-eyebrow">When to call the surgeons</p><ul>' + g.calls.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
    g.steps.forEach(function (s, i) {
      h += '<section class="iep-ph"><p class="iep-n">Step ' + (i + 1) + '</p><h2>' + esc(s[0]) + '</h2><div class="iep-list">' + s[1].map(function (it, j) {
        var k = st.t + i + '_' + j;
        return '<label class="opt toggle iep-i"><input type="checkbox" data-k="' + k + '"' + (st.tick[k] ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(it[0]) + (it[1] ? '<small>' + esc(it[1]) + '</small>' : '') + '</span>' + badge(it[2]) + '</label>';
      }).join('') + '</div></section>';
    });
    h += '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button><button type="button" class="reset" data-clear>Clear ticks</button></div>';
    host.innerHTML = h;
  }
  function note() {
    var g = G[st.t], name = T.filter(function (x) { return x[0] === st.t; })[0][1], L = [name];
    g.steps.forEach(function (s, i) {
      var done = [], todo = [];
      s[1].forEach(function (it, j) { (st.tick[st.t + i + '_' + j] ? done : todo).push(it[0].replace(/[:;,.](?=\s|$)/g, '').replace(/\s*\([^)]*\)/g, '')); });
      if (!done.length) return;
      L.push('', s[0]); done.forEach(function (d) { L.push('Done ' + d); }); todo.forEach(function (d) { L.push('To do ' + d); });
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
    var b = e.target.closest('button[data-t]');
    if (b) { st.t = b.getAttribute('data-t'); var y = window.scrollY; draw(); window.scrollTo(0, y); return; }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
    if (e.target.closest('[data-clear]')) { st.tick = {}; draw(); }
  });
  host.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) st.tick[k] = e.target.checked; });
  draw();
})();
