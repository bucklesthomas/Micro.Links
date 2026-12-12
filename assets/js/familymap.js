/* Bacterial family map: an interactive tree of the bacteria on this site, by phylum, family and genus.
   Tap a branch to fold or unfold it, search to highlight, and tap an organism for a summary and a link to its page.
   Names follow current nomenclature (LPSN); older phylum names are shown alongside. */
(function () {
  var hosts = document.querySelectorAll('[data-fam]');
  if (!hosts.length) { var h0 = document.getElementById('fam'); if (h0) hosts = [h0]; }
  if (!hosts.length) return;
  // The organism data may load after this script (single-file build): wait for it
  var tries = 0;
  var needTrees = Array.prototype.some.call(hosts, function (h) { var k = h.getAttribute('data-fam'); return k && k !== 'bacteria'; });
  (function boot() { if ((window.ORG_DATA && (window.FAM_TREES || !needTrees)) || tries++ > 100) Array.prototype.forEach.call(hosts, init); else setTimeout(boot, 30); })();
  function init(host) {
  var kind = host.getAttribute('data-fam') || 'bacteria';
  var O = window.ORG_DATA;
  var base = host.getAttribute('data-base') || '';
  var hashMode = host.hasAttribute('data-hash');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function url(u) { if (hashMode) { var m = /^\/([^/]+)\/(#.*)?$/.exec(u); return m ? (m[2] || '#' + m[1]) : u; } return base + u; }
  var ORG = {}; if (O) O.orgs.forEach(function (o) { ORG[o.id] = o; });

  // [phylum, older name, colour key, [[family, [[genus, [leaf, ...]]]]]]
  // leaf: [organism id, gram] for organisms with a page here, or [name, gram, note, former name] for others.
  // gram: p positive, n negative, x no cell wall, a acid-fast
  function L(n, g, note, syn) { return [n, g, note, syn || '']; }
  var TREE = [
    ['Bacillota', 'Firmicutes', 'b', [
      ['Staphylococcaceae', [['Staphylococcus', [['staphylococcus-aureus-mssa', 'p'], ['mrsa', 'p'], ['staphylococcus-lugdunensis', 'p'], ['coagulase-negative-staphylococci', 'p'],
        L('Staphylococcus argenteus', 'p', 'Close relative of S. aureus, often misidentified as it; causes the same range of infections.'),
        L('Staphylococcus capitis', 'p', 'Coagulase-negative. Neonatal unit bloodstream infection (the NRCS-A clone) and prosthetic valve infection.'),
        L('Staphylococcus epidermidis', 'p', 'The commonest coagulase-negative staphylococcus: line, prosthetic joint and device infection, and blood culture contamination.'),
        L('Staphylococcus haemolyticus', 'p', 'Coagulase-negative, often multiresistant; line and device infections in the immunocompromised.'),
        L('Staphylococcus hominis', 'p', 'Coagulase-negative skin commensal; usually a contaminant, occasionally line infection.'),
        L('Staphylococcus pseudintermedius', 'p', 'Coagulase-positive canine staphylococcus: dog bites and ear infections in owners; can be methicillin-resistant (MRSP).'),
        L('Staphylococcus saprophyticus', 'p', 'Coagulase-negative, novobiocin-resistant. Second commonest cause of cystitis in young women.'),
        L('Staphylococcus schleiferi', 'p', 'Animal-associated (dogs); wound, device and bloodstream infection.')]]]],
      ['Gemellaceae', [['Gemella', [L('Gemella morbillorum', 'p', 'Oral commensal: endocarditis and brain abscess. Can look Gram-variable.')]]]],
      ['Bacillaceae', [['Bacillus', [
        L('Bacillus anthracis', 'p', 'Anthrax: cutaneous, inhalational, gastrointestinal and injection anthrax (heroin users). Notifiable; HG3.'),
        L('Bacillus cereus', 'p', 'Food poisoning (reheated rice: emetic and diarrhoeal types); line infection, eye infection after trauma. Often a contaminant.')]]]],
      ['Listeriaceae', [['Listeria', [['listeria-monocytogenes', 'p']]]]],
      ['Streptococcaceae', [['Streptococcus', [['streptococcus-pyogenes-group-a', 'p'], ['streptococcus-agalactiae-group-b', 'p'], ['streptococcus-pneumoniae', 'p'], ['streptococcus-anginosus-group', 'p'], ['viridans-group-streptococci', 'p'],
        L('Streptococcus constellatus', 'p', 'Anginosus (milleri) group: abscesses (lung, liver, brain) and empyema.'),
        L('Streptococcus dysgalactiae', 'p', 'Lancefield groups C and G (subsp. equisimilis): cellulitis, bacteraemia and toxic shock like group A, especially in older people.'),
        L('Streptococcus equi subsp. zooepidemicus', 'p', 'Group C, from horses and unpasteurised milk: bacteraemia, meningitis, glomerulonephritis.'),
        L('Streptococcus gallolyticus', 'p', 'Bovis group (formerly S. bovis biotype I): endocarditis; look for colorectal cancer.', 'Streptococcus bovis'),
        L('Streptococcus infantarius', 'p', 'Bovis group: bacteraemia and endocarditis, linked to biliary and colonic disease.'),
        L('Streptococcus intermedius', 'p', 'Anginosus (milleri) group: brain and liver abscess.'),
        L('Streptococcus mitis/oralis', 'p', 'Mitis group viridans streptococci: endocarditis and neutropenic bacteraemia; penicillin resistance more common.'),
        L('Streptococcus mutans', 'p', 'Mutans group: dental caries; endocarditis.'),
        L('Streptococcus salivarius', 'p', 'Salivarius group: bacteraemia, and meningitis after lumbar puncture or spinal anaesthesia.'),
        L('Streptococcus sanguinis', 'p', 'Sanguinis group viridans streptococcus: a classic cause of native valve endocarditis.'),
        L('Streptococcus suis', 'p', 'From pigs: meningitis with deafness, sepsis. Occupational (pig farmers, butchers).')]],
        ['Lactococcus', [L('Lactococcus garvieae', 'p', 'From fish and dairy: rare endocarditis, often misidentified as an enterococcus.')]]]],
      ['Enterococcaceae', [['Enterococcus', [['enterococcus-faecalis', 'p'], ['enterococcus-faecium-including-vre', 'p'],
        L('Enterococcus avium', 'p', 'Uncommon: bacteraemia from abdominal sources.'),
        L('Enterococcus casseliflavus', 'p', 'Motile, yellow-pigmented; intrinsic low-level vancomycin resistance (vanC).'),
        L('Enterococcus gallinarum', 'p', 'Motile; intrinsic low-level vancomycin resistance (vanC). Not managed as VRE for infection control in most UK trusts.')]]]],
      ['Aerococcaceae', [['Aerococcus', [L('Aerococcus urinae', 'p', 'UTI in older men; bacteraemia and endocarditis. Grows in clusters, can be mistaken for staphylococci.')]],
        ['Abiotrophia', [L('Abiotrophia defectiva', 'p', 'Nutritionally variant streptococcus: culture-negative or slow-growing endocarditis; treat like enterococcal IE.')]]]],
      ['Carnobacteriaceae', [['Granulicatella', [L('Granulicatella adiacens', 'p', 'Nutritionally variant streptococcus: endocarditis with high relapse rates.')]]]],
      ['Lactobacillaceae', [['Lacticaseibacillus', [L('Lacticaseibacillus rhamnosus', 'p', 'Probiotic species: bacteraemia and endocarditis, mostly in the very unwell. Vancomycin-resistant.', 'Lactobacillus rhamnosus')]],
        ['Leuconostoc', [L('Leuconostoc species', 'p', 'Intrinsically vancomycin-resistant Gram-positive cocci: line infection in the immunocompromised.')]]]],
      ['Erysipelotrichaceae', [['Erysipelothrix', [L('Erysipelothrix rhusiopathiae', 'p', 'Erysipeloid of fish and meat handlers; rarely endocarditis. Vancomycin-resistant.')]]]],
      ['Clostridiaceae', [['Clostridium', [['clostridium-perfringens-and-other-clostridia', 'p'],
        L('Clostridium botulinum', 'p', 'Botulism: food-borne, wound (injecting drug use) and infant. Notifiable; antitoxin from UKHSA.'),
        L('Clostridium septicum', 'p', 'Spontaneous gas gangrene and bacteraemia: look for colorectal cancer or neutropenia.'),
        L('Clostridium tetani', 'p', 'Tetanus, from wounds contaminated with soil. Notifiable.')]]]],
      ['Peptostreptococcaceae', [['Clostridioides', [['clostridioides-difficile', 'p']]],
        ['Paraclostridium', [L('Paraclostridium sordellii', 'p', 'Toxic shock after childbirth, abortion and in people who inject drugs; often no fever.', 'Clostridium sordellii')]],
        ['Peptostreptococcus', [L('Peptostreptococcus anaerobius', 'p', 'Anaerobic Gram-positive coccus: mixed abscesses and pleural infection.')]]]],
      ['Peptoniphilaceae', [['Finegoldia', [L('Finegoldia magna', 'p', 'Anaerobic coccus: prosthetic joint, diabetic foot and soft tissue infections.', 'Peptostreptococcus magnus')]],
        ['Parvimonas', [L('Parvimonas micra', 'p', 'Oral anaerobe: dental, lung and spinal infections; bacteraemia linked to colorectal cancer.', 'Peptostreptococcus micros')]]]],
      ['Veillonellaceae', [['Veillonella', [L('Veillonella parvula', 'n', 'Gram-negative member of the Bacillota (it has an outer membrane): oral anaerobe in mixed infections.')]]]]]],
    ['Actinomycetota', 'Actinobacteria', 't', [
      ['Mycobacteriaceae', [['Mycobacterium', [
        L('Mycobacterium tuberculosis complex', 'a', 'Tuberculosis. The complex includes M. bovis (unpasteurised milk; pyrazinamide-resistant) and M. africanum.'),
        L('Mycobacterium avium complex', 'a', 'Non-tuberculous: lung disease in bronchiectasis and COPD, lymphadenitis in children, disseminated in advanced HIV.'),
        L('Mycobacterium chimaera', 'a', 'Part of the avium complex: delayed prosthetic valve and graft infection from contaminated heater-cooler units.'),
        L('Mycobacterium kansasii', 'a', 'Non-tuberculous: TB-like cavitating lung disease; usually rifampicin-sensitive.'),
        L('Mycobacterium leprae', 'a', 'Leprosy (Hansen disease): skin and peripheral nerves. Cannot be cultured.'),
        L('Mycobacterium marinum', 'a', 'Fish tank granuloma: nodules along the hand and forearm.'),
        L('Mycobacterium ulcerans', 'a', 'Buruli ulcer (Africa, Australia).'),
        L('Mycobacterium xenopi', 'a', 'Non-tuberculous: lung disease in COPD; hot water systems.')]],
        ['Mycobacteroides', [L('Mycobacteroides abscessus', 'a', 'Rapid grower: lung infection in cystic fibrosis and bronchiectasis, skin infection after cosmetic surgery. Highly resistant.', 'Mycobacterium abscessus'),
          L('Mycobacteroides chelonae', 'a', 'Rapid grower: skin, soft tissue and eye infection.', 'Mycobacterium chelonae')]],
        ['Mycolicibacterium', [L('Mycolicibacterium fortuitum', 'a', 'Rapid grower: wound, surgical site and line infection.', 'Mycobacterium fortuitum')]]]],
      ['Nocardiaceae', [['Nocardia', [L('Nocardia species', 'p', 'Branching, weakly acid-fast: lung, brain and skin infection in the immunocompromised. Co-trimoxazole based treatment.')]]]],
      ['Corynebacteriaceae', [['Corynebacterium', [
        L('Corynebacterium diphtheriae', 'p', 'Diphtheria (toxigenic strains), and cutaneous diphtheria in travellers and asylum seekers. Notifiable.'),
        L('Corynebacterium jeikeium', 'p', 'Multiresistant: line infection and endocarditis in the immunocompromised. Vancomycin.'),
        L('Corynebacterium striatum', 'p', 'Multiresistant: device, wound and line infection; often a contaminant.'),
        L('Corynebacterium ulcerans', 'p', 'Toxigenic strains cause diphtheria; from cats, dogs and unpasteurised milk.'),
        L('Corynebacterium urealyticum', 'p', 'Encrusted cystitis and pyelitis with alkaline urine.')]]]],
      ['Propionibacteriaceae', [['Cutibacterium', [L('Cutibacterium acnes', 'p', 'Skin anaerobe: late shoulder prosthetic joint infection and shunt infection; prolonged culture needed.', 'Propionibacterium acnes')]]]],
      ['Actinomycetaceae', [['Actinomyces', [L('Actinomyces israelii', 'p', 'Actinomycosis: cervicofacial, thoracic, abdominal and pelvic (IUCD) disease with sulphur granules. Long courses of penicillin.')]],
        ['Schaalia', [L('Schaalia odontolytica', 'p', 'Oral actinomycete: actinomycosis and abscesses.', 'Actinomyces odontolyticus')]]]],
      ['Bifidobacteriaceae', [['Gardnerella', [L('Gardnerella vaginalis', 'p', 'Bacterial vaginosis (clue cells). Gram-variable.')]]]]]],
    ['Pseudomonadota', 'Proteobacteria', 'r', [
      ['Enterobacteriaceae', [['Citrobacter', [['citrobacter-freundii', 'n'],
          L('Citrobacter koseri', 'n', 'Neonatal meningitis with brain abscess; UTI in adults. No inducible AmpC.', 'Citrobacter diversus')]],
        ['Cronobacter', [L('Cronobacter sakazakii', 'n', 'Neonatal meningitis and necrotising enterocolitis from powdered infant formula.', 'Enterobacter sakazakii')]],
        ['Enterobacter', [['enterobacter-cloacae-complex', 'n'],
          L('Enterobacter hormaechei', 'n', 'The commonest species in the cloacae complex; inducible AmpC, and a frequent carbapenemase host.')]],
        ['Escherichia', [['escherichia-coli', 'n']]],
        ['Klebsiella', [['klebsiella-pneumoniae', 'n'], ['klebsiella-aerogenes', 'n'],
          L('Klebsiella oxytoca', 'n', 'UTI, bacteraemia and antibiotic-associated haemorrhagic colitis. K1 (OXY) beta-lactamase.'),
          L('Klebsiella quasipneumoniae', 'n', 'Part of the K. pneumoniae complex; usually reported as K. pneumoniae.'),
          L('Klebsiella variicola', 'n', 'Part of the K. pneumoniae complex; bacteraemia with higher mortality in some series.')]],
        ['Raoultella', [L('Raoultella ornithinolytica', 'n', 'Close to Klebsiella: biliary, urinary and line infections; histamine fish poisoning.', 'Klebsiella ornithinolytica'),
          L('Raoultella planticola', 'n', 'Close to Klebsiella: biliary and urinary infection.', 'Klebsiella planticola')]],
        ['Salmonella', [['salmonella-non-typhoidal', 'n'], ['salmonella-typhi-and-paratyphi', 'n']]],
        ['Shigella', [L('Shigella flexneri', 'n', 'Dysentery; outbreaks in men who have sex with men, often multiresistant. Notifiable.'),
          L('Shigella sonnei', 'n', 'Commonest UK Shigella: dysentery, nursery and travel outbreaks; increasingly ESBL. Genetically part of E. coli.')]]]],
      ['Erwiniaceae', [['Pantoea', [L('Pantoea agglomerans', 'n', 'Plant-associated: penetrating thorn injuries, septic arthritis, contaminated infusions.', 'Enterobacter agglomerans')]]]],
      ['Hafniaceae', [['Edwardsiella', [L('Edwardsiella tarda', 'n', 'From fish and reptiles: gastroenteritis and wound infection; bacteraemia in liver disease.')]],
        ['Hafnia', [L('Hafnia alvei', 'n', 'Occasional opportunist; inducible AmpC.')]]]],
      ['Morganellaceae', [['Morganella, Providencia', [['morganella-and-providencia', 'n']]],
        ['Proteus', [['proteus-mirabilis', 'n'], L('Proteus vulgaris', 'n', 'Indole-positive Proteus: UTI and wounds. Chromosomal cefuroximase, so cefuroxime-resistant.')]]]],
      ['Yersiniaceae', [['Serratia', [['serratia-marcescens', 'n']]],
        ['Yersinia', [L('Yersinia enterocolitica', 'n', 'Enterocolitis and mesenteric adenitis mimicking appendicitis; reactive arthritis; transfusion sepsis. Iron overload is a risk.'),
          L('Yersinia pestis', 'n', 'Plague (bubonic, pneumonic). HG3, notifiable.'),
          L('Yersinia pseudotuberculosis', 'n', 'Mesenteric adenitis; Far East scarlet-like fever.')]]]],
      ['Aeromonadaceae', [['Aeromonas', [L('Aeromonas hydrophila', 'n', 'Fresh water: wound infection after injury in water, medicinal leech infection, gastroenteritis. Inducible beta-lactamases.')]]]],
      ['Vibrionaceae', [['Vibrio', [L('Vibrio cholerae', 'n', 'Cholera: profuse watery diarrhoea. O1 and O139 are toxigenic. Notifiable.'),
        L('Vibrio parahaemolyticus', 'n', 'Seafood-associated gastroenteritis.'),
        L('Vibrio vulnificus', 'n', 'Warm sea water and raw oysters: necrotising wound infection and sepsis, especially in liver disease.')]]]],
      ['Pseudomonadaceae', [['Pseudomonas', [['pseudomonas-aeruginosa', 'n'], L('Pseudomonas putida', 'n', 'Environmental: line infection and contaminated fluids.')]]]],
      ['Moraxellaceae', [['Acinetobacter', [['acinetobacter-baumannii', 'n'], L('Acinetobacter lwoffii', 'n', 'Skin commensal; usually a contaminant or line infection.')]], ['Moraxella', [['moraxella-catarrhalis', 'n']]]]],
      ['Lysobacteraceae', [['Stenotrophomonas', [['stenotrophomonas-maltophilia', 'n']]]]],
      ['Pasteurellaceae', [['Aggregatibacter', [L('Aggregatibacter actinomycetemcomitans', 'n', 'HACEK: endocarditis; periodontitis.', 'Actinobacillus actinomycetemcomitans'),
          L('Aggregatibacter aphrophilus', 'n', 'HACEK: endocarditis and brain abscess.', 'Haemophilus aphrophilus')]],
        ['Haemophilus', [['haemophilus-influenzae', 'n'], L('Haemophilus ducreyi', 'n', 'Chancroid: painful genital ulcers with buboes.'),
          L('Haemophilus parainfluenzae', 'n', 'HACEK: endocarditis; also respiratory infection.')]],
        ['Pasteurella', [L('Pasteurella multocida', 'n', 'Cat and dog bites and scratches: rapid cellulitis within 24 hours. Co-amoxiclav; not flucloxacillin.')]]]],
      ['Cardiobacteriaceae', [['Cardiobacterium', [L('Cardiobacterium hominis', 'n', 'HACEK: endocarditis.')]]]],
      ['Legionellaceae', [['Legionella', [['legionella-pneumophila', 'n'], L('Legionella longbeachae', 'n', 'Legionnaires disease from compost and potting soil.')]]]],
      ['Francisellaceae', [['Francisella', [L('Francisella tularensis', 'n', 'Tularaemia: ulceroglandular, pneumonic and typhoidal forms; from rabbits, hares and ticks. HG3.')]]]],
      ['Coxiellaceae', [['Coxiella', [L('Coxiella burnetii', 'n', 'Q fever: pneumonia and hepatitis; chronic infection causes culture-negative endocarditis. Diagnosed by serology.')]]]],
      ['Burkholderiaceae', [['Burkholderia', [['burkholderia-cepacia-complex', 'n'],
        L('Burkholderia mallei', 'n', 'Glanders, from horses. HG3.'),
        L('Burkholderia pseudomallei', 'n', 'Melioidosis (SE Asia, northern Australia): pneumonia, abscesses, sepsis; worse with diabetes. HG3.')]]]],
      ['Alcaligenaceae', [['Achromobacter', [L('Achromobacter xylosoxidans', 'n', 'Environmental: cystic fibrosis lungs, line infection; often multiresistant.')]],
        ['Bordetella', [L('Bordetella pertussis', 'n', 'Whooping cough. Diagnosed by PCR or serology. Notifiable.')]]]],
      ['Neisseriaceae', [['Eikenella', [L('Eikenella corrodens', 'n', 'HACEK: human bite and clenched-fist injuries; endocarditis. Clindamycin-resistant.')]],
        ['Kingella', [L('Kingella kingae', 'n', 'HACEK: septic arthritis and osteomyelitis in children under 4; endocarditis.')]],
        ['Neisseria', [['neisseria-meningitidis', 'n'], ['neisseria-gonorrhoeae', 'n']]]]],
      ['Brucellaceae', [['Brucella', [L('Brucella melitensis', 'n', 'Brucellosis (unpasteurised dairy, Middle East and Mediterranean): fever, sacroiliitis, endocarditis. HG3: warn the laboratory.')]]]],
      ['Bartonellaceae', [['Bartonella', [L('Bartonella henselae', 'n', 'Cat scratch disease; bacillary angiomatosis in HIV; culture-negative endocarditis.'),
        L('Bartonella quintana', 'n', 'Trench fever, spread by body lice: culture-negative endocarditis in homeless people.')]]]],
      ['Rickettsiaceae', [['Orientia', [L('Orientia tsutsugamushi', 'n', 'Scrub typhus (Asia-Pacific): fever, eschar, rash. Doxycycline.')]],
        ['Rickettsia', [L('Rickettsia africae', 'n', 'African tick bite fever: commonest rickettsiosis in UK travellers; eschars. Doxycycline.'),
          L('Rickettsia rickettsii', 'n', 'Rocky Mountain spotted fever (Americas): severe; start doxycycline early.'),
          L('Rickettsia typhi', 'n', 'Murine typhus, flea-borne.')]]]],
      ['Anaplasmataceae', [['Anaplasma', [L('Anaplasma phagocytophilum', 'n', 'Tick-borne anaplasmosis: fever, low platelets and white cells, raised transaminases.')]],
        ['Ehrlichia', [L('Ehrlichia chaffeensis', 'n', 'Tick-borne ehrlichiosis (USA): morulae in monocytes.')]]]]]],
    ['Campylobacterota', 'Epsilonproteobacteria', 'a', [
      ['Campylobacteraceae', [['Campylobacter', [['campylobacter', 'n'], L('Campylobacter fetus', 'n', 'Bacteraemia and vascular infection (infected aneurysm) in older or immunocompromised people.')]]]],
      ['Helicobacteraceae', [['Helicobacter', [L('Helicobacter pylori', 'n', 'Peptic ulcer, gastric cancer and MALT lymphoma. Urea breath or stool antigen test.')]]]]]],
    ['Bacteroidota', 'Bacteroidetes', 'g', [
      ['Bacteroidaceae', [['Bacteroides', [['bacteroides-fragilis-group', 'n']]]]],
      ['Prevotellaceae', [['Prevotella', [L('Prevotella species', 'n', 'Oral anaerobes: dental, lung and head and neck abscesses; many make beta-lactamase.')]]]],
      ['Porphyromonadaceae', [['Porphyromonas', [L('Porphyromonas gingivalis', 'n', 'Periodontitis; mixed anaerobic head and neck infection.')]]]],
      ['Flavobacteriaceae', [['Capnocytophaga', [L('Capnocytophaga canimorsus', 'n', 'Dog bites and licks: fulminant sepsis with purpura, especially after splenectomy or in alcohol excess.')]]]],
      ['Weeksellaceae', [['Chryseobacterium', [L('Chryseobacterium indologenes', 'n', 'Environmental: line and ventilator infection; intrinsically carbapenem-resistant.')]],
        ['Elizabethkingia', [L('Elizabethkingia meningoseptica', 'n', 'Neonatal meningitis and hospital outbreaks; resistant to most Gram-negative agents.', 'Chryseobacterium meningosepticum')]]]]]],
    ['Fusobacteriota', 'Fusobacteria', 'o', [
      ['Fusobacteriaceae', [['Fusobacterium', [L('Fusobacterium necrophorum', 'n', 'Lemierre syndrome (septic internal jugular thrombophlebitis) after tonsillitis in young adults.'),
        L('Fusobacterium nucleatum', 'n', 'Oral anaerobe: abscesses and bacteraemia; associated with colorectal cancer.')]]]],
      ['Leptotrichiaceae', [['Streptobacillus', [L('Streptobacillus moniliformis', 'n', 'Rat bite fever: fever, rash and polyarthritis after rat contact.')]]]]]],
    ['Spirochaetota', 'Spirochaetes', 'k', [
      ['Borreliaceae', [['Borrelia', [L('Borrelia recurrentis', 'n', 'Louse-borne relapsing fever (East Africa, migrants).')]],
        ['Borreliella', [L('Borreliella burgdorferi', 'n', 'Lyme disease (with B. garinii and B. afzelii in Europe): erythema migrans, facial palsy, carditis.', 'Borrelia burgdorferi')]]]],
      ['Leptospiraceae', [['Leptospira', [L('Leptospira interrogans', 'n', 'Leptospirosis (Weil disease): fresh water and rat urine; jaundice, renal failure, pulmonary haemorrhage.')]]]],
      ['Treponemataceae', [['Treponema', [L('Treponema pallidum', 'n', 'Syphilis (subsp. pallidum); also yaws and bejel. Diagnosed by serology and PCR.')]]]]]],
    ['Chlamydiota', 'Chlamydiae', 'y', [
      ['Chlamydiaceae', [['Chlamydia', [L('Chlamydia pneumoniae', 'n', 'Atypical pneumonia and bronchitis.', 'Chlamydophila pneumoniae'),
        L('Chlamydia psittaci', 'n', 'Psittacosis from birds: severe atypical pneumonia. Notifiable.', 'Chlamydophila psittaci'),
        L('Chlamydia trachomatis', 'n', 'Commonest bacterial STI; serovars L1–L3 cause lymphogranuloma venereum; A–C cause trachoma.')]]]]]],
    ['Mycoplasmatota', 'Tenericutes', 'm', [
      ['Mycoplasmataceae', [['Mycoplasma', [['mycoplasma-pneumoniae', 'x'],
        L('Mycoplasma genitalium', 'x', 'Urethritis, cervicitis and PID; macrolide resistance is common, so test for it.', 'Mycoplasmoides genitalium'),
        L('Mycoplasma hominis', 'x', 'Postpartum fever, wound and transplant infections; intrinsically clindamycin-sensitive, macrolide-resistant.', 'Metamycoplasma hominis')]],
        ['Ureaplasma', [L('Ureaplasma urealyticum', 'x', 'Urethritis; hyperammonaemia after lung transplant.')]]]]]]
  ];
  var GRAM = { p: 'Gram-positive', n: 'Gram-negative', x: 'No cell wall (does not Gram stain)', a: 'Acid-fast (stains poorly with Gram)' };
  var ENTERO = ['Enterobacteriaceae', 'Erwiniaceae', 'Hafniaceae', 'Morganellaceae', 'Yersiniaceae'];
  var COLS = ['Phylum', 'Family', 'Genus', 'Species'], NOUN = 'bacteria', SUBPRE = 'formerly ', ARIA = 'Bacteria of medical importance by phylum, family and genus', BRK = 'Enterobacterales';
  var KEYS = [['p', 'Gram-positive'], ['n', 'Gram-negative'], ['a', 'Acid-fast'], ['x', 'No cell wall']];
  var CFG = kind !== 'bacteria' && window.FAM_TREES ? window.FAM_TREES[kind] : null;
  if (CFG) {
    TREE = CFG.tree; GRAM = {}; CFG.keys.forEach(function (k) { GRAM[k[0]] = k[2] || k[1]; });
    KEYS = CFG.keys; ENTERO = []; COLS = CFG.cols; NOUN = CFG.noun; SUBPRE = ''; ARIA = CFG.aria;
  }

  // Build nodes
  var nodes = [], root = { id: 'root', kids: [] };
  TREE.forEach(function (p) {
    var pn = { id: 'p:' + p[0], name: p[0], sub: p[1] ? SUBPRE + p[1] : '', lvl: 0, c: p[2], kids: [] }; root.kids.push(pn);
    p[3].forEach(function (f) {
      var fn = { id: 'f:' + f[0], name: f[0], lvl: 1, c: p[2], kids: [], up: pn }; pn.kids.push(fn);
      f[1].forEach(function (g) {
        var gn = { id: 'g:' + g[0], name: g[0], lvl: 2, c: p[2], kids: [], up: fn, it: true }; fn.kids.push(gn);
        g[1].forEach(function (o) {
          if (o.length > 2) { gn.kids.push({ id: 'x:' + o[0], name: o[0], lvl: 3, c: p[2], gram: o[1], lite: { note: o[2], syn: o[3] }, org: { syn: o[3] }, up: gn, leaf: true }); return; }
          var org = ORG[o[0]]; if (!org) return; gn.kids.push({ id: o[0], name: org.n, lvl: 3, c: p[2], gram: o[1], org: org, up: gn, leaf: true });
        });
      });
    });
  });
  function all(n, f) { (n.kids || []).forEach(function (k) { f(k); all(k, f); }); }
  all(root, function (n) { nodes.push(n); });
  var leaves = nodes.filter(function (n) { return n.leaf; });

  var st = { closed: {}, q: '', sel: null };
  var X = CFG && CFG.x ? CFG.x : [14, 180, 374, 560], ROW = 26, TOP = 34, W = 940;

  function layout() {
    var y = TOP;
    function place(n) {
      if (n.leaf || st.closed[n.id] || !n.kids.length) { n.y = y; y += ROW; return; }
      n.kids.forEach(place);
      n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2;
    }
    root.kids.forEach(function (p) { place(p); y += 8; });
    return y + 10;
  }
  function visible(n) { for (var u = n.up; u; u = u.up) if (st.closed[u.id]) return false; return true; }
  function match(n) {
    if (!st.q) return true;
    var q = st.q.toLowerCase(), hay = (n.name + ' ' + (n.org ? n.org.syn || '' : '')).toLowerCase();
    if (hay.indexOf(q) !== -1) return true;
    for (var u = n.up; u; u = u.up) if (u.name.toLowerCase().indexOf(q) !== -1) return true;
    return false;
  }
  function hits() { return st.q ? leaves.filter(match) : []; }
  function onPath(n) { if (!st.q) return true; var h = hits(); if (n.leaf) return h.indexOf(n) !== -1; return h.some(function (l) { for (var u = l.up; u; u = u.up) if (u === n) return true; return false; }) || match(n); }

  function svg() {
    var H = layout(), h = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" class="fm-svg' + (st.q ? ' filt' : '') + '" role="tree" aria-label="' + esc(ARIA) + '">';
    COLS.forEach(function (t, i) { h += '<text class="fm-col" x="' + X[i] + '" y="14">' + t + '</text>'; });
    // Enterobacterales bracket
    var ef = nodes.filter(function (n) { return ENTERO.indexOf(n.name) !== -1 && visible(n); });
    if (ef.length) {
      var y1 = Math.min.apply(null, ef.map(function (n) { return n.y; })) - 10, y2 = Math.max.apply(null, ef.map(function (n) { return n.y; })) + 10;
      h += '<path class="fm-brk" d="M' + (X[1] - 8) + ' ' + y1 + ' h-6 V' + y2 + ' h6"/><text class="fm-brkt" transform="translate(' + (X[1] - 20) + ',' + ((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle">' + BRK + '</text>';
    }
    nodes.forEach(function (n) {
      if (!visible(n) || !n.up) return;
      var a = n.up, x1 = X[a.lvl] + 6, x2 = X[n.lvl] - 6, mx = (x1 + x2) / 2;
      h += '<path class="fm-link c-' + n.c + (onPath(n) ? '' : ' dim') + '" d="M' + x1 + ' ' + a.y + ' C' + mx + ' ' + a.y + ' ' + mx + ' ' + n.y + ' ' + x2 + ' ' + n.y + '"/>';
    });
    nodes.forEach(function (n) {
      if (!visible(n)) return;
      var x = X[n.lvl], y = n.y, closed = st.closed[n.id], cls = 'fm-node c-' + n.c + (n.leaf ? ' leaf' : '') + (closed ? ' closed' : '') + (onPath(n) ? '' : ' dim') + (st.sel === n.id ? ' sel' : '') + (st.q && n.leaf && match(n) ? ' hit' : '') + (n.lite ? ' lite' : '');
      var label = esc(n.name), cnt = '';
      if (closed) { var c = 0; all(n, function (k) { if (k.leaf) c++; }); cnt = '<tspan class="fm-cnt"> (' + c + ')</tspan>'; }
      h += '<g class="' + cls + '" data-n="' + esc(n.id) + '" tabindex="0" role="treeitem" aria-label="' + label + (n.leaf ? ', ' + GRAM[n.gram] : (closed ? ', folded' : '')) + '"' + (n.leaf ? '' : ' aria-expanded="' + !closed + '"') + '>' +
        '<rect class="fm-hit" x="' + (x - 8) + '" y="' + (y - 11) + '" width="' + (n.leaf ? 340 : X[n.lvl + 1] - x - 4) + '" height="22" rx="6"/>' +
        (n.leaf ? '<circle class="fm-gram g-' + n.gram + '" cx="' + x + '" cy="' + y + '" r="5.5"/>' : '<circle class="fm-dot" cx="' + x + '" cy="' + y + '" r="' + (n.lvl === 0 ? 7 : 5.5) + '"/>') +
        '<text class="fm-t l' + n.lvl + (n.it || (n.leaf && /^[A-Z][a-z]+ [a-z]/.test(n.name)) ? ' it' : '') + '" x="' + (x + 11) + '" y="' + (y + 4.5) + '">' + label + cnt + '</text>' +
        (n.sub ? '<text class="fm-sub" x="' + (x + 11) + '" y="' + (y + 18) + '">' + esc(n.sub) + '</text>' : '') + '</g>';
    });
    return h + '</svg>';
  }
  function panel() {
    var n = nodes.filter(function (x) { return x.id === st.sel; })[0];
    if (!n) return '<p class="ab-note">Tap an organism for a summary, or tap a ' + COLS.slice(0, 3).join(', ').toLowerCase().replace(/, ([^,]*)$/, ' or $1') + ' to fold it away.</p>' +
      '<div class="fm-key">' + KEYS.map(function (k) { return '<span><i class="g-' + k[0] + '"></i>' + esc(k[1]) + '</span>'; }).join('') + '</div>' +
      '<div class="fm-key"><span><i class="g-k"></i>Has an organism page</span><span><i class="g-k lite"></i>Summary only</span></div>';
    var o = n.org, line = [], u;
    for (u = n.up; u; u = u.up) line.unshift(u.name);
    if (n.lite) return '<p class="ir-eyebrow">' + esc(line.join(' › ')) + '</p><h3 class="it">' + esc(n.name) + '</h3>' +
      '<p class="fm-gl"><i class="g-' + n.gram + '"></i>' + esc(GRAM[n.gram]) + (ENTERO.indexOf(n.up.up.name) !== -1 ? ' · order Enterobacterales' : '') + (n.up.up.up && n.up.up.up.sub && CFG ? ' · ' + esc(n.up.up.up.sub) : '') + '</p>' +
      (n.lite.syn ? '<p class="fm-gl">Formerly or also called <i class="fm-syn">' + esc(n.lite.syn) + '</i></p>' : '') +
      '<p class="fm-fact">' + esc(n.lite.note) + '</p><p class="ab-note">No organism page on this site yet.</p>';
    var fact = o.facts && o.facts[0] ? o.facts[0] : '';
    return '<p class="ir-eyebrow">' + esc(line.join(' › ')) + '</p><h3>' + esc(o.n) + '</h3>' +
      '<p class="fm-gl"><i class="g-' + n.gram + '"></i>' + esc(GRAM[n.gram]) + (ENTERO.indexOf(n.up.up.name) !== -1 ? ' · order Enterobacterales' : '') + (n.up.up.up && n.up.up.up.sub && CFG ? ' · ' + esc(n.up.up.up.sub) : '') + '</p>' +
      (fact ? '<p class="fm-fact">' + esc(fact) + '</p>' : '') +
      (o.tx ? '<div class="org-tx"><p class="org-lab">First-line treatment</p><p>' + esc(o.tx) + '</p></div>' : '') +
      '<p class="cov-chips"><a class="sp-chip" href="' + esc(url('/organisms/#bug-' + o.id)) + '">Open organism page</a></p>';
  }
  function draw(keep) {
    host.querySelector('.fm-tree').innerHTML = svg();
    host.querySelector('.fm-panel').innerHTML = panel();
    var n = host.querySelector('.fm-n'); if (n) n.textContent = st.q ? hits().length + ' of ' + leaves.length + ' organisms match' : leaves.length + ' ' + NOUN + ', ' + leaves.filter(function (l) { return !l.lite; }).length + ' with a full page';
    if (keep) { var g = host.querySelector('[data-n="' + keep + '"]'); if (g) g.focus(); }
  }
  host.innerHTML = '<div class="fm-bar"><div class="ab-bar fm-search"><input class="fm-q" type="search" placeholder="Highlight an organism, genus or family…" aria-label="Highlight organisms" autocomplete="off"></div>' +
    '<div class="fm-btns"><button type="button" class="sp-chip" data-act="open">Unfold all</button><button type="button" class="sp-chip" data-act="fold">Fold to families</button></div><p class="ab-note fm-n"></p></div>' +
    '<div class="fm-layout"><div class="card af-card fm-card"><div class="fm-scroll fm-tree"></div></div><aside class="card af-card fm-side fm-panel" aria-live="polite"></aside></div>';
  function act(id) {
    var n = nodes.filter(function (x) { return x.id === id; })[0]; if (!n) return;
    if (n.leaf) { st.sel = st.sel === id ? null : id; draw(id); if (st.sel && window.innerWidth < 900) host.querySelector('.fm-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    else { st.closed[id] = !st.closed[id]; draw(id); }
  }
  host.addEventListener('click', function (e) {
    var g = e.target.closest('[data-n]'); if (g) { act(g.getAttribute('data-n')); return; }
    var b = e.target.closest('[data-act]'); if (!b) return;
    if (b.getAttribute('data-act') === 'open') st.closed = {};
    else { st.closed = {}; nodes.forEach(function (n) { if (n.lvl === 1) st.closed[n.id] = true; }); }
    draw();
  });
  host.addEventListener('keydown', function (e) { var g = e.target.closest('[data-n]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); act(g.getAttribute('data-n')); } });
  host.addEventListener('input', function (e) { if (e.target.classList.contains('fm-q')) { st.q = e.target.value.trim(); if (st.q) st.closed = {}; draw(); } });
  draw();
  }
})();
