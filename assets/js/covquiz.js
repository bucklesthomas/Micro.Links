/* Antibiotic coverage quiz: broad-brush coverage of every systemic antibiotic on the site.
   Each antibiotic appears once in random order; tick the groups it covers, submit, see the answer, move on.
   No going back and no skipping; a percentage score at the end. Answers are a deliberate simplification of the
   site's spectrum data: partial or minimal activity is counted as "no" unless the drug is used for that group in practice. */
(function () {
  var host = document.getElementById('covquiz');
  var A = window.ABX_DATA;
  if (!host || !A) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CATS = [['gp', 'Gram positive', 'Streptococci and/or staphylococci'], ['mrsa', 'MRSA', ''], ['gn', 'Gram negative', 'E. coli and other Enterobacterales'], ['psa', 'Pseudomonas', ''], ['atyp', 'Atypicals', 'Mycoplasma, Chlamydia, Legionella'], ['ana', 'Anaerobes', 'Including Bacteroides']];
  // key: covered groups (subset of gp mrsa gn psa atyp ana), and an optional teaching note
  var KEY = {
    'benzylpenicillin': ['gp', 'Streptococci, plus meningococcus and Clostridium perfringens. Not S. aureus (penicillinase) or Bacteroides.'],
    'phenoxymethylpenicillin': ['gp', 'Oral penicillin V: streptococcal sore throat and cellulitis.'],
    'amoxicillin': ['gp', 'Streptococci, E. faecalis and Listeria. Some H. influenzae and E. coli, but resistance is common, so counted as no Gram-negative cover. Not S. aureus.'],
    'flucloxacillin': ['gp', 'MSSA and streptococci. No MRSA.'],
    'co-amoxiclav': ['gp gn ana', 'Clavulanate adds S. aureus (MSSA), many Gram negatives and anaerobes. No Pseudomonas, no atypicals.'],
    'piperacillin-tazobactam': ['gp gn psa ana', 'Broad: Gram positives (not MRSA), Gram negatives including Pseudomonas, and anaerobes. Unreliable for ESBL bacteraemia.'],
    'temocillin': ['gn', 'Gram negatives only, stable to ESBL and AmpC. No Pseudomonas, Gram positives or anaerobes.'],
    'pivmecillinam': ['gn', 'Urinary Gram negatives, including many ESBL E. coli.'],
    'cefalexin': ['gp gn', 'First generation: streptococci, MSSA and urinary E. coli and Klebsiella.'],
    'cefazolin': ['gp gn', 'First generation: MSSA (excellent), streptococci and some Enterobacterales.'],
    'cefuroxime': ['gp gn', 'Second generation: Gram positives and common Gram negatives including H. influenzae.'],
    'ceftriaxone': ['gp gn', 'Third generation: streptococci (including pneumococcus) and Gram negatives. No Pseudomonas, enterococci, anaerobes or atypicals.'],
    'cefotaxime': ['gp gn', 'Same spectrum as ceftriaxone.'],
    'ceftazidime': ['gn psa', 'Antipseudomonal third generation with weak Gram-positive activity, so counted as no Gram-positive cover.'],
    'cefepime': ['gp gn psa', 'Fourth generation: Gram positives (not MRSA), Gram negatives and Pseudomonas; more stable to AmpC.'],
    'ceftaroline': ['gp mrsa gn', 'The anti-MRSA cephalosporin. No Pseudomonas.'],
    'ceftazidime-avibactam': ['gn psa', 'Reserve: ESBL, AmpC, KPC and OXA-48 producers and Pseudomonas. Not metallo-β-lactamases (add aztreonam).'],
    'ceftolozane-tazobactam': ['gn psa', 'Reserve: mainly for resistant Pseudomonas.'],
    'cefiderocol': ['gn psa', 'Reserve siderophore cephalosporin: resistant Gram negatives including metallo-β-lactamases, Acinetobacter and Stenotrophomonas.'],
    'meropenem': ['gp gn psa ana', 'Broadest β-lactam: Gram positives (not MRSA or E. faecium), Gram negatives including ESBL, Pseudomonas and anaerobes.'],
    'ertapenem': ['gp gn ana', 'Like meropenem but no Pseudomonas, Acinetobacter or enterococci.'],
    'aztreonam': ['gn psa', 'Monobactam: Gram negatives only, including Pseudomonas. Safe in most penicillin allergy.'],
    'gentamicin': ['gn psa', 'Gram negatives and Pseudomonas. Gram-positive use is only synergy (e.g. endocarditis), so counted as no.'],
    'amikacin': ['gn psa', 'Gram negatives, Pseudomonas, and some mycobacteria.'],
    'tobramycin': ['gn psa', 'Gram negatives; the most active aminoglycoside against Pseudomonas.'],
    'vancomycin-iv': ['gp mrsa', 'Gram positives only, including MRSA and C. difficile (oral). No Gram negatives.'],
    'teicoplanin': ['gp mrsa', 'Glycopeptide like vancomycin: Gram positives including MRSA.'],
    'daptomycin': ['gp mrsa', 'Gram positives including MRSA and VRE. Not for pneumonia (inactivated by surfactant).'],
    'linezolid': ['gp mrsa', 'Gram positives including MRSA and VRE.'],
    'clarithromycin': ['gp atyp', 'Streptococci (resistance common) and atypicals; H. influenzae weakly.'],
    'azithromycin': ['gp atyp', 'Atypicals, streptococci (resistance common); also Chlamydia trachomatis and some enteric pathogens.'],
    'erythromycin': ['gp atyp', 'The original macrolide: streptococci and atypicals.'],
    'clindamycin': ['gp mrsa ana', 'Streptococci, S. aureus (including many MRSA, if susceptible) and anaerobes; toxin suppression. High C. difficile risk.'],
    'doxycycline': ['gp mrsa atyp', 'Streptococci (variable), MRSA (if susceptible) and atypicals. Gram-negative activity is unreliable, so counted as no.'],
    'tigecycline': ['gp mrsa gn atyp ana', 'Very broad, including MRSA, VRE, ESBL and anaerobes. The notable gap is Pseudomonas (and Proteus). Low blood levels.'],
    'ciprofloxacin': ['gn psa atyp', 'Gram negatives including Pseudomonas, and atypicals. Weak against streptococci, so counted as no Gram-positive cover.'],
    'levofloxacin': ['gp gn psa atyp', 'Respiratory quinolone: pneumococcus, Gram negatives, Pseudomonas and atypicals.'],
    'moxifloxacin': ['gp gn atyp ana', 'Respiratory quinolone with some anaerobic activity. No Pseudomonas.'],
    'trimethoprim': ['gn', 'Urinary Gram negatives (resistance common).'],
    'co-trimoxazole': ['gp mrsa gn', 'S. aureus including MRSA, many Gram negatives, plus Stenotrophomonas, Pneumocystis, Nocardia and Listeria. Weak against Streptococcus pyogenes.'],
    'nitrofurantoin': ['gn', 'Lower urinary tract only: E. coli and many ESBL E. coli (also E. faecalis). No Proteus or Pseudomonas.'],
    'fosfomycin': ['gn', 'Lower urinary tract E. coli including ESBL (also E. faecalis).'],
    'metronidazole': ['ana', 'Anaerobes only (plus C. difficile, Giardia, Trichomonas, Entamoeba). No aerobic bacteria at all.'],
    'colistin': ['gn psa', 'Reserve polymyxin: multidrug-resistant Gram negatives and Pseudomonas. No Proteus, Serratia or Gram positives.'],
    'fusidic-acid': ['gp mrsa', 'Staphylococci including MRSA; always combine for systemic infection (resistance). Weak against streptococci.'],
    'chloramphenicol': ['gp gn atyp ana', 'Very broad (including anaerobes and atypicals) but rarely used systemically because of marrow toxicity. No Pseudomonas or MRSA.']
  };
  var SKIP = { 'vancomycin-oral': 1, 'fidaxomicin': 1, 'rifampicin': 1 };
  // Memory hooks shown when a box is answered wrongly
  var TIPS = {
    gp: 'Nearly every β-lactam covers streptococci. The Gram-negative-only drugs are aminoglycosides, aztreonam, temocillin, ceftazidime and the newer β-lactamase inhibitor combinations, colistin, the urinary agents and ciprofloxacin (weak against streptococci).',
    mrsa: 'No β-lactam covers MRSA except ceftaroline. Think glycopeptides (vancomycin, teicoplanin), daptomycin, linezolid and tigecycline; orally, doxycycline, co-trimoxazole, clindamycin and fusidic acid if susceptible.',
    gn: 'Drugs built for Gram positives miss Gram negatives: glycopeptides, daptomycin, linezolid, macrolides, clindamycin, fusidic acid, plain penicillins and flucloxacillin. Gram negatives have an outer membrane that big molecules like vancomycin cannot cross.',
    psa: 'Learn the antipseudomonal list: piperacillin-tazobactam, ceftazidime, cefepime, meropenem (not ertapenem), aztreonam, aminoglycosides, ciprofloxacin and levofloxacin (not moxifloxacin), colistin, and the reserve cephalosporins. Ceftriaxone, co-amoxiclav and ertapenem do not.',
    atyp: 'Atypicals have no proper cell wall (Mycoplasma) or live inside cells (Chlamydia, Legionella), so β-lactams and glycopeptides never work. Think macrolides, doxycycline and quinolones (plus tigecycline and chloramphenicol).',
    ana: 'Anaerobe cover: metronidazole, clindamycin, β-lactamase inhibitor combinations (co-amoxiclav, piperacillin-tazobactam), carbapenems, plus tigecycline, moxifloxacin and chloramphenicol. Aminoglycosides need oxygen to enter cells, so they never work; ceftriaxone and penicillin miss Bacteroides.'
  };
  function coverers(c) { return POOL.filter(function (d) { return KEY[d.id][0].split(' ').indexOf(c) !== -1; }).map(function (d) { return d.name; }).join(', '); }

  // High score kept on this device only (localStorage); fails silently where storage is unavailable
  var HS = 'mc-covquiz-best-v2'; // v2: each antibiotic scored right or wrong
  function getBest() { try { var v = JSON.parse(localStorage.getItem(HS) || 'null'); return v && typeof v.pct === 'number' ? v : null; } catch (e) { return null; } }
  function setBest(v) { try { localStorage.setItem(HS, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function bestLine(b) { return b ? 'Your best on this device: <b>' + b.pct + '%</b> (' + b.perfect + ' of ' + b.n + ', ' + esc(b.date) + ')' : 'No high score on this device yet.'; }
  var POOL = A.drugs.filter(function (d) { return KEY[d.id] && !SKIP[d.id]; });
  var st;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function reset() { st = { order: shuffle(POOL), i: 0, pick: {}, done: false, boxes: 0, boxRight: 0, perfect: 0, misses: [], started: false }; }
  function key(d) { var k = {}; KEY[d.id][0].split(' ').forEach(function (c) { k[c] = 1; }); return k; }

  function intro() {
    host.innerHTML = '<div class="cq-intro"><p>You will see each of the <b>' + POOL.length + ' antibiotics</b> on this site once, in random order. Tick every group it covers, then check your answer. Each antibiotic scores 1 point only if every box is right. You cannot go back or skip, and you get a percentage score at the end.</p>' +
      '<ul class="cq-legend">' + CATS.map(function (c) { return '<li><b>' + esc(c[1]) + '</b>' + (c[2] ? ' <span>' + esc(c[2]) + '</span>' : '') + '</li>'; }).join('') + '</ul>' +
      '<p class="ab-note">Broad brush strokes only: minimal or unreliable activity counts as no cover. Oral vancomycin, fidaxomicin and rifampicin are not included.</p>' +
      '<p class="cq-best">' + bestLine(getBest()) + '</p>' +
      '<button type="button" class="cq-btn" data-start>Start the quiz</button></div>';
  }
  function q() {
    var d = st.order[st.i], k = key(d), ans = st.done;
    var h = '<div class="cq-top"><span>Antibiotic ' + (st.i + 1) + ' of ' + st.order.length + '</span><span>Score so far ' + st.perfect + ' of ' + st.i + '</span></div>' +
      '<div class="cq-bar"><i style="width:' + Math.round(100 * st.i / st.order.length) + '%"></i></div>' +
      '<p class="ir-eyebrow">' + esc(d.cls) + '</p><h3 class="cq-drug">' + esc(d.name) + '</h3><p class="ab-note">' + esc(d.routes) + '</p>' +
      '<div class="cq-grid">' + CATS.map(function (c) {
        var on = !!st.pick[c[0]], cls = 'cq-box' + (on ? ' on' : '');
        if (ans) cls += k[c[0]] ? (on ? ' ok' : ' miss') : (on ? ' wrong' : ' right-no');
        var mark = !ans ? '' : k[c[0]] ? (on ? '✓ Covered' : '✗ Covered, you missed it') : (on ? '✗ Not covered' : '✓ Not covered');
        return '<button type="button" class="' + cls + '" data-c="' + c[0] + '" aria-pressed="' + on + '"' + (ans ? ' disabled' : '') + '><span class="cq-name">' + esc(c[1]) + '</span>' + (ans ? '<span class="cq-mark">' + mark + '</span>' : '') + '</button>';
      }).join('') + '</div>';
    if (ans) {
      var right = CATS.filter(function (c) { return !!st.pick[c[0]] === !!k[c[0]]; }).length;
      h += '<div class="ie-result" data-tone="' + (right === 6 ? 'green' : 'red') + '"><p class="ie-eyebrow">' + (right === 6 ? 'Correct: 1 point' : 'Incorrect: 0 points') + '</p><p>' + esc(KEY[d.id][1]) + '</p></div>' + tips(d, k) +
        '<button type="button" class="cq-btn" data-next>' + (st.i + 1 < st.order.length ? 'Next antibiotic' : 'See my score') + '</button>';
    } else h += '<button type="button" class="cq-btn" data-check>Check answer</button>';
    host.innerHTML = h;
  }
  function tips(d, k) {
    var wrong = CATS.filter(function (c) { return !!st.pick[c[0]] !== !!k[c[0]]; });
    if (!wrong.length) return '';
    return '<div class="cq-tips"><h4 class="vc-h">Tips</h4>' + wrong.map(function (c) {
      var said = st.pick[c[0]] ? 'You ticked ' + c[1] + ', but ' + d.name + ' does not cover it.' : d.name + ' does cover ' + c[1] + '.';
      return '<details class="tp-dp cq-tip"><summary><span><b>' + esc(c[1]) + ':</b> ' + esc(said) + '</span></summary><div class="cq-tip-b"><p>' + esc(TIPS[c[0]]) + '</p><p class="ab-note">On this quiz, ' + esc(c[1]) + ' is covered by: ' + esc(coverers(c[0])) + '.</p></div></details>';
    }).join('') + '</div>';
  }
  function end() {
    var pct = Math.round(100 * st.perfect / st.order.length), prev = getBest();
    var isBest = !prev || pct > prev.pct;
    var d = new Date(), date = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
    if (isBest) setBest({ pct: pct, perfect: st.perfect, n: st.order.length, date: date });
    var h = '<div class="ie-result" data-tone="' + (pct >= 85 ? 'green' : pct >= 65 ? 'amber' : 'red') + '"><p class="ie-eyebrow">' + (isBest ? (prev ? 'New high score' : 'Final score (your first high score)') : 'Final score') + '</p><h3 class="cq-score">' + pct + '%</h3><p>' + st.perfect + ' of ' + st.order.length + ' antibiotics correct.</p>' +
      (!isBest && prev ? '<p>' + bestLine(prev) + '</p>' : isBest && prev ? '<p>Previous best: ' + prev.pct + '% (' + esc(prev.date) + ').</p>' : '') + '</div>';
    if (st.misses.length) h += '<h4 class="vc-h">Worth another look</h4><ul class="is-list cq-miss">' + st.misses.map(function (m) { return '<li><b>' + esc(m[0]) + '</b>: covers ' + esc(m[1]) + '</li>'; }).join('') + '</ul>';
    h += '<button type="button" class="cq-btn" data-start>Try again (new order)</button>' + (getBest() ? ' <button type="button" class="cq-btn cq-ghost" data-clearbest>Reset high score</button>' : '');
    host.innerHTML = h;
  }
  host.addEventListener('click', function (e) {
    if (e.target.closest('[data-clearbest]')) { try { localStorage.removeItem(HS); } catch (x) {} e.target.closest('[data-clearbest]').remove(); return; }
    if (e.target.closest('[data-start]')) { reset(); st.started = true; q(); host.scrollIntoView({ block: 'start' }); return; }
    var b = e.target.closest('[data-c]');
    if (b && !st.done) { var c = b.getAttribute('data-c'); st.pick[c] = !st.pick[c]; b.classList.toggle('on', st.pick[c]); b.setAttribute('aria-pressed', st.pick[c]); return; }
    if (e.target.closest('[data-check]')) {
      var d = st.order[st.i], k = key(d), right = 0;
      CATS.forEach(function (c) { if (!!st.pick[c[0]] === !!k[c[0]]) right++; });
      st.boxes += 6; st.boxRight += right; if (right === 6) st.perfect++;
      else st.misses.push([d.name, CATS.filter(function (c) { return k[c[0]]; }).map(function (c) { return c[1]; }).join(', ') || 'none of these']);
      st.done = true; q(); return;
    }
    if (e.target.closest('[data-next]')) {
      st.i++; st.pick = {}; st.done = false;
      if (st.i >= st.order.length) end(); else q();
      host.scrollIntoView({ block: 'start' });
    }
  });
  // Warn before leaving mid-quiz (site pages only)
  window.addEventListener('beforeunload', function (e) { if (st && st.started && st.i < st.order.length && !document.getElementById('view-links')) { e.preventDefault(); e.returnValue = ''; } });
  reset(); intro();
})();
