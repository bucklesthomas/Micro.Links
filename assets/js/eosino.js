/* Eosinophilia in returning travellers and migrants: investigation and initial management.
   Main source: UK guidelines for the investigation and management of eosinophilia in returning travellers and migrants
   (Thakker C, Warrell C, Barrett J, ... Checkley AM; British Infection Association. J Infect 2024;89:106328), which replaced
   Checkley et al. J Infect 2010. Follow-up FBC timing from the UKHSA migrant health guide eosinophilia algorithm.
   Items marked "Practice point" are not specific recommendations of the guideline. Nothing is stored. */
(function () {
  var host = document.getElementById('eos');
  if (!host) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var REG = [['wca', 'West or Central Africa'], ['esa', 'East or Southern Africa'], ['mena', 'North Africa or Middle East'], ['sa', 'South Asia'], ['sea', 'South-East Asia, China or Pacific'], ['lat', 'Latin America or Caribbean'], ['oth', 'Elsewhere only (e.g. Europe)']];
  var EXP = [['fw', 'Fresh water: swimming, wading, rafting'], ['bare', 'Walking barefoot, beaches, soil'], ['raw', 'Raw or undercooked meat, fish, snails or watercress'], ['pets', 'Dogs or cats, sandpits'], ['farm', 'Sheep farming, dogs fed offal'], ['imm', 'Steroids or immunosuppression planned']];
  var SYM = [['none', 'None (incidental finding)'], ['acute', 'Fever, urticaria or cough (acute)'], ['gi', 'Diarrhoea or abdominal pain'], ['ruq', 'Right upper quadrant pain or liver lesion'], ['haem', 'Haematuria or genital symptoms'], ['skin', 'Itchy rash, creeping tracks or swellings'], ['lung', 'Wheeze or lung infiltrates'], ['myo', 'Myalgia, periorbital oedema, raised CK'], ['neuro', 'Seizures, headache or meningitis'], ['eye', 'Eye symptoms']];
  var st = { who: 'trav', level: 'mod', organ: false, reg: {}, exp: {}, sym: {}, wk: '', preg: false };

  function chips(key, arr, multi) {
    return '<div class="opts wide">' + arr.map(function (x) {
      var on = multi ? !!st[key][x[0]] : st[key] === x[0];
      return '<button type="button" class="opt' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-' + key + '="' + x[0] + '"><span class="opt-text">' + esc(x[1]) + '</span></button>';
    }).join('') + '</div>';
  }
  function tog(id, label, on) { return '<label class="opt toggle"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span class="tick" aria-hidden="true"></span><span class="opt-text">' + esc(label) + '</span></label>'; }

  function form() {
    host.innerHTML =
      '<div class="ab-sec"><h4>Who</h4>' + chips('who', [['trav', 'Returning traveller'], ['mig', 'Migrant or long-term resident']]) + '</div>' +
      '<div class="ab-sec"><h4>Eosinophil count (×10⁹/L)</h4>' + chips('level', [['mild', '0.5 to 1.5'], ['mod', 'Over 1.5'], ['hi', 'Over 3']]) + '</div>' +
      '<div class="ab-sec"><h4>Where (tick all that apply)</h4>' + chips('reg', REG, true) + '</div>' +
      '<div class="ab-sec"><h4>Exposures</h4>' + chips('exp', EXP, true) + '</div>' +
      '<div class="ab-sec"><h4>Symptoms</h4>' + chips('sym', SYM, true) + '</div>' +
      '<div class="ab-sec"><div class="bp-inputs"><label>Weeks since last possible exposure (optional)<input type="number" id="eo-wk" min="0" max="2000" inputmode="numeric" value="' + esc(st.wk) + '"></label></div>' +
      '<div class="iep-list eo-tog">' + tog('eo-organ', 'Evidence of end-organ damage (heart, lungs or nervous system)', st.organ) + tog('eo-preg', 'Pregnant or could be pregnant', st.preg) + '</div></div>' +
      '<div id="eo-out" class="bp-result" aria-live="polite"></div>';
    calc();
  }

  function any(o) { for (var k in o) if (o[k]) return true; return false; }
  function calc() {
    var out = host.querySelector('#eo-out'), R = st.reg, E = st.exp, S = st.sym, h = '', T = [];
    var afr = R.wca || R.esa, wk = st.wk === '' ? null : +st.wk;
    function sec(title, items, note) {
      if (!items.length) return;
      h += '<h4 class="vc-h">' + esc(title) + '</h4><ul class="is-list">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (note ? '<p class="ab-note">' + esc(note) + '</p>' : '');
      T.push('', title + ':'); items.forEach(function (x) { T.push('- ' + x); });
    }

    // Urgency
    var urg = [];
    if (st.organ) urg.push('End-organ damage needs urgent medical assessment and consideration of emergency treatment: discuss now with infection and haematology.');
    if (S.neuro) urg.push('Neurological symptoms: brain imaging and lumbar puncture if safe; ask the laboratory to look for CSF eosinophils (usually > 10% in eosinophilic meningitis).');
    if (E.imm) urg.push('Before steroids or immunosuppression: send Strongyloides serology now. If critically ill or immunosuppression cannot wait, give empirical ivermectin (after excluding Loa loa if from Central or West Africa).');
    if (urg.length) { h += '<div class="ie-result" data-tone="red"><p class="ie-eyebrow">Act now</p><ul>' + urg.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; T.push('Urgent:'); urg.forEach(function (x) { T.push('- ' + x); }); }

    // Tests for everyone
    sec('Tests for everyone', [
      'Repeat FBC to confirm (eosinophilia is a count over 0.5 ×10⁹/L).',
      'Concentrated stool microscopy for ova, cysts and parasites (or stool PCR).',
      'Strongyloides serology: stool tests miss most infections.',
      'HIV test, as recommended by BHIVA.',
      'LFTs, renal function and urine dipstick (practice point).'
    ]);

    // Exposure-specific
    var reg = [];
    if (afr) reg.push('Africa: Schistosoma serology, plus terminal urine microscopy (a midday sample) for S. haematobium eggs.');
    if (afr && wk != null && wk < 8) reg.push('Exposure under 8 weeks ago: schistosome serology may still be negative (seroconversion usually 4–8 weeks, up to 22). Repeat it later if negative.');
    if (R.wca) reg.push('West or Central Africa: filarial serology, and a daytime blood film (10:00–14:00) for Loa loa. Exclude Loa loa before any ivermectin.');
    if (E.fw && !afr && (R.sea || R.lat || R.mena)) reg.push('Fresh water outside Africa: schistosomiasis is possible (S. japonicum and mekongi in Asia, S. mansoni in Brazil, Venezuela and the Caribbean, S. haematobium in the Middle East): send serology.');
    if (R.mena || E.farm) reg.push('Liver or lung cyst with sheep or dog exposure: ultrasound and Echinococcus serology (hydatid disease).');
    if (R.lat && st.who === 'mig') reg.push('Latin American migrant: Chagas disease does not cause eosinophilia, but consider screening serology (especially Bolivia, and in pregnancy) (practice point).');
    sec('Because of where they have been', reg);

    var sy = [];
    if (S.acute) sy.push('Fever, urticaria or cough weeks after fresh water: acute schistosomiasis (Katayama). Larval migration of Ascaris or hookworm (Löffler) is the other main cause.');
    if (S.gi) sy.push('Diarrhoea: stool PCR panel including Giardia, Cryptosporidium and Cyclospora; Cystoisospora also causes eosinophilia (especially in HIV).');
    if (S.ruq || (E.raw && R.sea)) sy.push('Liver: ultrasound or CT. Fasciola serology (watercress), Toxocara serology, Echinococcus serology; liver flukes (Clonorchis, Opisthorchis) after raw fish in East or South-East Asia.');
    if (S.haem) sy.push('Haematuria or genital symptoms: terminal urine microscopy and schistosome serology; refer to urology if persistent.');
    if (S.skin) sy.push('Skin: creeping tracks suggest cutaneous larva migrans (or larva currens in Strongyloides); migratory swellings suggest Loa loa or Gnathostoma; itchy papules suggest onchocerciasis.');
    if (S.lung) sy.push('Lung: chest X-ray, sputum for larvae. Very high counts with nocturnal wheeze from South Asia suggest tropical pulmonary eosinophilia (filarial serology). Paragonimus after raw crab or crayfish.');
    if (S.myo || st.level === 'hi' && E.raw) sy.push('Myalgia and periorbital oedema after undercooked pork or game: CK, ECG and Trichinella serology.');
    if (S.neuro) sy.push('Neurological: cysticercus serology and MRI (Taenia solium); Angiostrongylus (raw snails, slugs or prawns, Pacific and South-East Asia) and Gnathostoma (raw fish) cause eosinophilic meningitis.');
    if (S.eye || E.pets) sy.push('Dogs, cats or eye symptoms: Toxocara serology and ophthalmology review if vision is affected.');
    sec('Because of their symptoms or exposures', sy);

    // Treatment
    var tx = [];
    tx.push('Treat the specific infection when one is found: see the parasite pages on the organisms page.');
    if (!st.organ) {
      var emp = 'No cause found and no symptoms: empirical albendazole 400 mg plus ivermectin 200 micrograms/kg, both as single doses (expert opinion; over 2 years old).';
      if (R.wca) emp += ' Exclude Loa loa first.';
      if (st.preg) emp += ' In pregnancy, discuss with a specialist first (avoid albendazole; avoid pregnancy for 1 month after a course).';
      tx.push(emp);
    }
    if (afr && (E.fw || st.who === 'mig')) tx.push('Schistosomiasis confirmed (or strongly suspected with African fresh water exposure): praziquantel 40 mg/kg single dose; repeat at 8 weeks if treated in the acute phase.');
    tx.push('Albendazole and praziquantel are unlicensed in the UK. Ivermectin 3 mg tablets are licensed for strongyloidiasis, lymphatic filariasis and scabies only: involve pharmacy early.');
    sec('Treatment', tx);

    var fu = ['Repeat FBC about 3 months after treatment (UKHSA migrant health algorithm).',
      'Still raised after treatment, with no cause found: refer to a specialist tropical or infection centre.',
      'Over 1.5 ×10⁹/L for more than 3 months, infections excluded or treated: refer to haematology. Also think of drugs, atopy, eosinophilic granulomatosis with polyangiitis, adrenal insufficiency and haematological malignancy.'];
    if (st.level === 'hi') fu.unshift('Count over 3 ×10⁹/L: think of acute helminth infection (Katayama, Fasciola, Toxocara, Trichinella, tropical pulmonary eosinophilia) and non-infectious hypereosinophilia; check troponin and echo if any cardiac symptoms (practice point).');
    sec('Follow-up and when to refer', fu, 'Specialist advice 24 hours a day: Hospital for Tropical Diseases (London) and Liverpool School of Tropical Medicine.');

    h += '<div class="ie-actions"><button type="button" class="reset" data-copy>Copy for Epic</button></div>';
    var hdr = 'Eosinophilia workup (' + (st.who === 'trav' ? 'returning traveller' : 'migrant') + '): eosinophils ' + { mild: '0.5–1.5', mod: '> 1.5', hi: '> 3' }[st.level] + ' ×10⁹/L.';
    var rs = REG.filter(function (r) { return R[r[0]]; }).map(function (r) { return r[1]; });
    if (rs.length) hdr += ' Regions: ' + rs.join(', ') + '.';
    if (wk != null) hdr += ' Last exposure ' + wk + ' weeks ago.';
    T.unshift(hdr);
    T.push('', 'Per BIA UK eosinophilia guidelines 2024 (Micro.Links).');
    out.innerHTML = h;
    out.setAttribute('data-text', T.join('\n'));
  }

  function copy(btn) {
    var text = host.querySelector('#eo-out').getAttribute('data-text') || '';
    function done(ok) { btn.textContent = ok ? 'Copied' : 'Copy failed'; setTimeout(function () { btn.textContent = 'Copy for Epic'; }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(ok); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }

  host.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-who],button[data-level],button[data-reg],button[data-exp],button[data-sym]');
    if (b) {
      var key = ['who', 'level', 'reg', 'exp', 'sym'].filter(function (k) { return b.hasAttribute('data-' + k); })[0], v = b.getAttribute('data-' + key);
      if (key === 'who' || key === 'level') st[key] = v;
      else {
        st[key][v] = !st[key][v];
        if (key === 'sym' && v === 'none' && st.sym.none) st.sym = { none: true };
        else if (key === 'sym' && v !== 'none') st.sym.none = false;
        if (key === 'reg' && v === 'oth' && st.reg.oth) st.reg = { oth: true };
        else if (key === 'reg' && v !== 'oth') st.reg.oth = false;
      }
      var y = window.scrollY; form(); window.scrollTo(0, y);
      return;
    }
    if (e.target.closest('[data-copy]')) copy(e.target.closest('[data-copy]'));
  });
  host.addEventListener('change', function (e) {
    if (e.target.id === 'eo-organ') { st.organ = e.target.checked; calc(); }
    if (e.target.id === 'eo-preg') { st.preg = e.target.checked; calc(); }
  });
  host.addEventListener('input', function (e) { if (e.target.id === 'eo-wk') { st.wk = e.target.value.replace(/[^0-9]/g, ''); calc(); } });
  form();
})();
