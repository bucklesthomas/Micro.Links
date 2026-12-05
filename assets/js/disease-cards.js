/* Disease flashcards: 1-3 high-yield cards per disease in the disease lookup, keyed by the disease id in _data/diseases.json.
   Each card: [question, answer]. Written from the disease lookup entries (and their sources); keep them in step when an entry changes. */
window.DZ_CARDS = {
  cap: [
    ['CAP: what decides the antibiotic, and how long do you treat?', 'Severity (CURB-65 with clinical judgement). Treat for 5 days, then stop if clinically stable.'],
    ['CAP: first-line antibiotic for low and for high severity (NICE NG250)?', 'Low: amoxicillin 500 mg TDS orally. High: co-amoxiclav 1.2 g TDS IV plus clarithromycin 500 mg BD.'],
    ['Necrotising pneumonia with haemoptysis and leucopenia after flu: what organism and what do you add?', 'PVL S. aureus. Add clindamycin or linezolid to switch off toxin production.']
  ],
  hap: [
    ['Hospital-acquired pneumonia: definition and what decides the antibiotic?', 'Pneumonia starting 48 hours or more after admission. Choice depends on severity and the risk of resistant organisms (over 5 days in hospital, recent antibiotics, known colonisation).'],
    ['VAP prevention bundle: name the elements.', 'Head-up 30–45°, daily sedation hold, subglottic suction, oral care with toothbrushing, early extubation.']
  ],
  aspiration: [
    ['Aspiration pneumonitis vs aspiration pneumonia: which needs antibiotics, and is extra anaerobic cover needed?', 'Pneumonitis (chemical) needs no antibiotics. Pneumonia is treated as CAP or HAP by severity; extra anaerobic cover only for lung abscess or empyema.']
  ],
  copd: [
    ['COPD exacerbation: when do you give antibiotics, and what first line?', 'Only if severe or sputum becomes purulent. Amoxicillin, doxycycline or clarithromycin for 5 days.']
  ],
  bronchiectasis: [
    ['Bronchiectasis exacerbation: key step, and treatment with Pseudomonas colonisation?', 'Send sputum before starting and use previous results. Pseudomonas: ciprofloxacin 500 mg BD (750 mg BD if severe), 7–14 days.']
  ],
  influenza: [
    ['Influenza: who gets oseltamivir, at what dose, and does the 48-hour rule apply in hospital?', 'Hospitalised or at-risk patients: 75 mg BD for 5 days (adjust for kidney function). Start in hospital even after 48 hours of symptoms.'],
    ['Influenza: antigenic drift vs shift?', 'Drift (point mutations) causes seasonal epidemics; shift (reassortment of segments) causes pandemics.']
  ],
  covid: [
    ['COVID-19 needing oxygen: key treatment?', 'Dexamethasone 6 mg OD for up to 10 days; consider tocilizumab or baricitinib per NICE.']
  ],
  pertussis: [
    ['Pertussis: test by duration of cough?', 'Under 2 weeks: nasopharyngeal PCR or culture. Over 2 weeks: serology (anti-pertussis toxin IgG) or oral fluid.'],
    ['Pertussis: treatment and exclusion?', 'Within 21 days of cough onset: clarithromycin 7 days or azithromycin 3 days (mainly to cut spread). Exclude until 48 hours of antibiotics, or 21 days from onset if untreated. Notifiable.']
  ],
  legionella: [
    ['Legionnaires’ disease: classic clues?', 'Severe pneumonia with confusion, diarrhoea, hyponatraemia and raised CK; travel, hot tubs, cooling towers.'],
    ['Legionella urinary antigen: main limitation, and what else to send?', 'Detects serogroup 1 only. Send a lower respiratory sample for PCR and culture (needed for public health typing).']
  ],
  empyema: [
    ['Parapneumonic effusion: which pleural results mean a chest drain?', 'pH under 7.2 or frank pus. Antibiotics alone rarely clear empyema.']
  ],
  sorethroat: [
    ['Sore throat: how do you decide on antibiotics, and what first line?', 'FeverPAIN (or Centor). FeverPAIN 4–5 or Centor 3–4: immediate or back-up antibiotic. Phenoxymethylpenicillin 500 mg QDS for 5–10 days.'],
    ['Why avoid amoxicillin in sore throat, and which strep sequela is prevented by treatment?', 'EBV causes an amoxicillin rash. Treatment prevents rheumatic fever but not glomerulonephritis.']
  ],
  sinusitis: [
    ['Acute sinusitis: when to consider antibiotics?', 'Usually viral. Under 10 days: none. 10 days or more: high-dose nasal steroid or a back-up phenoxymethylpenicillin for 5 days.']
  ],
  otitisext: [
    ['Necrotising otitis externa: who, organism, and duration?', 'Older people with diabetes, pain out of proportion. Usually Pseudomonas. Urgent ENT, CT/MRI; at least 6 weeks of anti-pseudomonal treatment.']
  ],
  cellulitis: [
    ['Cellulitis: first-line treatment and duration?', 'Flucloxacillin 500 mg–1 g QDS orally (1–2 g QDS IV if severe) for 5–7 days, then review. Near eyes or nose: co-amoxiclav.'],
    ['Cellulitis: three mimics to rule out?', 'Necrotising infection, DVT and venous eczema.']
  ],
  necfasc: [
    ['Necrotising fasciitis: key clinical feature and first action?', 'Pain out of proportion with rapid spread and toxicity. Urgent surgical debridement; do not wait for imaging. A low LRINEC does not rule it out.'],
    ['Why add clindamycin in necrotising fasciitis and toxic shock?', 'It suppresses toxin synthesis and is not affected by the inoculum (Eagle) effect.'],
    ['Necrotising fasciitis type I vs type II?', 'Type I: polymicrobial (diabetes, perineum, Fournier’s). Type II: group A strep with or without S. aureus.']
  ],
  bites: [
    ['Bites: first-line prophylaxis, and alternative in penicillin allergy?', 'Co-amoxiclav 500/125 mg TDS (3 days prophylaxis, 5 days treatment). Allergy: doxycycline plus metronidazole.'],
    ['Which bites need prophylaxis (NICE)?', 'Human bite breaking skin with blood; cat bite breaking skin; dog or other bite if deep, at a high-risk site (hands, feet, face, genitals, joints) or in an at-risk patient.']
  ],
  diabeticfoot: [
    ['Diabetic foot infection: which sample, and treatment duration for mild infection vs osteomyelitis?', 'Deep tissue after debridement, not a surface swab. Mild 7 days; osteomyelitis about 6 weeks.']
  ],
  impetigo: [
    ['Impetigo: first line for localised, non-bullous disease?', 'Hydrogen peroxide 1% cream (fusidic acid if unsuitable). Widespread or bullous: oral flucloxacillin. Exclude until crusted or 48 hours of antibiotics.']
  ],
  pvl: [
    ['When should you suspect PVL S. aureus, and how do you test?', 'Recurrent boils, household or sports-team clusters, necrotising pneumonia. Ask the lab for PVL testing on pus (reference lab); decolonise patient and household once healed.']
  ],
  scabies: [
    ['Scabies: treatment?', 'Permethrin 5% to the whole body, repeated after 7 days, treating all household and close contacts at the same time. Crusted scabies: add oral ivermectin.']
  ],
  shingles: [
    ['Shingles: who benefits most from antivirals, and by when?', 'Within 72 hours of rash: over 50, immunocompromised, severe pain or rash, or ophthalmic involvement. Aciclovir 800 mg five times daily (or valaciclovir) for 7 days.']
  ],
  septicarthritis: [
    ['Septic arthritis: key rule before antibiotics, and do crystals exclude infection?', 'Aspirate before antibiotics unless septic. Crystals do not exclude infection.'],
    ['Septic arthritis: empirical antibiotic, and when to think gonococcal?', 'IV flucloxacillin 2 g QDS (add gentamicin if Gram-negative risk). Sexually active: gonococcal NAAT and ceftriaxone 1 g every 24 hours.']
  ],
  pji: [
    ['Prosthetic joint infection: how many tissue samples at surgery, and which feature is diagnostic?', 'At least 5 separate periprosthetic samples, before antibiotics unless septic. A sinus tract communicating with the prosthesis is diagnostic.'],
    ['Which organism needs extended (14-day) incubation in prosthetic joint samples?', 'Cutibacterium acnes.']
  ],
  vertebral: [
    ['Vertebral osteomyelitis: imaging, how to get the organism, and duration?', 'MRI whole spine; blood cultures, then CT-guided biopsy if negative (before antibiotics if stable); echo if S. aureus or strep. 6 weeks (non-inferior to 12, Bernard 2015).']
  ],
  meningitis: [
    ['Bacterial meningitis: empirical treatment (NICE NG240)?', 'Ceftriaxone 2 g BD IV with dexamethasone 10 mg QDS (with or before the first dose). Add amoxicillin 2 g 4-hourly if over 60 or immunocompromised (Listeria).'],
    ['Bacterial meningitis: duration by organism (NICE NG240)?', 'Meningococcal 5 days; Hib 7; pneumococcal 10; group B strep 14; Listeria 21.'],
    ['Recurrent Neisseria infection should prompt which test?', 'Complement (terminal complement deficiency).']
  ],
  encephalitis: [
    ['Suspected encephalitis: what do you start, when, and for how long in HSV?', 'IV aciclovir 10 mg/kg TDS immediately (within 6 hours of admission). HSV encephalitis 14–21 days, repeat LP before stopping.'],
    ['What autoimmune encephalitis can follow HSV encephalitis?', 'Anti-NMDA-receptor encephalitis (up to 1 in 4).']
  ],
  brainabscess: [
    ['Brain abscess: empirical treatment and a key contraindication?', 'Ceftriaxone 2 g BD plus metronidazole 500 mg TDS, usually 6–8 weeks. Lumbar puncture is contraindicated (herniation).'],
    ['Brain abscess: commonest organisms?', 'S. anginosus group and anaerobes (dental, sinus, ear spread); S. aureus after trauma or surgery.']
  ],
  ie: [
    ['Suspected endocarditis: cultures and imaging?', 'Three sets of blood cultures from separate venepunctures before antibiotics if stable; TTE then TOE; Duke–ISCVID criteria.'],
    ['Endocarditis: name three indications for surgery.', 'Heart failure, uncontrolled infection, large vegetation with emboli.'],
    ['S. gallolyticus (bovis) endocarditis: which extra test?', 'Colonoscopy (colorectal neoplasia).']
  ],
  sab: [
    ['S. aureus bacteraemia: core bundle?', 'Never a contaminant. Repeat blood cultures at 48–72 hours, echo, remove lines, find the source, infection specialist review.'],
    ['MSSA bacteraemia: first-line drugs and minimum duration?', 'Flucloxacillin 2 g QDS or cefazolin 2 g TDS. At least 14 days from first negative culture if uncomplicated; 4–6 weeks if complicated.']
  ],
  crbsi: [
    ['Line infection: what do paired cultures show, and which organisms mean the line must come out?', 'Line set positive at least 2 hours before the peripheral set suggests the line. Remove short-term lines for S. aureus, Pseudomonas, Candida and mycobacteria.']
  ],
  gnb: [
    ['Gram-negative bacteraemia: usual duration once the source is controlled?', '7 days for most (Yahav 2019, BALANCE 2024).']
  ],
  sepsis: [
    ['Sepsis: timing of antibiotics in high-risk patients, and when to review?', 'Within an hour, after blood cultures. Review at 48–72 hours to narrow or stop.']
  ],
  cdiff: [
    ['C. difficile: first episode vs recurrence treatment?', 'First episode: oral vancomycin 125 mg QDS for 10 days. Recurrence or high risk: fidaxomicin 200 mg BD for 10 days.'],
    ['C. difficile: GDH/PCR positive but toxin negative means?', 'Possible carriage (colonisation) rather than C. difficile infection.'],
    ['C. difficile: why soap and water?', 'Spores are resistant to alcohol gel.']
  ],
  sbp: [
    ['SBP: who gets a diagnostic tap, and what count is diagnostic?', 'Every patient with ascites admitted to hospital. Ascitic neutrophils over 250/mm³.']
  ],
  cholangitis: [
    ['Acute cholangitis: classic triad and key treatment?', 'Fever, jaundice, right upper quadrant pain (Charcot). Biliary drainage; antibiotics 4–7 days after source control (Tokyo 2018).']
  ],
  liverabscess: [
    ['Liver abscess: pyogenic vs amoebic treatment?', 'Pyogenic: drain plus ceftriaxone and metronidazole (or piperacillin–tazobactam), 4–6 weeks. Amoebic: metronidazole 7–10 days then a luminal agent (paromomycin).']
  ],
  intraabdo: [
    ['Intra-abdominal infection: what matters most, and how long after source control?', 'Source control. About 4 days of antibiotics after adequate source control (STOP-IT 2015).']
  ],
  diverticulitis: [
    ['Uncomplicated diverticulitis in a systemically well patient: antibiotics?', 'No. Analgesia and review. Antibiotics (co-amoxiclav 5 days) only if unwell, immunosuppressed or significant comorbidity.']
  ],
  hpylori: [
    ['H. pylori: test requirement and first-line triple therapy?', 'Urea breath test or stool antigen, off PPI for 2 weeks. PPI plus amoxicillin 1 g BD plus clarithromycin or metronidazole BD.']
  ],
  hepb: [
    ['Hepatitis B: risk of chronic infection after perinatal vs adult infection?', 'About 90% perinatal vs under 5% adult.'],
    ['Anti-HBc positive patient starting rituximab: what do you do?', 'Risk of HBV reactivation: give prophylaxis (entecavir or tenofovir) and check HBsAg and HBV DNA.']
  ],
  hepc: [
    ['Hepatitis C: confirm current infection, and treatment?', 'Anti-HCV then HCV RNA (or core antigen). Pan-genotypic DAAs: sofosbuvir–velpatasvir 12 weeks or glecaprevir–pibrentasvir 8 weeks.'],
    ['After HCV cure, how do you test for reinfection?', 'HCV RNA: the antibody stays positive.']
  ],
  hepa: [
    ['Hepatitis A: test and exclusion?', 'HAV IgM. Exclude from work or school for 7 days after onset of jaundice or symptoms. Notifiable; vaccinate contacts.']
  ],
  hepe: [
    ['Hepatitis E in the UK: source, and who gets chronic infection?', 'Genotype 3 from pork. Chronic in the immunosuppressed: reduce immunosuppression, then ribavirin (specialist).']
  ],
  campylobacter: [
    ['Campylobacter: commonest what in the UK, treatment if needed, and neurological complication?', 'Commonest bacterial gastroenteritis. Azithromycin 500 mg OD for 3 days if severe (avoid quinolones). Guillain–Barré syndrome.']
  ],
  salmonella: [
    ['Non-typhoidal Salmonella: who gets antibiotics, and what to look for in bacteraemia over 50?', 'Severe, very young or old, immunocompromised or bacteraemic. Look for endovascular infection.']
  ],
  typhoid: [
    ['Enteric fever: empirical treatment and the Pakistan exception?', 'Ceftriaxone 2 g OD IV. XDR typhoid from Pakistan: meropenem (with or without azithromycin). Usually 10–14 days.'],
    ['Enteric fever: lab warning and carrier site?', 'Hazard group 3: tell the lab. Chronic carriage in the gallbladder.']
  ],
  shigella: [
    ['Shigella: two things to remember?', 'Can be sexually acquired (do a sexual health screen), and extensively drug-resistant strains are rising: treat by susceptibility.']
  ],
  stec: [
    ['STEC O157: what not to give, and why?', 'No antibiotics and no anti-motility drugs: both increase the risk of haemolytic uraemic syndrome.'],
    ['STEC: what do you monitor in an unwell child?', 'FBC, film and U&E daily for HUS (stx2 carries the greatest risk).']
  ],
  giardia: [
    ['Giardiasis: presentation and treatment?', 'Prolonged watery diarrhoea, bloating, weight loss. Metronidazole 400 mg TDS for 5 days (or tinidazole 2 g single dose).']
  ],
  norovirus: [
    ['Norovirus: infection control rule?', 'Enteric precautions until 48 hours free of symptoms; soap and water; close bays in outbreaks.']
  ],
  cystitis: [
    ['Lower UTI in women: first-line and duration; men or pregnancy?', 'Nitrofurantoin 100 mg MR BD (eGFR 45 or more) or trimethoprim. Women 3 days; men and pregnancy 7 days.'],
    ['When should asymptomatic bacteriuria be treated?', 'Only in pregnancy and before urological surgery.']
  ],
  pyelo: [
    ['Pyelonephritis: oral first-line options and durations?', 'Cefalexin 7–10 days or ciprofloxacin 7 days (co-amoxiclav or trimethoprim only if susceptible; trimethoprim 14 days).']
  ],
  cauti: [
    ['Catheter-associated UTI: when to treat and how to sample?', 'Treat only symptomatic infection. Change a catheter in place over 7 days, then send urine from the new one. 7 days of treatment.']
  ],
  prostatitis: [
    ['Acute prostatitis: treatment and duration?', 'Ciprofloxacin 500 mg BD (or ofloxacin or levofloxacin) for 14 days, then review.']
  ],
  epididymo: [
    ['Epididymo-orchitis: STI-likely vs enteric-likely treatment?', 'Exclude torsion first. STI: ceftriaxone 1 g IM plus doxycycline 10–14 days. Enteric: ofloxacin 14 days or levofloxacin 10 days.']
  ],
  gonorrhoea: [
    ['Gonorrhoea: treatment, and two things to do because of resistance?', 'Ceftriaxone 1 g IM single dose. Culture before treatment and test of cure for all.']
  ],
  chlamydia: [
    ['Chlamydia: first-line treatment and LGV treatment?', 'Doxycycline 100 mg BD for 7 days. LGV: doxycycline for 21 days.']
  ],
  syphilis: [
    ['Early syphilis: treatment, and the reaction to warn about?', 'Benzathine benzylpenicillin 2.4 MU IM single dose. Jarisch–Herxheimer reaction within 24 hours.'],
    ['Syphilis: what is the prozone effect?', 'A false-negative RPR at very high titre; dilute the sample.']
  ],
  pid: [
    ['PID: outpatient regimen?', 'Ceftriaxone 1 g IM single dose plus doxycycline 100 mg BD and metronidazole 400 mg BD for 14 days. Low threshold to treat; exclude pregnancy.']
  ],
  trich: [
    ['Trichomoniasis: treatment?', 'Metronidazole 400–500 mg BD for 7 days, and treat partners.']
  ],
  bv: [
    ['Bacterial vaginosis: treatment, and do partners need treating?', 'Metronidazole 400 mg BD for 5–7 days (or vaginal gel). Partners do not need treatment.']
  ],
  vvc: [
    ['Vulvovaginal candidiasis: treatment, and in pregnancy?', 'Fluconazole 150 mg single oral dose or clotrimazole 500 mg pessary. Pregnancy: clotrimazole pessary, avoid oral azoles.']
  ],
  herpes: [
    ['First-episode genital herpes: treatment and time window?', 'Aciclovir 400 mg TDS or valaciclovir 500 mg BD for 5 days, within 5 days of onset or while new lesions form.'],
    ['Primary genital herpes in the third trimester: delivery?', 'Caesarean section (high neonatal HSV risk).']
  ],
  hiv: [
    ['HIV PEP: start when, and for how long?', 'As soon as possible, ideally within 24 hours and no later than 72 hours; 28 days.'],
    ['HIV: CD4 threshold for co-trimoxazole prophylaxis, and when to delay ART?', 'CD4 under 200. Delay ART in cryptococcal and TB meningitis (IRIS).']
  ],
  chickenpox: [
    ['Chickenpox in adults: treatment, and who needs urgent specialist advice?', 'Aciclovir 800 mg five times daily for 7 days if within 24 hours of rash. Pregnant, immunosuppressed or pneumonitis: urgent advice, IV aciclovir if severe.']
  ],
  measles: [
    ['Measles: infectious period and precautions?', 'From 4 days before to 4 days after rash onset. Airborne precautions (negative-pressure room); notify on suspicion.']
  ],
  mumps: [
    ['Mumps: complications and exclusion?', 'Orchitis, meningitis, pancreatitis. Exclude for 5 days after onset of swelling.']
  ],
  scarlet: [
    ['Scarlet fever: treatment and exclusion; how is iGAS treated?', 'Phenoxymethylpenicillin 10 days; exclude 24 hours after starting. iGAS: IV benzylpenicillin plus clindamycin; notifiable, contacts assessed.']
  ],
  tss: [
    ['Toxic shock syndrome: treatment?', 'Remove tampons or foreign bodies. IV clindamycin (stops toxin) plus flucloxacillin (staph) or benzylpenicillin (strep).'],
    ['How do superantigens cause toxic shock?', 'They bridge MHC class II and the TCR Vβ outside the groove, activating up to 20% of T cells.']
  ],
  ebv: [
    ['Glandular fever: test and two pieces of advice?', 'Monospot or EBV VCA IgM. Avoid amoxicillin (rash) and contact sport for at least 3–4 weeks (splenic rupture).']
  ],
  mpox: [
    ['Mpox: test and severe-disease treatment?', 'Lesion swab for mpox PCR (tell the lab). Tecovirimat for severe or high-risk disease via national guidance. Notifiable.']
  ],
  tetanus: [
    ['Tetanus-prone wound: what decides management?', 'The wound risk and vaccination history: vaccine dose, plus human tetanus immunoglobulin for high-risk wounds if not fully vaccinated (Green Book).']
  ],
  malaria: [
    ['Fever after travel to a malarious area: rule?', 'Malaria until 3 negative sets of thick and thin films (plus rapid antigen test).'],
    ['After artesunate, and in P. vivax or ovale: what follow-up?', 'FBC at 2–4 weeks for delayed haemolysis. Vivax/ovale: primaquine for hypnozoites after G6PD testing.']
  ],
  dengue: [
    ['Dengue: diagnosis in week 1, treatment, and what to avoid?', 'NS1 antigen or PCR. Supportive fluids and paracetamol; avoid NSAIDs and aspirin.'],
    ['Why is a second dengue infection more dangerous?', 'A different serotype raises severe dengue risk via antibody-dependent enhancement.']
  ],
  lyme: [
    ['Erythema migrans: test or treat, and with what?', 'Diagnose clinically, no test. Doxycycline 100 mg BD (or 200 mg OD) for 21 days.'],
    ['Lyme disease of the central nervous system: treatment?', 'Ceftriaxone 2 g BD or 4 g OD for 21 days.']
  ],
  lepto: [
    ['Leptospirosis: exposure, classic sign and treatment?', 'Fresh water or rats. Conjunctival suffusion, jaundice, kidney injury. Mild: doxycycline 7 days; severe: IV benzylpenicillin or ceftriaxone.']
  ],
  brucella: [
    ['Brucellosis: exposure, lab warning and treatment?', 'Unpasteurised dairy or animals. Warn the lab (hazard group 3). Doxycycline 6 weeks plus gentamicin for 7 days (or rifampicin).']
  ],
  qfever: [
    ['Q fever: test and treatment for acute disease and endocarditis?', 'Coxiella phase I and II serology. Acute: doxycycline 14 days. Endocarditis: doxycycline plus hydroxychloroquine for at least 18 months.']
  ],
  schisto: [
    ['Schistosomiasis: when is serology reliable, and treatment?', 'Seroconversion 4–8 weeks (up to 22) after exposure: repeat if early and negative. Praziquantel 40 mg/kg single dose.']
  ],
  strongyloides: [
    ['Strongyloides: why screen before steroids, and treatment?', 'Lifelong infection can become fatal hyperinfection on steroids. Serology; ivermectin 200 micrograms/kg.']
  ],
  vhf: [
    ['Possible viral haemorrhagic fever: time window and first step?', 'Fever within 21 days of return from an affected area. Use the UKHSA VHF risk assessment algorithm before any tests; isolate.']
  ],
  tb: [
    ['TB: standard regimen and duration?', 'Rifampicin, isoniazid, pyrazinamide and ethambutol for 2 months, then rifampicin and isoniazid for 4 months (longer for CNS).'],
    ['TB drugs: key toxicities and the interaction problem?', 'Ethambutol: optic neuritis. Isoniazid: neuropathy, hepatitis. Rifampicin induces CYP450: OCP, warfarin and antiretrovirals fail.']
  ],
  listeria: [
    ['Listeria: who, treatment, and which drugs do not work?', 'Pregnancy, older age, immunosuppression. Amoxicillin 2 g 4-hourly IV (plus co-trimoxazole for meningitis). Cephalosporins do not work.']
  ],
  rabies: [
    ['Rabies exposure: which exposures count, and first step?', 'Any bat contact, or a mammal bite or scratch abroad. Wash the wound for 15 minutes, then risk-assess with UKHSA for vaccine with or without immunoglobulin.']
  ],
  neutsep: [
    ['Neutropenic sepsis: empirical treatment and timing?', 'Piperacillin–tazobactam 4.5 g QDS IV within an hour (door to needle).'],
    ['What identifies low-risk febrile neutropenia suitable for oral treatment?', 'MASCC score of 21 or more: oral co-amoxiclav plus ciprofloxacin.']
  ],
  pjp: [
    ['PCP: treatment, and when to add steroids in HIV?', 'Co-trimoxazole 120 mg/kg/day in divided doses (21 days in HIV). Add prednisolone if pO₂ under 9.3 kPa.'],
    ['Why don’t echinocandins and azoles treat Pneumocystis?', 'It has no ergosterol target.']
  ],
  candidaemia: [
    ['Candidaemia: first-line treatment and duration?', 'An echinocandin, step down to fluconazole if susceptible and stable; 14 days after the first negative culture.'],
    ['Candidaemia: two examinations everyone needs?', 'Eye examination (fundoscopy) and echocardiography.']
  ],
  aspergillosis: [
    ['Invasive aspergillosis: diagnosis and first-line treatment?', 'CT chest and galactomannan (serum, BAL). Voriconazole (with TDM) or isavuconazole.'],
    ['Mucormycosis: which antifungal, and which does not work?', 'Liposomal amphotericin B; voriconazole has no activity.']
  ],
  crypto: [
    ['Cryptococcal meningitis: key tests?', 'Serum and CSF cryptococcal antigen, and the opening pressure at LP.']
  ],
  mrsa: [
    ['MRSA decolonisation regimen?', 'Mupirocin 2% nasal ointment TDS plus chlorhexidine 4% (or octenidine) body wash OD, both for 5 days.']
  ],
  cpe: [
    ['CPE carriage: treat the carrier?', 'No. Treat infection only, by enzyme type. Single room, contact precautions, flag the record; rectal swab screening for at-risk admissions.']
  ]
};
