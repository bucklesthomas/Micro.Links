/* Case of the day: a country or exposure, symptoms and sometimes a test result; pick the most likely disease.
   [stem, question, options, index of correct option, explanation, [link label, path]]. Options are shuffled on display.
   Facts follow the disease lookup entries on this site and their sources. */
window.CASES_DATA = [
[
"A 34-year-old man visited family in Ghana for 3 weeks without taking antimalarials. Ten days after return he has fever, rigors and headache. Platelets 62.",
"What is the most likely diagnosis?",
[
"Malaria",
"Dengue",
"Enteric fever",
"Influenza"
],
0,
"Fever after travel to sub-Saharan Africa is falciparum malaria until proven otherwise; thrombocytopenia is common. Send a film and antigen test today, and repeat over 48 hours if negative.",
[
"Malaria",
"/diseases/#dz-malaria"
]
],
[
"A woman returns from Bali with fever, severe retro-orbital headache, myalgia and a blanching red rash 5 days after landing. WCC 2.1, platelets 85, malaria tests negative.",
"What is the most likely diagnosis?",
[
"Dengue",
"Malaria",
"Measles",
"Leptospirosis"
],
0,
"Fever within 14 days of South or South-East Asia, with headache, myalgia, rash, leucopenia and thrombocytopenia, fits dengue. Check NS1 antigen or PCR early, IgM after day 5.",
[
"Dengue",
"/diseases/#dz-dengue"
]
],
[
"A student returns from Lahore, Pakistan, with 10 days of rising fever, headache, constipation and a dry cough. Pulse 78 at 39.5 °C. Malaria films negative.",
"What is the most likely diagnosis?",
[
"Enteric fever",
"Malaria",
"Dengue",
"Tuberculosis"
],
0,
"Gradual-onset fever after South Asia, relative bradycardia and few localising signs suggest enteric fever. Take blood cultures before antibiotics; Pakistan has extensively drug-resistant (XDR) typhoid.",
[
"Enteric fever (typhoid and paratyphoid)",
"/diseases/#dz-typhoid"
]
],
[
"A man fell into a canal during a kayaking trip 10 days ago. He now has fever, severe calf pain, red eyes without discharge, jaundice and an AKI.",
"What is the most likely diagnosis?",
[
"Leptospirosis",
"Hepatitis A",
"Malaria",
"Q fever"
],
0,
"Freshwater exposure plus myalgia, conjunctival suffusion, jaundice and renal failure (Weil’s disease) is leptospirosis. Send blood and urine PCR and serology; treat without waiting.",
[
"Leptospirosis",
"/diseases/#dz-lepto"
]
],
[
"A man who drinks unpasteurised goat milk on visits to his family farm in Turkey has 6 weeks of drenching sweats, back pain and weight loss. MRI shows lumbar spondylodiscitis.",
"What is the most likely diagnosis?",
[
"Brucellosis",
"Tuberculosis",
"Q fever",
"Lyme disease"
],
0,
"Unpasteurised dairy from the Mediterranean or Middle East, undulating fever and spondylitis point to Brucella. Tell the lab: it is a Hazard Group 3 organism and cultures need longer incubation.",
[
"Brucellosis",
"/diseases/#dz-brucella"
]
],
[
"A sheep farmer in Wales has had fever, severe headache and a dry cough for a week after lambing season. LFTs show a hepatitis; chest X-ray shows patchy consolidation.",
"What is the most likely diagnosis?",
[
"Q fever",
"Legionnaires’ disease",
"Brucellosis",
"Leptospirosis"
],
0,
"Coxiella burnetii comes from parturient sheep, goats and cattle, often by inhaled dust. Pneumonia with hepatitis after lambing is classic. Diagnose by serology (phase II antibodies).",
[
"Q fever",
"/diseases/#dz-qfever"
]
],
[
"A walker in the New Forest notices a slowly expanding red ring, now 12 cm across, on her thigh 9 days after a tick bite. She has mild fatigue.",
"What is the most likely diagnosis?",
[
"Lyme disease",
"Cellulitis",
"Shingles",
"Scabies"
],
0,
"An expanding erythema migrans rash after a tick bite in an endemic area is diagnostic of Lyme disease. Treat clinically with doxycycline; serology is not needed and is often negative this early.",
[
"Lyme disease",
"/diseases/#dz-lyme"
]
],
[
"A group of students swam in Lake Malawi. Five weeks later one has fever, urticaria, dry cough and an eosinophil count of 3.5.",
"What is the most likely diagnosis?",
[
"Schistosomiasis (Katayama syndrome)",
"Strongyloides",
"Malaria",
"Dengue"
],
0,
"Freshwater contact in Africa, then fever, urticaria, cough and eosinophilia 2 to 8 weeks later, is acute schistosomiasis. Serology may take 3 months to turn positive; screen the rest of the group.",
[
"Schistosomiasis",
"/diseases/#dz-schisto"
]
],
[
"A man who grew up in rural Jamaica is about to start high-dose prednisolone for vasculitis. He has intermittent itchy, fast-moving linear wheals on his buttocks and an eosinophilia.",
"What is the most likely diagnosis?",
[
"Strongyloides",
"Scabies",
"Schistosomiasis",
"Lyme disease"
],
0,
"Larva currens with eosinophilia in someone from the tropics, decades on, is Strongyloides. Test and treat with ivermectin before steroids to prevent hyperinfection.",
[
"Strongyloides",
"/diseases/#dz-strongyloides"
]
],
[
"A nurse returns from an Ebola outbreak response in DRC. Eight days later she has fever, myalgia and diarrhoea. Malaria test negative.",
"What is the most likely diagnosis?",
[
"Viral haemorrhagic fever",
"Malaria",
"Enteric fever",
"Norovirus"
],
0,
"Fever within 21 days of care for patients in an Ebola outbreak is a high VHF risk. Isolate, do the VHF risk assessment and call the infection specialist and the Imported Fever Service.",
[
"Viral haemorrhagic fever",
"/diseases/#dz-vhf"
]
],
[
"A backpacker was licked on an open graze by a stray dog in Bangkok 2 weeks ago and had no treatment. She is now well and asking what infection she is at risk of.",
"What is the most likely diagnosis?",
[
"Rabies",
"Pasteurella cellulitis",
"Tetanus",
"Leptospirosis"
],
0,
"Thailand is a rabies-risk country and a lick on broken skin is a category II–III exposure. She needs urgent post-exposure vaccine and a risk assessment for immunoglobulin via UKHSA.",
[
"Rabies exposure",
"/diseases/#dz-rabies"
]
],
[
"A woman 28 weeks pregnant has a flu-like illness with fever and back ache a fortnight after eating soft unpasteurised cheese. Blood cultures grow Gram-positive bacilli.",
"What is the most likely diagnosis?",
[
"Listeriosis",
"Group B strep",
"Q fever",
"Bacterial meningitis"
],
0,
"Gram-positive bacilli in blood in pregnancy, after soft cheese or deli food, is Listeria until shown otherwise. Treat with high-dose amoxicillin (cephalosporins have no activity).",
[
"Listeriosis",
"/diseases/#dz-listeria"
]
],
[
"A man who moved from Somalia 2 years ago has 3 months of cough, night sweats and weight loss. Chest X-ray shows right upper lobe cavitation.",
"What is the most likely diagnosis?",
[
"Tuberculosis",
"Community-acquired pneumonia",
"Aspergillosis",
"Aspiration pneumonia"
],
0,
"Weeks of cough, sweats and weight loss with upper-lobe cavitation in someone from a high-incidence country is pulmonary TB. Isolate, send 3 sputum samples for smear, culture and NAAT.",
[
"Tuberculosis",
"/diseases/#dz-tb"
]
],
[
"An unvaccinated teacher came back from Morocco a month ago. She has nausea, dark urine, jaundice and ALT 2,400.",
"What is the most likely diagnosis?",
[
"Hepatitis A",
"Hepatitis B",
"Leptospirosis",
"Malaria"
],
0,
"Acute hepatitis 2 to 6 weeks after travel to an endemic area without vaccination is most likely hepatitis A. Send HAV IgM; notify, and vaccinate household contacts.",
[
"Hepatitis A",
"/diseases/#dz-hepa"
]
],
[
"A 60-year-old man who has not travelled has jaundice and ALT 1,800. He often eats undercooked pork sausages. HAV IgM and HBsAg are negative.",
"What is the most likely diagnosis?",
[
"Hepatitis E",
"Hepatitis C",
"Hepatitis A",
"Liver abscess"
],
0,
"In the UK hepatitis E genotype 3 is the commonest acute viral hepatitis and comes from undercooked pork. Send HEV IgM and PCR; it can become chronic in the immunosuppressed.",
[
"Hepatitis E",
"/diseases/#dz-hepe"
]
],
[
"A 25-year-old man returns from a holiday in Thailand where he had unprotected sex. Three months later he has jaundice and ALT 3,000.",
"What is the most likely diagnosis?",
[
"Hepatitis B",
"Hepatitis A",
"Hepatitis E",
"Glandular fever (EBV)"
],
0,
"Acute hepatitis 6 weeks to 6 months after unprotected sex suggests hepatitis B. Send HBsAg and anti-HBc IgM, and test for HIV, syphilis and hepatitis C.",
[
"Hepatitis B",
"/diseases/#dz-hepb"
]
],
[
"A man who injected drugs in his twenties is found to have ALT 110 and a platelet count of 130 on routine bloods. He feels well.",
"What is the most likely diagnosis?",
[
"Hepatitis C",
"Hepatitis A",
"Hepatitis E",
"Brucellosis"
],
0,
"Past injecting drug use is the main UK risk for hepatitis C, which is usually silent for years. Test for HCV antibody with reflex RNA; treatment cures over 95%.",
[
"Hepatitis C",
"/diseases/#dz-hepc"
]
],
[
"A man returns from trekking in Nepal with 3 weeks of bloating, sulphurous burps and loose, greasy stools. No fever or blood.",
"What is the most likely diagnosis?",
[
"Giardiasis",
"Shigella",
"Campylobacter",
"Enteric fever"
],
0,
"Prolonged non-bloody diarrhoea with bloating, malabsorption and eggy burps after drinking untreated water is giardiasis. Send stool antigen or PCR; treat with metronidazole or tinidazole.",
[
"Giardiasis",
"/diseases/#dz-giardia"
]
],
[
"A man who has sex with men has fever, abdominal cramps and bloody diarrhoea with no travel. Two partners have similar symptoms.",
"What is the most likely diagnosis?",
[
"Shigella",
"Campylobacter",
"Norovirus",
"C. difficile infection"
],
0,
"Shigella spreads sexually between men, often with multidrug resistance. Send stool culture so susceptibilities guide treatment, and offer a sexual health screen.",
[
"Shigella",
"/diseases/#dz-shigella"
]
],
[
"A 5-year-old has bloody diarrhoea 4 days after a petting farm visit. Bloods show haemoglobin 82, platelets 40 and creatinine 140.",
"What is the most likely diagnosis?",
[
"STEC (E. coli O157)",
"Shigella",
"Campylobacter",
"Salmonella"
],
0,
"Bloody diarrhoea after a farm visit, then anaemia, thrombocytopenia and AKI, is STEC with haemolytic uraemic syndrome. Avoid antibiotics and antimotility drugs; notify urgently.",
[
"STEC (E. coli O157)",
"/diseases/#dz-stec"
]
],
[
"A man has fever, severe cramping abdominal pain and bloody diarrhoea 3 days after a barbecue with undercooked chicken.",
"What is the most likely diagnosis?",
[
"Campylobacter",
"STEC (E. coli O157)",
"Norovirus",
"Giardiasis"
],
0,
"Campylobacter is the commonest bacterial gastroenteritis in the UK, usually from poultry, with an incubation of 2 to 5 days. Most need no antibiotics.",
[
"Campylobacter",
"/diseases/#dz-campylobacter"
]
],
[
"Eighteen people at a wedding have fever, vomiting and diarrhoea 12 to 36 hours after a buffet that included homemade mayonnaise made with raw eggs.",
"What is the most likely diagnosis?",
[
"Non-typhoidal Salmonella",
"Norovirus",
"Campylobacter",
"Enteric fever"
],
0,
"An incubation of 12 to 72 hours with fever and diarrhoea after raw egg points to non-typhoidal Salmonella. Notify the health protection team; antibiotics only for severe disease or high risk.",
[
"Non-typhoidal Salmonella",
"/diseases/#dz-salmonella"
]
],
[
"On a care home unit 12 residents and 4 staff develop sudden projectile vomiting and watery diarrhoea over 2 days in January. Each recovers in 48 hours.",
"What is the most likely diagnosis?",
[
"Norovirus",
"C. difficile infection",
"Salmonella",
"Campylobacter"
],
0,
"Explosive vomiting and diarrhoea in winter, an incubation of 12 to 48 hours, short illness and staff affected is norovirus. Close the unit to admissions and clean with chlorine.",
[
"Norovirus",
"/diseases/#dz-norovirus"
]
],
[
"A woman on day 6 of co-amoxiclav for pneumonia has 6 watery stools a day, fever and WCC 19.",
"What is the most likely diagnosis?",
[
"C. difficile infection",
"Norovirus",
"Diverticulitis",
"Salmonella"
],
0,
"New diarrhoea after antibiotics with fever and a raised white count is C. difficile until shown otherwise. Send stool for GDH and toxin, isolate, and stop unnecessary antibiotics. WCC over 15 marks severe disease.",
[
"Clostridioides difficile infection",
"/diseases/#dz-cdiff"
]
],
[
"A man returns from a hotel stay in Spain with fever, confusion, diarrhoea and right lower lobe consolidation. Sodium is 126.",
"What is the most likely diagnosis?",
[
"Legionnaires’ disease",
"Community-acquired pneumonia (pneumococcal)",
"Q fever",
"Influenza"
],
0,
"Pneumonia after a hotel stay, with hyponatraemia, confusion and diarrhoea, suggests Legionella. Send a urinary antigen and a sputum for culture and PCR; add a macrolide or quinolone.",
[
"Legionnaires’ disease",
"/diseases/#dz-legionella"
]
],
[
"A 30-year-old has had a cough for 5 weeks with bouts that end in a whoop and vomiting. Between bouts she feels well.",
"What is the most likely diagnosis?",
[
"Whooping cough (pertussis)",
"Influenza",
"Tuberculosis",
"Community-acquired pneumonia"
],
0,
"Paroxysmal cough over 2 weeks with whoop or post-tussive vomiting is pertussis. After 3 weeks culture is unlikely to help: use anti-pertussis toxin IgG in oral fluid or serum. Notify.",
[
"Whooping cough (pertussis)",
"/diseases/#dz-pertussis"
]
],
[
"In January a care home resident develops sudden fever, myalgia and dry cough. Three other residents have the same symptoms.",
"What is the most likely diagnosis?",
[
"Influenza",
"COVID-19",
"Legionnaires’ disease",
"Norovirus"
],
0,
"Abrupt fever and myalgia in winter in a closed setting is influenza until tested. Send a respiratory viral PCR and start oseltamivir for those at risk without waiting.",
[
"Influenza",
"/diseases/#dz-influenza"
]
],
[
"A man found collapsed after an alcohol binge has fever and right lower lobe consolidation 2 days later.",
"What is the most likely diagnosis?",
[
"Aspiration pneumonia",
"Legionnaires’ disease",
"Tuberculosis",
"Empyema"
],
0,
"Reduced consciousness then right lower lobe consolidation (the right main bronchus is more vertical) suggests aspiration. Most cases are covered by standard pneumonia treatment.",
[
"Aspiration pneumonia",
"/diseases/#dz-aspiration"
]
],
[
"A man treated for pneumonia for a week still spikes fevers. Ultrasound shows a loculated pleural effusion; aspirate pH is 7.0.",
"What is the most likely diagnosis?",
[
"Empyema and parapneumonic effusion",
"Hospital-acquired pneumonia",
"Tuberculosis",
"Aspergillosis"
],
0,
"Ongoing fever with a pleural fluid pH under 7.2 means a complicated parapneumonic effusion or empyema. It needs a chest drain, and prolonged antibiotics.",
[
"Empyema and parapneumonic effusion",
"/diseases/#dz-empyema"
]
],
[
"A man with untreated HIV (CD4 40) has 3 weeks of dry cough and breathlessness. He desaturates to 86% on walking. Chest X-ray shows bilateral perihilar ground glass.",
"What is the most likely diagnosis?",
[
"Pneumocystis pneumonia",
"Tuberculosis",
"Community-acquired pneumonia",
"Influenza"
],
0,
"Subacute dry cough, exertional desaturation and diffuse ground glass at a CD4 under 200 is PCP. Send induced sputum or BAL PCR and β-D-glucan; treat with co-trimoxazole plus steroids if hypoxic.",
[
"Pneumocystis pneumonia (PCP/PJP)",
"/diseases/#dz-pjp"
]
],
[
"A woman with advanced HIV has 2 weeks of worsening headache and mild confusion. The LP opening pressure is 34 cm H2O.",
"What is the most likely diagnosis?",
[
"Cryptococcal meningitis",
"Bacterial meningitis",
"Brain abscess",
"Encephalitis"
],
0,
"Subacute headache with high opening pressure in advanced HIV is cryptococcal meningitis. Send CSF cryptococcal antigen. Manage raised pressure with repeated LPs.",
[
"Cryptococcal meningitis",
"/diseases/#dz-crypto"
]
],
[
"A man 2 weeks into induction chemotherapy for AML is still neutropenic and febrile on broad-spectrum antibiotics. CT chest shows nodules with a halo sign.",
"What is the most likely diagnosis?",
[
"Invasive aspergillosis",
"Pneumocystis pneumonia",
"Candidaemia",
"Tuberculosis"
],
0,
"Persistent neutropenic fever with nodules and a halo sign on CT suggests invasive aspergillosis. Send serum galactomannan and consider BAL; start voriconazole or another mould-active azole.",
[
"Invasive aspergillosis",
"/diseases/#dz-aspergillosis"
]
],
[
"A patient on ICU after a bowel perforation, with a central line and TPN, is febrile on meropenem. Serum β-D-glucan is strongly positive.",
"What is the most likely diagnosis?",
[
"Candidaemia",
"Gram-negative bacteraemia",
"Invasive aspergillosis",
"C. difficile infection"
],
0,
"Abdominal surgery, a central line, TPN and broad-spectrum antibiotics are the classic risks for Candida bloodstream infection. Take cultures, remove the line, start an echinocandin and do eye and echo checks.",
[
"Candidaemia",
"/diseases/#dz-candidaemia"
]
],
[
"A woman 8 days after chemotherapy for breast cancer has a temperature of 38.4 °C. Neutrophils are 0.2. She has no focus.",
"What is the most likely diagnosis?",
[
"Neutropenic sepsis",
"Invasive aspergillosis",
"Line infection",
"Candidaemia"
],
0,
"Fever with neutrophils under 0.5 after chemotherapy is neutropenic sepsis. Give IV piperacillin–tazobactam within an hour of arrival; do not wait for the count.",
[
"Neutropenic sepsis",
"/diseases/#dz-neutsep"
]
],
[
"A student in halls has had fever and headache for 12 hours and is now drowsy with neck stiffness and a non-blanching rash.",
"What is the most likely diagnosis?",
[
"Bacterial meningitis",
"Encephalitis",
"Measles",
"Viral haemorrhagic fever"
],
0,
"Fever, headache, neck stiffness and a non-blanching rash is meningococcal disease. Give IV ceftriaxone at once; take blood cultures and meningococcal PCR, but do not delay treatment for an LP.",
[
"Bacterial meningitis",
"/diseases/#dz-meningitis"
]
],
[
"A 50-year-old woman has 3 days of fever, odd behaviour and word-finding difficulty, then a seizure. MRI shows a left temporal lobe abnormality.",
"What is the most likely diagnosis?",
[
"Encephalitis",
"Bacterial meningitis",
"Brain abscess",
"Cryptococcal meningitis"
],
0,
"Fever with altered behaviour, seizure and temporal lobe changes is herpes simplex encephalitis until shown otherwise. Start IV aciclovir straight away and send CSF HSV PCR.",
[
"Encephalitis",
"/diseases/#dz-encephalitis"
]
],
[
"A man with a recent dental abscess has 2 weeks of worsening headache and a new left-sided weakness. He is afebrile. CT shows a ring-enhancing lesion.",
"What is the most likely diagnosis?",
[
"Brain abscess",
"Bacterial meningitis",
"Encephalitis",
"Cryptococcal meningitis"
],
0,
"Headache with a focal deficit and a ring-enhancing lesion, after a dental or sinus source, is a brain abscess; fever is often absent. Discuss with neurosurgery for aspiration before antibiotics if possible.",
[
"Brain abscess",
"/diseases/#dz-brainabscess"
]
],
[
"A man who injects drugs has a fortnight of fever and breathlessness. A new murmur is heard; chest X-ray shows multiple cavitating nodules.",
"What is the most likely diagnosis?",
[
"Infective endocarditis",
"Tuberculosis",
"Community-acquired pneumonia",
"Aspergillosis"
],
0,
"Fever in someone who injects drugs, with a murmur and septic pulmonary emboli, is right-sided (tricuspid) endocarditis, usually S. aureus. Take 3 sets of blood cultures and arrange echo.",
[
"Infective endocarditis",
"/diseases/#dz-ie"
]
],
[
"A haemodialysis patient with a tunnelled line has rigors during dialysis. Blood cultures grow Gram-positive cocci in clusters, coagulase-positive.",
"What is the most likely diagnosis?",
[
"Staphylococcus aureus bacteraemia",
"Line infection with coagulase-negative staph",
"Infective endocarditis (streptococcal)",
"Candidaemia"
],
0,
"Coagulase-positive cocci in clusters is S. aureus. Every S. aureus bacteraemia needs repeat cultures, a source search, echo, and at least 14 days of IV treatment; remove the line.",
[
"Staphylococcus aureus bacteraemia",
"/diseases/#dz-sab"
]
],
[
"A woman on home TPN through a Hickman line has fever and rigors starting minutes after each line flush. Line cultures flag positive 3 hours before peripheral cultures.",
"What is the most likely diagnosis?",
[
"Line infection (catheter-related bloodstream infection)",
"Infective endocarditis",
"Pyelonephritis",
"Candidaemia"
],
0,
"Rigors on flushing, and a line culture positive 2 hours or more before the peripheral one (differential time to positivity), point to a catheter-related bloodstream infection.",
[
"Line infection (catheter-related bloodstream infection)",
"/diseases/#dz-crbsi"
]
],
[
"A 78-year-old woman with a long-term catheter is confused and hypotensive. Blood cultures grow Gram-negative rods; the urine dip is strongly positive.",
"What is the most likely diagnosis?",
[
"Gram-negative bacteraemia (urinary source)",
"Staphylococcus aureus bacteraemia",
"Candidaemia",
"C. difficile infection"
],
0,
"Gram-negative rods in blood with a urinary catheter and positive urine is a urosepsis bacteraemia, usually E. coli or Klebsiella. Change the catheter and tailor to susceptibilities.",
[
"Gram-negative bacteraemia",
"/diseases/#dz-gnb"
]
],
[
"A woman with known gallstones has fever with rigors, right upper quadrant pain and jaundice. ALP and bilirubin are both high.",
"What is the most likely diagnosis?",
[
"Acute cholangitis",
"Liver abscess",
"Hepatitis A",
"Pyelonephritis"
],
0,
"Charcot’s triad of fever, right upper quadrant pain and jaundice is ascending cholangitis. It needs antibiotics and biliary drainage (ERCP) if not settling.",
[
"Acute cholangitis",
"/diseases/#dz-cholangitis"
]
],
[
"A man of Taiwanese origin with diabetes has fever and right upper quadrant pain. Ultrasound shows a 6 cm fluid-filled lesion in the right lobe of the liver, and he has new floaters in one eye. Blood cultures grow Klebsiella pneumoniae.",
"What is the most likely diagnosis?",
[
"Liver abscess",
"Acute cholangitis",
"Hepatitis E",
"Infective endocarditis"
],
0,
"Hypervirulent Klebsiella pneumoniae causes liver abscess in East Asian diabetics, with metastatic spread such as endophthalmitis. Drain, culture and get an urgent eye review.",
[
"Liver abscess",
"/diseases/#dz-liverabscess"
]
],
[
"A man with alcohol-related cirrhosis and ascites becomes more confused, with mild abdominal discomfort. Ascitic neutrophils are 480 per mm³.",
"What is the most likely diagnosis?",
[
"Spontaneous bacterial peritonitis",
"Intra-abdominal infection (secondary peritonitis)",
"C. difficile infection",
"Encephalitis"
],
0,
"An ascitic neutrophil count of 250 or more in cirrhosis is SBP. Symptoms can be subtle, such as encephalopathy alone. Treat, give albumin, and consider prophylaxis afterwards.",
[
"Spontaneous bacterial peritonitis",
"/diseases/#dz-sbp"
]
],
[
"A 64-year-old has 3 days of left iliac fossa pain, fever and tenderness. CRP 140. He opens his bowels normally.",
"What is the most likely diagnosis?",
[
"Diverticulitis",
"Acute cholangitis",
"Pyelonephritis",
"C. difficile infection"
],
0,
"Left iliac fossa pain with fever in an older adult is diverticulitis. Uncomplicated disease in a well patient may not need antibiotics; CT if severe or not settling.",
[
"Diverticulitis",
"/diseases/#dz-diverticulitis"
]
],
[
"A 45-year-old has had epigastric pain for 3 months. He has no alarm features and is not on NSAIDs. A stool antigen test is positive.",
"What is the most likely diagnosis?",
[
"Helicobacter pylori",
"Diverticulitis",
"Giardiasis",
"Acute cholangitis"
],
0,
"A positive stool antigen in dyspepsia without alarm features confirms H. pylori. Stop PPIs 2 weeks before testing; treat with triple therapy for 7 days.",
[
"Helicobacter pylori",
"/diseases/#dz-hpylori"
]
],
[
"A 25-year-old woman has 2 days of dysuria, then fever, rigors, loin pain and vomiting. She is tender in the right renal angle.",
"What is the most likely diagnosis?",
[
"Pyelonephritis",
"Lower UTI (cystitis)",
"PID",
"Acute cholangitis"
],
0,
"Urinary symptoms with fever, loin pain and renal angle tenderness is pyelonephritis. Send urine culture (and blood cultures if unwell); first-line oral options are cefalexin or ciprofloxacin.",
[
"Pyelonephritis",
"/diseases/#dz-pyelo"
]
],
[
"A healthy 30-year-old non-pregnant woman has 2 days of dysuria, frequency and suprapubic discomfort. No fever, no vaginal discharge.",
"What is the most likely diagnosis?",
[
"Lower UTI (cystitis)",
"Pyelonephritis",
"Chlamydia",
"Vulvovaginal candidiasis"
],
0,
"Two or more of dysuria, nocturia and cloudy urine without discharge in a woman under 65 is likely cystitis. Diagnose on symptoms and treat with 3 days of nitrofurantoin.",
[
"Lower UTI (cystitis)",
"/diseases/#dz-cystitis"
]
],
[
"A 55-year-old man has fever, perineal pain, dysuria and difficulty passing urine. Rectal examination finds an exquisitely tender prostate.",
"What is the most likely diagnosis?",
[
"Acute prostatitis",
"Pyelonephritis",
"Epididymo-orchitis",
"Gonorrhoea"
],
0,
"Fever with perineal pain, urinary symptoms and a tender, boggy prostate is acute bacterial prostatitis. Send urine culture; treat with a quinolone such as ciprofloxacin.",
[
"Acute prostatitis",
"/diseases/#dz-prostatitis"
]
],
[
"A 22-year-old man has a 2-day history of one-sided scrotal pain and swelling with urethral discharge.",
"What is the most likely diagnosis?",
[
"Epididymo-orchitis",
"Mumps",
"Acute prostatitis",
"Syphilis"
],
0,
"Gradual unilateral scrotal pain with urethral discharge in a young man is epididymo-orchitis, usually from chlamydia or gonorrhoea. Exclude torsion; send NAAT and treat for both.",
[
"Epididymo-orchitis",
"/diseases/#dz-epididymo"
]
],
[
"A man has 3 days of purulent urethral discharge and dysuria after unprotected sex with a new partner. Urethral Gram stain shows intracellular Gram-negative diplococci.",
"What is the most likely diagnosis?",
[
"Gonorrhoea",
"Chlamydia",
"Trichomoniasis",
"Genital herpes"
],
0,
"Gram-negative intracellular diplococci on urethral microscopy is gonorrhoea. Take a culture for susceptibilities before giving ceftriaxone 1 g IM.",
[
"Gonorrhoea",
"/diseases/#dz-gonorrhoea"
]
],
[
"A man has a painless ulcer on his penis that has healed. Six weeks later he has a non-itchy rash on his trunk, palms and soles.",
"What is the most likely diagnosis?",
[
"Syphilis",
"Genital herpes",
"Mpox",
"Scabies"
],
0,
"A painless chancre followed by a palm and sole rash is primary then secondary syphilis. Send syphilis serology (treponemal EIA, then RPR); treat with benzathine penicillin.",
[
"Syphilis",
"/diseases/#dz-syphilis"
]
],
[
"A 20-year-old woman has several painful shallow ulcers on the vulva, dysuria and fever with tender inguinal nodes.",
"What is the most likely diagnosis?",
[
"Genital herpes",
"Syphilis",
"Chlamydia",
"Bacterial vaginosis"
],
0,
"Multiple painful genital ulcers with systemic upset is primary genital herpes. Swab for HSV PCR and start aciclovir within 5 days of onset.",
[
"Genital herpes",
"/diseases/#dz-herpes"
]
],
[
"A 24-year-old woman has lower abdominal pain, deep dyspareunia and fever. On exam there is cervical motion tenderness. Pregnancy test negative.",
"What is the most likely diagnosis?",
[
"Pelvic inflammatory disease",
"Lower UTI (cystitis)",
"Diverticulitis",
"Bacterial vaginosis"
],
0,
"Lower abdominal pain with cervical motion or adnexal tenderness in a sexually active woman is PID. Treat empirically; a negative chlamydia or gonorrhoea test does not exclude it.",
[
"Pelvic inflammatory disease",
"/diseases/#dz-pid"
]
],
[
"A woman has a frothy, yellow-green, offensive vaginal discharge with vulval itch. The cervix has punctate haemorrhages.",
"What is the most likely diagnosis?",
[
"Trichomoniasis",
"Bacterial vaginosis",
"Vulvovaginal candidiasis",
"Gonorrhoea"
],
0,
"Frothy green-yellow discharge and a ‘strawberry cervix’ suggest Trichomonas vaginalis. Confirm with NAAT; treat with metronidazole and treat partners.",
[
"Trichomoniasis",
"/diseases/#dz-trich"
]
],
[
"A woman has a thin, grey, fishy-smelling discharge that is worse after sex. Vaginal pH is 5.5. No itch.",
"What is the most likely diagnosis?",
[
"Bacterial vaginosis",
"Vulvovaginal candidiasis",
"Trichomoniasis",
"Chlamydia"
],
0,
"Thin grey discharge with a fishy odour and pH over 4.5 is bacterial vaginosis. It is not sexually transmitted, so partners do not need treatment.",
[
"Bacterial vaginosis",
"/diseases/#dz-bv"
]
],
[
"A woman recently treated with antibiotics has vulval itch and soreness with a thick white non-offensive discharge. Vaginal pH is 4.",
"What is the most likely diagnosis?",
[
"Vulvovaginal candidiasis",
"Bacterial vaginosis",
"Trichomoniasis",
"Genital herpes"
],
0,
"Itch with thick white discharge and a normal pH (4.5 or below) is thrush. Treat with oral fluconazole 150 mg or a clotrimazole pessary.",
[
"Vulvovaginal candidiasis",
"/diseases/#dz-vvc"
]
],
[
"A 19-year-old woman has postcoital bleeding and a mucopurulent cervicitis. Her partner has dysuria.",
"What is the most likely diagnosis?",
[
"Chlamydia",
"Bacterial vaginosis",
"Vulvovaginal candidiasis",
"Trichomoniasis"
],
0,
"Chlamydia is the commonest bacterial STI in the UK and often presents with cervicitis and postcoital bleeding. Send a vulvovaginal NAAT; treat with doxycycline for 7 days.",
[
"Chlamydia",
"/diseases/#dz-chlamydia"
]
],
[
"A man who has sex with men has fever, sore throat, a maculopapular rash and mouth ulcers 3 weeks after condomless sex. EBV and CMV IgM are negative.",
"What is the most likely diagnosis?",
[
"HIV (primary infection)",
"Glandular fever (EBV)",
"Syphilis",
"Measles"
],
0,
"A glandular fever-like illness with rash and ulcers after a recent sexual risk is primary HIV. Send a fourth-generation HIV test (antigen and antibody).",
[
"HIV (new diagnosis and PEP)",
"/diseases/#dz-hiv"
]
],
[
"A man has fever and swollen inguinal nodes, then several firm, umbilicated pustules on the genitals and perianal area after sex with new partners at a festival.",
"What is the most likely diagnosis?",
[
"Mpox",
"Genital herpes",
"Syphilis",
"Chickenpox"
],
0,
"Lymphadenopathy, then firm umbilicated lesions in the anogenital area after sexual contact, suggests mpox. Swab lesions for mpox PCR and isolate.",
[
"Mpox",
"/diseases/#dz-mpox"
]
],
[
"An unvaccinated 4-year-old has fever, cough, coryza and red eyes, and 3 days later a red maculopapular rash starting behind the ears. There are white spots on the buccal mucosa.",
"What is the most likely diagnosis?",
[
"Measles",
"Scarlet fever",
"Chickenpox",
"Glandular fever (EBV)"
],
0,
"The 3 Cs (cough, coryza, conjunctivitis), Koplik spots and a rash spreading from the head is measles. Isolate, send a saliva swab for PCR and notify on suspicion.",
[
"Measles",
"/diseases/#dz-measles"
]
],
[
"A 20-year-old student who had one MMR dose has fever and painful swelling in front of both ears. A week later he has a painful, swollen testicle.",
"What is the most likely diagnosis?",
[
"Mumps",
"Epididymo-orchitis (bacterial)",
"Glandular fever (EBV)",
"Measles"
],
0,
"Bilateral parotitis, then orchitis, in a partly vaccinated young adult is mumps. Send a saliva swab for PCR; notify. Orchitis is commoner after puberty.",
[
"Mumps",
"/diseases/#dz-mumps"
]
],
[
"A 3-year-old has fever and itchy crops of spots on the trunk: some are papules, some vesicles and some crusted.",
"What is the most likely diagnosis?",
[
"Chickenpox (varicella)",
"Impetigo",
"Scabies",
"Mpox"
],
0,
"Lesions at different stages (papules, vesicles, crusts) spreading in crops, mainly on the trunk, are chickenpox. Infectious until all lesions have crusted over.",
[
"Chickenpox (varicella)",
"/diseases/#dz-chickenpox"
]
],
[
"A 74-year-old has burning pain in a band around the left side of her chest, then 2 days later a vesicular rash that stops at the midline.",
"What is the most likely diagnosis?",
[
"Shingles (herpes zoster)",
"Cellulitis",
"Chickenpox",
"Impetigo"
],
0,
"Pain then a vesicular rash in one dermatome, not crossing the midline, is shingles. Antivirals help most within 72 hours of rash onset.",
[
"Shingles (herpes zoster)",
"/diseases/#dz-shingles"
]
],
[
"A 6-year-old has a sore throat, fever and a sandpaper-like rash on the trunk with flushed cheeks and a strawberry tongue.",
"What is the most likely diagnosis?",
[
"Scarlet fever",
"Measles",
"Glandular fever (EBV)",
"Toxic shock syndrome"
],
0,
"A rough sandpaper rash with a strawberry tongue after a sore throat is scarlet fever, from group A strep. Treat with penicillin V for 10 days and notify.",
[
"Scarlet fever and invasive group A strep",
"/diseases/#dz-scarlet"
]
],
[
"A 19-year-old woman using tampons has sudden high fever, vomiting, a diffuse red sunburn-like rash and BP 80/40.",
"What is the most likely diagnosis?",
[
"Toxic shock syndrome",
"Bacterial meningitis",
"Scarlet fever",
"Measles"
],
0,
"Fever, shock and an erythrodermic rash with a retained tampon is staphylococcal toxic shock. Remove the source, give a cell-wall antibiotic plus clindamycin, and consider IVIG.",
[
"Toxic shock syndrome",
"/diseases/#dz-tss"
]
],
[
"An 18-year-old has 10 days of sore throat with exudates, fever, tiredness and posterior neck nodes. He develops a widespread rash after amoxicillin. ALT is 180.",
"What is the most likely diagnosis?",
[
"Glandular fever (EBV)",
"Sore throat (tonsillitis, strep)",
"Scarlet fever",
"Primary HIV infection"
],
0,
"Exudative tonsillitis with posterior nodes, mild hepatitis and a rash after amoxicillin is classic EBV. Send a heterophile (Monospot) test or EBV serology; advise no contact sport.",
[
"Glandular fever (EBV)",
"/diseases/#dz-ebv"
]
],
[
"A 25-year-old has a 2-day sore throat with fever, tonsillar exudate and tender anterior neck nodes. No cough.",
"What is the most likely diagnosis?",
[
"Sore throat (tonsillitis, strep)",
"Glandular fever (EBV)",
"Influenza",
"Scarlet fever"
],
0,
"Fever, exudate, tender anterior nodes and no cough give a high FeverPAIN or Centor score for group A strep tonsillitis. Treat with penicillin V for 5 to 10 days.",
[
"Sore throat (tonsillitis)",
"/diseases/#dz-sorethroat"
]
],
[
"A woman has had a blocked nose and purulent discharge for 12 days, with facial pain over the cheeks that worsens on bending forward.",
"What is the most likely diagnosis?",
[
"Acute sinusitis",
"Sore throat (tonsillitis)",
"Necrotising otitis externa",
"Influenza"
],
0,
"Nasal blockage, discharge and facial pain is acute sinusitis. Most is viral and settles in 2 to 3 weeks; consider antibiotics only if symptoms are worsening or over 10 days.",
[
"Acute sinusitis",
"/diseases/#dz-sinusitis"
]
],
[
"A 72-year-old man with diabetes has 6 weeks of severe ear pain worse at night and otorrhoea, despite ear drops. There is granulation tissue in the canal.",
"What is the most likely diagnosis?",
[
"Necrotising (malignant) otitis externa",
"Acute sinusitis",
"Brain abscess",
"Shingles (Ramsay Hunt)"
],
0,
"Severe night-time ear pain, granulation tissue and diabetes in an older man is necrotising otitis externa, usually Pseudomonas. Get CT or MRI and urgent ENT input; it needs prolonged anti-pseudomonal treatment.",
[
"Necrotising (malignant) otitis externa",
"/diseases/#dz-otitisext"
]
],
[
"A 60-year-old has a hot, red, swollen, tender left lower leg with fever. The right leg is normal.",
"What is the most likely diagnosis?",
[
"Cellulitis and erysipelas",
"Necrotising fasciitis",
"Shingles",
"Lyme disease"
],
0,
"A unilateral hot, red, tender leg with fever is cellulitis. Bilateral redness is usually not. Mark the margin and treat with flucloxacillin.",
[
"Cellulitis and erysipelas",
"/diseases/#dz-cellulitis"
]
],
[
"A man with diabetes has a red, swollen thigh with pain far worse than the skin looks, rising lactate, and crepitus under the skin.",
"What is the most likely diagnosis?",
[
"Necrotising fasciitis",
"Cellulitis and erysipelas",
"Diabetic foot infection",
"Septic arthritis"
],
0,
"Pain out of proportion, rapid progression, systemic toxicity and crepitus mean necrotising fasciitis. It needs immediate surgical debridement, not just antibiotics.",
[
"Necrotising fasciitis",
"/diseases/#dz-necfasc"
]
],
[
"A woman was bitten on the hand by her cat yesterday. The bite is now red, swollen and very painful, with spreading redness.",
"What is the most likely diagnosis?",
[
"Pasteurella infection from an animal bite",
"Cellulitis (staphylococcal)",
"Necrotising fasciitis",
"Rabies"
],
0,
"Rapid-onset infection within 24 hours of a cat or dog bite is usually Pasteurella. Treat with co-amoxiclav; hand bites may need surgical review.",
[
"Human and animal bites",
"/diseases/#dz-bites"
]
],
[
"A man with diabetes has a deep ulcer on his first metatarsal head. A probe touches bone and the toe is red and swollen.",
"What is the most likely diagnosis?",
[
"Diabetic foot infection with osteomyelitis",
"Cellulitis and erysipelas",
"Septic arthritis",
"Necrotising fasciitis"
],
0,
"A positive probe-to-bone test in a diabetic foot ulcer strongly suggests osteomyelitis. Get an X-ray or MRI and deep tissue or bone samples for culture.",
[
"Diabetic foot infection",
"/diseases/#dz-diabeticfoot"
]
],
[
"A 5-year-old has golden, crusted sores around his nose and mouth. He is otherwise well.",
"What is the most likely diagnosis?",
[
"Impetigo",
"Chickenpox",
"Shingles",
"Scabies"
],
0,
"Honey-coloured crusts around the nose and mouth are impetigo. For a few localised lesions use hydrogen peroxide cream; use fusidic acid only if that is unsuitable.",
[
"Impetigo",
"/diseases/#dz-impetigo"
]
],
[
"A young rugby player has his third boil in 6 months, and two teammates have had abscesses too.",
"What is the most likely diagnosis?",
[
"PVL Staphylococcus aureus",
"Impetigo",
"Cellulitis",
"Scabies"
],
0,
"Recurrent boils and abscesses, with spread through close contact sports, suggests PVL-producing S. aureus. Send a swab for PVL testing; decolonise after the infection settles.",
[
"PVL Staphylococcus aureus",
"/diseases/#dz-pvl"
]
],
[
"A care home resident has had an intensely itchy rash for weeks, worse at night, with burrows between the fingers. Several staff are now itching.",
"What is the most likely diagnosis?",
[
"Scabies",
"Impetigo",
"Chickenpox",
"Shingles"
],
0,
"Nocturnal itch, burrows in finger webs and spread among contacts is scabies. Treat all contacts at the same time with permethrin; crusted scabies needs oral ivermectin as well.",
[
"Scabies",
"/diseases/#dz-scabies"
]
],
[
"A 70-year-old has a hot, swollen, painful right knee for 1 day and cannot bear weight. Temperature 38.5 °C. She has rheumatoid arthritis.",
"What is the most likely diagnosis?",
[
"Septic arthritis",
"Prosthetic joint infection",
"Cellulitis",
"Vertebral osteomyelitis"
],
0,
"An acute hot, swollen joint with fever is septic until proven otherwise. Aspirate before antibiotics for Gram stain, culture and crystals; rheumatoid arthritis is a risk factor.",
[
"Septic arthritis",
"/diseases/#dz-septicarthritis"
]
],
[
"A woman had a hip replacement 2 years ago. Over 4 months she has had increasing hip pain and now a sinus tract draining from the scar.",
"What is the most likely diagnosis?",
[
"Prosthetic joint infection",
"Septic arthritis (native joint)",
"Cellulitis",
"Vertebral osteomyelitis"
],
0,
"A sinus tract communicating with a prosthesis confirms prosthetic joint infection. Get orthopaedic input and multiple intraoperative samples; avoid antibiotics before sampling if stable.",
[
"Prosthetic joint infection",
"/diseases/#dz-pji"
]
],
[
"A man who had an E. coli bacteraemia 6 weeks ago now has constant thoracic back pain, worse at night, with fever. CRP 120.",
"What is the most likely diagnosis?",
[
"Vertebral osteomyelitis and discitis",
"Tuberculosis",
"Brucellosis",
"Pyelonephritis"
],
0,
"New back pain with fever after a bacteraemia is vertebral osteomyelitis. Get an MRI of the whole spine and a biopsy if blood cultures are negative; treat for 6 weeks.",
[
"Vertebral osteomyelitis and discitis",
"/diseases/#dz-vertebral"
]
],
[
"A woman on day 8 of a hip fracture admission develops fever, purulent sputum and new left lower lobe consolidation.",
"What is the most likely diagnosis?",
[
"Hospital-acquired pneumonia",
"Community-acquired pneumonia",
"Aspiration pneumonia",
"Empyema"
],
0,
"Pneumonia starting 48 hours or more after admission is hospital-acquired. The choice of antibiotic depends on severity, prior antibiotics and resistance risk.",
[
"Hospital-acquired pneumonia",
"/diseases/#dz-hap"
]
],
[
"A man with COPD has 3 days of more breathlessness, increased sputum volume and purulent sputum. Chest X-ray shows no consolidation.",
"What is the most likely diagnosis?",
[
"COPD exacerbation (infective)",
"Community-acquired pneumonia",
"Bronchiectasis exacerbation",
"Pertussis"
],
0,
"Increased breathlessness, sputum volume and purulence without consolidation is an infective COPD exacerbation. Antibiotics help most when sputum turns purulent.",
[
"COPD exacerbation (infective)",
"/diseases/#dz-copd"
]
],
[
"A woman with daily sputum and recurrent infections has worse cough and purulent sputum. Her previous sputum grew Pseudomonas aeruginosa.",
"What is the most likely diagnosis?",
[
"Bronchiectasis exacerbation",
"COPD exacerbation",
"Tuberculosis",
"Aspergillosis"
],
0,
"Chronic sputum, recurrent infection and Pseudomonas colonisation fit bronchiectasis. Send sputum before antibiotics and treat for 14 days, guided by previous cultures.",
[
"Bronchiectasis exacerbation",
"/diseases/#dz-bronchiectasis"
]
],
[
"A man has fever, cough and loss of smell, then on day 8 increasing breathlessness. Chest X-ray shows bilateral peripheral ground glass.",
"What is the most likely diagnosis?",
[
"COVID-19",
"Pneumocystis pneumonia",
"Legionnaires’ disease",
"Influenza"
],
0,
"Anosmia, then hypoxia in the second week with bilateral peripheral ground glass, fits COVID-19 pneumonitis. Send a SARS-CoV-2 PCR; dexamethasone if hypoxic.",
[
"COVID-19",
"/diseases/#dz-covid"
]
],
[
"A previously well 50-year-old has 2 days of fever, productive cough and pleuritic chest pain. Chest X-ray shows right lower lobe consolidation. CURB-65 is 1.",
"What is the most likely diagnosis?",
[
"Community-acquired pneumonia",
"Empyema",
"Legionnaires’ disease",
"Tuberculosis"
],
0,
"Acute cough, fever and new consolidation in the community is CAP, usually pneumococcal. CURB-65 of 1 is low severity: amoxicillin for 5 days.",
[
"Community-acquired pneumonia",
"/diseases/#dz-cap"
]
],
[
"A man with a long-term urinary catheter has a new fever and suprapubic pain. His catheter urine always dips positive.",
"What is the most likely diagnosis?",
[
"Catheter-associated UTI",
"Acute prostatitis",
"Pyelonephritis",
"Lower UTI (cystitis)"
],
0,
"Dipsticks are always positive with a catheter, so diagnose CAUTI on symptoms. Change the catheter before taking a sample from the new one, and treat for 7 days.",
[
"Catheter-associated UTI",
"/diseases/#dz-cauti"
]
],
[
"A man had a right hemicolectomy 6 days ago. He has a fever, a tender abdomen and a fluid collection next to the anastomosis on CT.",
"What is the most likely diagnosis?",
[
"Intra-abdominal infection (anastomotic leak)",
"C. difficile infection",
"Liver abscess",
"Spontaneous bacterial peritonitis"
],
0,
"A postoperative fever with a peri-anastomotic collection suggests a leak with intra-abdominal infection. Source control (drainage) matters as much as antibiotics.",
[
"Intra-abdominal infection",
"/diseases/#dz-intraabdo"
]
],
[
"An 80-year-old is confused with fever, BP 85/50, lactate 4.5 and no obvious source after examination and urine dip.",
"What is the most likely diagnosis?",
[
"Sepsis of unknown source",
"Encephalitis",
"Neutropenic sepsis",
"C. difficile infection"
],
0,
"Hypotension and a raised lactate with suspected infection is septic shock. Take cultures and give broad-spectrum antibiotics within the hour, then keep searching for a source.",
[
"Sepsis (unknown source)",
"/diseases/#dz-sepsis"
]
],
[
"A gardener cut his hand on a rusty tool while working with manure 6 days ago. He now has jaw stiffness and painful spasms.",
"What is the most likely diagnosis?",
[
"Tetanus",
"Rabies",
"Necrotising fasciitis",
"Encephalitis"
],
0,
"Trismus and painful muscle spasms after a soil-contaminated wound is tetanus. Give human tetanus immunoglobulin, metronidazole and wound debridement; vaccinate after recovery.",
[
"Tetanus-prone wounds",
"/diseases/#dz-tetanus"
]
],
[
"A pre-operative screen in a patient booked for a hip replacement grows a Staphylococcus aureus resistant to flucloxacillin. He is well with no wound.",
"What is the most likely diagnosis?",
[
"MRSA carriage",
"Staphylococcus aureus bacteraemia",
"PVL Staphylococcus aureus",
"Prosthetic joint infection"
],
0,
"A positive screen in a well person with no infection is MRSA carriage. Decolonise with nasal mupirocin and chlorhexidine washes for 5 days before surgery, and use vancomycin or teicoplanin prophylaxis.",
[
"MRSA carriage and decolonisation",
"/diseases/#dz-mrsa"
]
],
[
"A man was admitted to hospital in India last month and is now transferred to your ward. A rectal swab grows Klebsiella with an OXA-48 carbapenemase. He has no infection.",
"What is the most likely diagnosis?",
[
"CPE carriage",
"Gram-negative bacteraemia",
"MRSA carriage",
"C. difficile infection"
],
0,
"Hospital care abroad in the past year is a key risk for carbapenemase-producing Enterobacterales. A positive rectal screen in a well patient is carriage: isolate with contact precautions.",
[
"CPE carriage",
"/diseases/#dz-cpe"
]
]
];
