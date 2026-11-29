/* HIV treatment step by step (UK): starting, switching, viraemia and failure, pregnancy, PEP and PrEP.
   Sources: BHIVA guidelines on antiretroviral treatment for adults living with HIV-1 2022 (2025 interim update), Table 5.1 and
   sections 4, 5, 6 and 7; BHIVA guidelines on HIV in pregnancy and the postpartum period 2025; BHIVA TB/HIV guidelines 2018/2019;
   UK guideline for the use of HIV PEP 2021 (2023 amendment); BASHH/BHIVA PrEP guidelines 2025; NICE TA1106; UK SmPCs.
   Items marked "practice point" are common UK practice rather than a specific guideline recommendation. Nothing is stored. */
(function () {
  var host = document.getElementById('hivart');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var hashMode = !!document.getElementById('view-links');
  var sbase = ((document.querySelector('script[data-base]') || { getAttribute: function () { return '/'; } }).getAttribute('data-base') || '/').replace(/\/$/, '');
  function dl(id, label) { return '<a class="hv-drug" href="' + (hashMode ? '#drug-' + id : sbase + '/antivirals/#drug-' + id) + '">' + esc(label) + '</a>'; }
  function pl(path, label) { return '<a href="' + (hashMode ? '#' + path : sbase + '/' + path + '/') + '">' + esc(label) + '</a>'; }

  var SIT = [['start', 'Starting treatment'], ['switch', 'Switching (virally suppressed)'], ['fail', 'Viral load not suppressed'], ['preg', 'Pregnancy or planning'], ['pep', 'Post-exposure prophylaxis'], ['prep', 'Pre-exposure prophylaxis']];
  var st = { s: 'start', egfr: 'n', geno: 'none', vl: 'gt200', res: 'none', pstage: 'start', vl36: 'lt50', t: {} };
  function T(k) { return !!st.t[k]; }

  // Toggles shown for each situation: [key, label]
  var TOG = {
    start: [['hbv', 'Hepatitis B (HBsAg positive)'], ['hbvrisk', 'Not immune to hepatitis B and at risk'], ['bone', 'Osteoporosis or high fracture risk'], ['rif', 'TB treatment with rifampicin'], ['cnsoi', 'Cryptococcal or TB meningitis'], ['oi', 'Other opportunistic infection being treated'], ['cvd', 'High cardiovascular risk']],
    'switch': [['hbv', 'Hepatitis B (HBsAg positive)'], ['hbvrisk', 'Not immune to hepatitis B and at risk'], ['bone', 'Osteoporosis or high fracture risk'], ['abc', 'Currently on abacavir (e.g. Triumeq, Kivexa)'], ['tdf', 'Currently on tenofovir disoproxil'], ['m184', 'Past M184V/I resistance'], ['nnrtir', 'Past NNRTI resistance (e.g. K103N) or NNRTI failure'], ['instir', 'Past INSTI resistance or INSTI failure'], ['inj', 'Wants long-acting injections'], ['bmi', 'BMI over 30'], ['ppi', 'Needs a proton pump inhibitor'], ['rif', 'TB treatment with rifampicin'], ['boost', 'Interactions with a booster (inhaled steroids, statins, DOACs)']],
    fail: [['adh', 'Adherence problems'], ['ddi', 'Possible interaction or absorption problem (antacids, PPIs, food)'], ['hbv', 'Hepatitis B (HBsAg positive)']],
    preg: [['hbv', 'Hepatitis B (HBsAg positive)'], ['cobi', 'On a cobicistat-boosted regimen (Genvoya, Symtuza, Rezolsta, Evotaz)'], ['cabla', 'On long-acting cabotegravir with rilpivirine'], ['liver', 'Liver dysfunction'], ['bone', 'Renal or bone concerns with tenofovir disoproxil']],
    pep: [['late', 'More than 72 hours since exposure'], ['preg', 'Pregnant'], ['ddi', 'Interacting medicines or renal impairment'], ['srcvl', 'Source known to have HIV with viral load under 200 copies/mL for 6 months']],
    prep: [['noral', 'Cannot have oral PrEP (medical reasons, swallowing, adherence barriers)'], ['renal', 'eGFR under 60'], ['hbv', 'Hepatitis B (HBsAg positive)']]
  };

  function chips(key, arr) {
    return '<div class="opts wide">' + arr.map(function (x) { var on = st[key] === x[0]; return '<button type="button" class="opt' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-' + key + '="' + x[0] + '"><span class="opt-text">' + esc(x[1]) + '</span></button>'; }).join('') + '</div>';
  }
  function tog(k, label) { return '<label class="opt toggle"><input type="checkbox" data-t="' + k + '"' + (T(k) ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(label) + '</span></label>'; }

  function draw() {
    var s = st.s, h = '<div class="ab-sec" style="margin-top:0"><h4>Step 1: Situation</h4>' + chips('s', SIT) + '</div>';
    var extra = '';
    if (s === 'start' || s === 'switch') extra += '<div class="ab-sec"><h4>Kidney function (eGFR)</h4>' + chips('egfr', [['n', '60 or more'], ['m', '30 to 59'], ['l', 'Under 30 or dialysis']]) + '</div>';
    if (s === 'start') extra += '<div class="ab-sec"><h4>Baseline resistance test</h4>' + chips('geno', [['none', 'No resistance'], ['pend', 'Not back yet (rapid start)'], ['nnrti', 'NNRTI resistance'], ['m184', 'M184V/I or other NRTI resistance'], ['insti', 'Integrase resistance']]) + '</div>';
    if (s === 'fail') extra += '<div class="ab-sec"><h4>Viral load pattern</h4>' + chips('vl', [['blip', 'Single 50–200, then undetectable'], ['llv', 'Persistent 50–200'], ['gt200', 'Over 200 (confirmed)']]) + '</div>' +
      '<div class="ab-sec"><h4>Resistance test result</h4>' + chips('res', [['none', 'No resistance or not done'], ['nnrti', 'NNRTI'], ['nrti', 'NRTI (e.g. M184V, K65R)'], ['insti', 'Integrase'], ['multi', 'Several classes']]) + '</div>';
    if (s === 'preg') extra += '<div class="ab-sec"><h4>Stage</h4>' + chips('pstage', [['start', 'Starting ART in pregnancy'], ['on', 'Conceived on ART'], ['late', 'Not on ART after 28 weeks']]) + '</div>' +
      '<div class="ab-sec"><h4>Viral load at 36 weeks</h4>' + chips('vl36', [['lt50', 'Under 50'], ['mid', '50–399'], ['hi', '400 or more'], ['unk', 'Not known yet']]) + '</div>';
    h += extra + '<div class="ab-sec"><h4>Step 2: Anything that changes the choice?</h4><div class="iep-list hv-tog">' + TOG[s].map(function (x) { return tog(x[0], x[1]); }).join('') + '</div></div>';
    h += '<div id="hv-out" aria-live="polite"></div>';
    host.innerHTML = h;
    calc();
  }

  function R() { return { tests: [], when: [], pick: [], avoid: [], check: [], mon: [], title: '' }; }
  function plan() {
    var s = st.s, o = R();
    var HBV = T('hbv'), noTDF = st.egfr !== 'n' || T('bone');
    if (s === 'start') {
      o.title = 'Starting antiretroviral treatment';
      o.tests = ['HIV viral load, CD4 count, resistance genotype (reverse transcriptase and protease; add integrase if transmitted resistance is suspected or in pregnancy)', 'HBsAg, anti-HBc and anti-HBs; hepatitis C antibody; hepatitis A IgG; syphilis and STI screen', 'U&E, eGFR, urine protein, LFTs, FBC, lipids, HbA1c, cardiovascular risk (QRISK)', 'TB screen (IGRA) and pregnancy test where relevant; serum cryptococcal antigen if CD4 is under 100 (practice point)', 'HLA-B*57:01 only if abacavir is being considered'];
      o.when = ['Offer ART to everyone, ideally within 2–4 weeks of diagnosis; same-day start is fine if the person is ready and there is no contraindication.', 'Primary HIV infection: start straight away (BHIVA 1B).', 'Opportunistic infection: start within 2 weeks of starting its treatment.'];
      if (T('rif')) o.when.push('TB: start ART within 2 weeks of TB treatment if CD4 is under 50, otherwise within about 4 weeks (BHIVA TB guidelines).');
      if (T('cnsoi')) o.when.unshift('Cryptococcal or TB meningitis: do NOT start rapidly. Timing with the HIV and infection teams (usually several weeks into treatment) because of IRIS risk.');
      if (T('rif')) {
        o.pick.push(['Dolutegravir 50 mg twice daily plus Truvada', dl('dolutegravir', 'dolutegravir') + ' 50 mg <b>twice</b> daily (until 2 weeks after rifampicin stops) plus ' + dl('truvada', 'Truvada') + '.']);
        o.pick.push(['Efavirenz-based (alternative with rifampicin)', dl('efavirenz', 'efavirenz') + ' 600 mg at night plus ' + dl('truvada', 'Truvada') + ' (BHIVA: an option for people on TB treatment).']);
        o.pick.push(['Raltegravir-based (alternative)', dl('raltegravir', 'raltegravir') + ' twice daily plus ' + dl('truvada', 'Truvada') + '; agree the dose with HIV pharmacy.']);
        o.avoid.push('With rifampicin: Biktarvy, tenofovir alafenamide, rilpivirine, doravirine at standard dose, boosted protease inhibitors, cabotegravir. Rifabutin can replace rifampicin if a boosted PI is essential.');
      } else if (st.geno === 'insti') {
        o.pick.push(['Specialist regimen', 'Integrase resistance at baseline is rare: discuss at the HIV virtual clinic. A boosted darunavir regimen with fully active NRTIs is a common choice.']);
      } else {
        o.pick.push(['Biktarvy', dl('biktarvy', 'Biktarvy') + ' 1 tablet daily (bictegravir/emtricitabine/tenofovir alafenamide). BHIVA preferred.']);
        o.pick.push(['Dolutegravir plus tenofovir/emtricitabine', dl('dolutegravir', 'dolutegravir') + ' 50 mg daily plus ' + (noTDF ? dl('descovy', 'Descovy') : dl('truvada', 'Truvada') + ' or ' + dl('descovy', 'Descovy')) + '. BHIVA preferred.']);
        if (!HBV && st.geno === 'none') o.pick.push(['Dovato', dl('dovato', 'Dovato') + ' 1 tablet daily (dolutegravir/lamivudine). BHIVA preferred at any CD4 count since 2025' + (T('hbvrisk') ? '; vaccinate against hepatitis B first, as it has no tenofovir' : '') + '.']);
        if (st.geno === 'pend') o.when.push('Rapid start before the genotype is back: use tenofovir plus emtricitabine or lamivudine with dolutegravir, bictegravir or boosted darunavir (BHIVA GPP). Not Dovato.');
        o.pick.push(['In certain situations', 'Boosted ' + dl('darunavir', 'darunavir') + ' plus tenofovir/emtricitabine (adherence concerns, high resistance barrier); ' + dl('doravirine', 'doravirine') + ' plus tenofovir and emtricitabine or lamivudine (not if NNRTI resistance); ' + dl('raltegravir', 'raltegravir') + ' plus Truvada if viral load is under 100,000.']);
      }
      if (HBV) o.avoid.push('Hepatitis B: the regimen must contain tenofovir (disoproxil or alafenamide) with emtricitabine. Not Dovato, Juluca or long-acting cabotegravir with rilpivirine.');
      if (st.geno === 'm184' || st.geno === 'pend') o.avoid.push('Dovato is not recommended with M184V/I or before the genotype is known, or with any transmitted drug resistance.');
      if (st.geno === 'nnrti') o.avoid.push('NNRTI resistance: avoid efavirenz, rilpivirine and doravirine; Dovato is not recommended with transmitted resistance.');
      if (st.egfr === 'm') o.avoid.push('eGFR 30–59: use tenofovir alafenamide rather than disoproxil (BHIVA 1B).');
      if (st.egfr === 'l') o.avoid.push('eGFR under 30: Biktarvy, Dovato and Descovy are not recommended (SmPC) unless on dialysis for some products; lamivudine and emtricitabine need dose adjustment. Discuss with HIV pharmacy.');
      if (T('bone')) o.avoid.push('Osteoporosis, fragility fracture or high fracture risk: tenofovir alafenamide, not disoproxil (BHIVA 2025).');
      if (T('cvd')) o.avoid.push('High cardiovascular risk: avoid abacavir (BHIVA 2025 removed it from first line for most people).');
      o.mon = ['Viral load at 2–4 weeks and until under 50 copies/mL (usually by 3–6 months), then every 3–6 months (practice point)', 'U&E and urine protein with tenofovir; weight, lipids and glucose yearly', 'Repeat CD4 until above 350 (then less often)'];
    }
    if (s === 'switch') {
      o.title = 'Switching treatment with an undetectable viral load';
      o.tests = ['Review all previous resistance tests and treatment history', 'Hepatitis B status (HBsAg, anti-HBc, anti-HBs) before stopping tenofovir', 'eGFR, urine protein, bone risk (FRAX) if on tenofovir disoproxil'];
      if (T('abc')) o.pick.push(['Switch away from abacavir', 'BHIVA 2025: offer a switch from abacavir where clinically appropriate. From Triumeq, switch to ' + dl('dovato', 'Dovato') + ' if eligible.']);
      if (T('tdf') && (noTDF)) o.pick.push(['Tenofovir disoproxil to alafenamide', 'Switch to a tenofovir alafenamide combination (e.g. ' + dl('biktarvy', 'Biktarvy') + ' or ' + dl('descovy', 'Descovy') + '-based).']);
      if (!HBV && !T('m184') && !T('instir')) o.pick.push(['Dovato (two drugs)', dl('dovato', 'Dovato') + ': BHIVA 1A for people who are suppressed. Not if past M184V/I or hepatitis B.']);
      if (!HBV && !T('nnrtir') && !T('instir') && !T('ppi') && !T('rif')) o.pick.push(['Juluca (two drugs, no NRTI)', dl('juluca', 'Juluca') + ' with a meal: BHIVA 2A. Not with past K103N or NNRTI resistance, or with PPIs.']);
      if (!HBV && !T('hbvrisk') && !T('nnrtir') && !T('instir') && !T('rif') && T('inj')) {
        o.pick.push(['Long-acting injections', dl('cabotegravir-with-rilpivirine-long-acting', 'cabotegravir with rilpivirine') + ' every 2 months, if suppressed under 50 copies/mL for at least 3–6 months, motivated, able to attend, with a shared decision about the small risk of failure with resistance.']);
        if (T('bmi')) o.avoid.push('BMI over 30 with HIV subtype A6/A1 is an exclusion for long-acting cabotegravir with rilpivirine; BMI over 30 alone needs a careful discussion.');
      }
      if (T('boost')) o.pick.push(['Avoid boosters', 'Move from ritonavir or cobicistat boosted regimens to an unboosted integrase-based regimen (e.g. ' + dl('biktarvy', 'Biktarvy') + ' or ' + dl('dovato', 'Dovato') + ') if resistance allows.']);
      o.pick.push(['Boosted PI plus lamivudine', 'For people on a three-drug boosted PI regimen: boosted ' + dl('darunavir', 'darunavir') + ' with ' + dl('lamivudine', 'lamivudine') + ' (BHIVA 1A), if no hepatitis B and no M184V.']);
      if (HBV) o.avoid.push('Hepatitis B: keep tenofovir with emtricitabine. Not Dovato, Juluca or long-acting injections; never stop tenofovir without hepatology advice (flare risk).');
      if (T('hbvrisk') && T('inj')) o.avoid.push('Not immune to hepatitis B and at significant risk: long-acting cabotegravir with rilpivirine is not suitable (no HBV activity) unless vaccinated.');
      if (T('instir')) o.avoid.push('Past integrase resistance or failure: no two-drug or long-acting switch; specialist virtual clinic.');
      o.check = ['People can go back to their previous combination if the new one causes problems (BHIVA 2025).'];
      o.mon = ['Viral load about 1 month after the switch, then routine (practice point)', 'Long-acting injections: viral load every 2 months for the first 6–12 months, then every 4–6 months if no risk indicators'];
    }
    if (s === 'fail') {
      o.title = 'Viral load not suppressed';
      if (st.vl === 'blip') { o.when = ['A single result of 50–200 copies/mL with undetectable results before and after is a blip: usually no concern (BHIVA GPP).']; o.pick.push(['Continue', 'Continue the current regimen and recheck at the next routine visit.']); }
      else {
        o.tests = ['Repeat viral load within 2–4 weeks to confirm', 'Resistance test while still taking the failing regimen (attempt even at 50–200 copies/mL; BHIVA 1D)', 'Review adherence, missed doses, vomiting, food requirements and all other medicines including over the counter'];
        o.when = ['Any single viral load over 200 copies/mL should be investigated.'];
        if (T('adh')) o.check.push('Adherence support first: practical barriers, mental health, drugs and alcohol, side effects, pill burden.');
        if (T('ddi')) o.check.push('Check the Liverpool HIV checker: antacids and supplements with integrase inhibitors, PPIs with rilpivirine or atazanavir, inducers (rifampicin, anticonvulsants, St John’s wort).');
        if (st.res === 'none') o.pick.push(['No resistance', 'Fix adherence or interactions and continue the regimen if tolerated and free of interactions; otherwise switch to a high-barrier regimen (dolutegravir, bictegravir or boosted darunavir based).']);
        if (st.res === 'nnrti') o.pick.push(['NNRTI resistance', 'Do not switch to NNRTI-based ART (BHIVA GPP). Use a dolutegravir or boosted darunavir regimen with active (or recyclable) NRTIs.']);
        if (st.res === 'nrti') o.pick.push(['NRTI resistance', 'With no integrase or NNRTI resistance, tenofovir disoproxil and lamivudine/emtricitabine can be recycled with dolutegravir for: isolated M184V/I; K65R/N (or K70E/G) plus M184V/I; L74V with or without M184V/I; up to two TAMs plus M184V/I (BHIVA 2025).']);
        if (st.res === 'insti') o.pick.push(['Integrase resistance', 'Twice-daily ' + dl('dolutegravir', 'dolutegravir') + ' in a new regimen if raltegravir or elvitegravir resistance and at least one other fully active drug (BHIVA 1C). Specialist virtual clinic.']);
        if (st.res === 'multi') o.pick.push(['Multi-class resistance', 'Discuss at a multidisciplinary or expert virtual clinic. Build a regimen with at least two, preferably three, fully active drugs (BHIVA 1C); consider ' + dl('lenacapavir', 'lenacapavir') + ', ' + dl('fostemsavir', 'fostemsavir') + ', ' + dl('maraviroc', 'maraviroc') + ' (CCR5 only) and twice-daily dolutegravir.']);
        o.avoid.push('Do not stop ART and do not add a single new active drug to a failing regimen (BHIVA 1B, 1D).');
        if (HBV) o.avoid.push('Hepatitis B: keep tenofovir in any new regimen.');
        o.mon = ['Viral load 2–4 weeks after any change, then monthly until under 50'];
      }
    }
    if (s === 'preg') {
      o.title = 'Pregnancy (BHIVA 2025)';
      o.tests = ['Viral load and resistance test (including integrase) at booking or diagnosis', 'Hepatitis B and C, syphilis, CD4, U&E and LFTs', 'Viral load at 36 weeks decides the mode of delivery'];
      if (st.pstage === 'start') {
        o.pick.push(['First choice', dl('dolutegravir', 'dolutegravir') + ' 50 mg daily plus ' + dl('truvada', 'Truvada') + ' (emtricitabine/tenofovir disoproxil) if no renal or bone concerns (BHIVA 1A).']);
        if (T('bone')) o.pick.push(['Renal or bone concerns', dl('dolutegravir', 'dolutegravir') + ' plus ' + dl('descovy', 'Descovy') + ' (tenofovir alafenamide); discuss weight gain.']);
        o.pick.push(['Alternatives for specific situations', 'Rilpivirine, raltegravir, ritonavir-boosted darunavir or efavirenz based regimens. Bictegravir only if the benefits outweigh the risks.']);
      }
      if (st.pstage === 'on') {
        o.pick.push(['Continue current ART', 'Most people should continue their regimen (BHIVA 1B), with these exceptions.']);
        if (T('cobi')) o.avoid.push('Cobicistat should NOT be used as a booster in pregnancy: switch to ritonavir as soon as possible (levels fall in later pregnancy).');
        if (T('cabla')) o.avoid.push('Long-acting cabotegravir with rilpivirine: limited data. Consider switching to an oral three-drug regimen; if continued, dose every 4 weeks and consider levels.');
      }
      if (st.pstage === 'late') {
        o.when = ['Start immediately.'];
        o.pick.push(['Late presentation (over 28 weeks)', dl('dolutegravir', 'dolutegravir') + ' plus ' + dl('truvada', 'Truvada') + ' or ' + dl('descovy', 'Descovy') + ' (BHIVA 1A).']);
        if (T('liver')) o.pick.push(['Liver dysfunction', dl('raltegravir', 'raltegravir') + ' 400 mg twice daily in place of dolutegravir (BHIVA 1B).']);
        o.check.push('Detectable viral load at 36 weeks: optimise the regimen (it should include dolutegravir unless there is significant resistance) and consider a four-drug regimen, weekly viral loads and directly observed therapy.');
      }
      if (HBV) o.avoid.push('Hepatitis B: keep tenofovir with emtricitabine; continue after delivery.');
      var del = { lt50: 'Viral load under 50 at 36 weeks: support planned vaginal birth (VBAC can be offered).', mid: 'Viral load 50–399: planned caesarean section is recommended, weighing the trend, time on treatment, adherence and the person’s views.', hi: 'Viral load 400 or more: caesarean section, with IV zidovudine if over 1000.', unk: 'Mode of delivery depends on the viral load at about 36 weeks.' }[st.vl36];
      o.check.push(del);
      o.check.push('IV ' + dl('zidovudine', 'zidovudine') + ': before a planned caesarean (start 4 hours before) or through labour if viral load is over 1000, or untreated with unknown viral load in labour; consider at 50–1000.');
      o.mon = ['Infant post-exposure prophylaxis within 4 hours of birth: 2 weeks of zidovudine if low risk (all viral loads under 50 in the 10 weeks before delivery, ART for at least 10 weeks); otherwise nevirapine for 2 weeks with zidovudine and lamivudine for 4 weeks', 'Feeding: formula removes the risk; people with viral load under 50 who choose to breastfeed should be supported by the HIV team, with monthly viral loads (practice point) and stopping immediately if it rises to 50 or more'];
    }
    if (s === 'pep') {
      o.title = 'HIV post-exposure prophylaxis (UK PEP guideline 2021)';
      if (T('late')) { o.pick.push(['Not recommended', 'PEP is not recommended more than 72 hours after exposure. Arrange HIV testing (4th-generation test at 45 days) and consider PrEP.']); }
      else if (T('srcvl')) { o.pick.push(['PEP not recommended', 'The source is on effective treatment with an undetectable viral load: PEP is not recommended (U=U). Document the discussion.']); }
      else {
        o.when = ['Start as soon as possible, ideally within 24 hours and no later than 72 hours. Give the first dose before results are back.'];
        o.pick.push(['First line', dl('truvada', 'Truvada') + ' (tenofovir disoproxil 245 mg/emtricitabine 200 mg) once daily plus ' + dl('raltegravir', 'raltegravir') + ' 1200 mg once daily, for 28 days.']);
        if (T('preg')) o.pick.push(['Pregnancy', 'Same backbone with raltegravir 400 mg twice daily.']);
        if (T('ddi')) o.check.push('Interactions or renal impairment: discuss with the HIV or sexual health team and HIV pharmacy before choosing.');
        o.tests = ['Baseline HIV test (4th generation), hepatitis B and C, syphilis and STI screen, U&E, pregnancy test', 'Hepatitis B vaccine (with or without HBIG) if not immune, as in the needlestick guide', 'Follow-up HIV test at 45 days after exposure'];
        o.check.push('Raltegravir: separate from antacids and supplements with aluminium, magnesium or iron.');
      }
      o.mon = ['Offer PrEP after PEP if exposure risk continues: ' + pl('needlestick', 'needlestick and BBV exposure guide')];
    }
    if (s === 'prep') {
      o.title = 'HIV pre-exposure prophylaxis (BASHH/BHIVA 2025)';
      o.tests = ['HIV test (4th generation) at the start and every 3 months', 'eGFR and urine protein; hepatitis B status (and vaccinate if not immune); hepatitis C, syphilis and STI screen'];
      if (T('noral')) o.pick.push(['Long-acting injection', dl('cabotegravir', 'cabotegravir') + ' (Apretude) 600 mg IM at months 1 and 2, then every 2 months, for people who cannot have oral PrEP (NICE TA1106). Given in specialist sexual health clinics.']);
      else {
        o.pick.push(['Oral PrEP', dl('truvada', 'Truvada') + ' (generic tenofovir disoproxil/emtricitabine), or tenofovir alafenamide/emtricitabine where tenofovir disoproxil is unsuitable.']);
        o.pick.push(['Dosing', 'Daily, or event-based for anyone: 2:1:1 (2 tablets 2–24 hours before sex, then 1 at 24 and 48 hours) or 2:7. A double first dose gives protection after about 2 hours (2025 guideline).']);
      }
      if (T('renal')) o.avoid.push('eGFR under 60: tenofovir disoproxil PrEP needs specialist review; consider tenofovir alafenamide or injectable PrEP.');
      if (HBV) o.avoid.push('Hepatitis B: specialist review; stopping tenofovir PrEP can cause an HBV flare.');
      o.mon = ['Review every 3 months: HIV test, STI screen, adherence; renal function at least yearly, more often if risk factors (practice point)'];
    }
    o.check.unshift('Check every co-prescribed drug on the Liverpool HIV interactions checker, especially with ritonavir or cobicistat boosters.');
    return o;
  }

  function sec(title, items, cls) {
    if (!items.length) return '';
    return '<h4 class="vc-h">' + esc(title) + '</h4><ul class="is-list' + (cls ? ' ' + cls : '') + '">' + items.map(function (x) { return '<li>' + (typeof x === 'string' ? x : '<b>' + esc(x[0]) + ':</b> ' + x[1]) + '</li>'; }).join('') + '</ul>';
  }
  function txt(x) { var d = document.createElement('div'); d.innerHTML = typeof x === 'string' ? x : x[0] + ' ' + x[1]; return d.textContent.replace(/\s*\([^)]*\)/g, '').replace(/[:;,.](?=\s|$)/g, '').replace(/\s+/g, ' ').trim(); }
  function calc() {
    var o = plan(), out = host.querySelector('#hv-out');
    var h = '<div class="ie-result" data-tone="green"><p class="ie-eyebrow">Step 3: Plan</p><h3>' + esc(o.title) + '</h3></div>' +
      sec('Tests', o.tests) + sec('When', o.when) + sec('Regimen options', o.pick, 'hv-picks') + sec('Avoid or adjust', o.avoid, 'hv-avoid') + sec('Check', o.check) + sec('Monitoring and follow-up', o.mon) +
      '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button></div>';
    out.innerHTML = h;
    var L = [o.title.replace(/\s*\([^)]*\)/g, '')];
    [['Tests', o.tests], ['When', o.when], ['Options', o.pick], ['Avoid', o.avoid], ['Check', o.check], ['Follow up', o.mon]].forEach(function (p) { if (p[1].length) { L.push('', p[0]); p[1].forEach(function (x) { L.push(txt(x)); }); } });
    out.setAttribute('data-text', L.join('\n'));
  }
  function copy(btn) {
    var text = host.querySelector('#hv-out').getAttribute('data-text') || '';
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy for Epic'; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-s],button[data-egfr],button[data-geno],button[data-vl],button[data-res],button[data-pstage],button[data-vl36]');
    if (b) {
      ['s', 'egfr', 'geno', 'vl', 'res', 'pstage', 'vl36'].forEach(function (k) { if (b.hasAttribute('data-' + k)) { st[k] = b.getAttribute('data-' + k); if (k === 's') st.t = {}; } });
      var y = window.scrollY; draw(); window.scrollTo(0, y); return;
    }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
  });
  host.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-t'); if (k) { st.t[k] = e.target.checked; calc(); } });
  draw();
})();
