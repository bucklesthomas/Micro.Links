/* Family trees for viruses, fungi and parasites, drawn by familymap.js.
   Each tree: [top group, subtitle, colour, [[family, [[genus, [leaf, ...]]]]]]. A leaf is [organism id, key] for organisms with a page
   on this site, or [name, key, note, other name] for others. Virus names follow ICTV (2024); fungi MycoBank; parasites current usage. */
window.FAM_TREES = (function () {
  function L(n, k, note, syn) { return [n, k, note, syn || '']; }
  var viruses = [
    ['dsDNA viruses', 'Baltimore group I', 'b', [
      ['Orthoherpesviridae', [
        ['Simplexvirus', [['herpes-simplex-virus-hsv-1-and-hsv-2', 'e']]],
        ['Varicellovirus', [['varicella-zoster-virus-vzv', 'e']]],
        ['Cytomegalovirus', [['cytomegalovirus-cmv', 'e']]],
        ['Lymphocryptovirus', [['epstein-barr-virus-ebv', 'e']]],
        ['Roseolovirus', [['human-herpesvirus-6-hhv-6', 'e']]],
        ['Rhadinovirus', [['human-herpesvirus-8-hhv-8', 'e']]]]],
      ['Adenoviridae', [['Mastadenovirus', [['adenovirus', 'u']]]]],
      ['Polyomaviridae', [['Betapolyomavirus', [['jc-virus', 'u'],
        L('BK polyomavirus', 'u', 'Haemorrhagic cystitis after stem cell transplant; nephropathy in kidney transplant recipients.')]]]],
      ['Papillomaviridae', [['Alphapapillomavirus', [L('Human papillomavirus (HPV)', 'u', 'Warts; high-risk types 16 and 18 cause cervical, anal and oropharyngeal cancer. Prevented by HPV vaccine.')]]]],
      ['Poxviridae', [
        ['Orthopoxvirus', [['mpox-virus', 'e'], L('Variola virus', 'e', 'Smallpox: eradicated in 1980. A high consequence infectious disease.')]],
        ['Molluscipoxvirus', [L('Molluscum contagiosum virus', 'e', 'Pearly umbilicated papules; extensive in advanced HIV.')]]]]]],
    ['ssDNA viruses', 'Baltimore group II', 'm', [
      ['Parvoviridae', [['Erythroparvovirus', [['parvovirus-b19', 'u']]]]]]],
    ['dsRNA viruses', 'Baltimore group III', 'm', [
      ['Sedoreoviridae', [['Rotavirus', [['rotavirus', 'u']]]]]]],
    ['Positive-sense RNA viruses', 'Baltimore group IV', 'g', [
      ['Picornaviridae', [
        ['Enterovirus', [['enteroviruses', 'u'],
          L('Poliovirus', 'u', 'Acute flaccid paralysis; eradication nearly complete. Vaccine-derived poliovirus has been found in London sewage.'),
          L('Rhinovirus', 'u', 'The commonest cause of the common cold; triggers asthma and COPD exacerbations.')]],
        ['Hepatovirus', [['hepatitis-a-virus-hav', 'u']]],
        ['Parechovirus', [L('Human parechovirus', 'u', 'Sepsis-like illness and meningoencephalitis in young infants.')]]]],
      ['Caliciviridae', [['Norovirus', [['norovirus', 'u']]]]],
      ['Hepeviridae', [['Paslahepevirus', [['hepatitis-e-virus-hev', 'u']]]]],
      ['Flaviviridae', [
        ['Orthoflavivirus', [['dengue-virus', 'e'], ['tick-borne-and-west-nile-encephalitis-viruses', 'e'],
          L('Zika virus', 'e', 'Mild illness; congenital microcephaly after infection in pregnancy. Also sexually transmitted.'),
          L('Yellow fever virus', 'e', 'Hepatitis and haemorrhage; vaccine-preventable (certificate needed for some countries).'),
          L('Japanese encephalitis virus', 'e', 'Mosquito-borne encephalitis in rural Asia; vaccine-preventable.')]],
        ['Hepacivirus', [['hepatitis-c-virus-hcv', 'e']]]]],
      ['Matonaviridae', [['Rubivirus', [['rubella-virus', 'e']]]]],
      ['Togaviridae', [['Alphavirus', [['chikungunya-and-zika-viruses', 'e']]]]],
      ['Coronaviridae', [['Betacoronavirus', [['sars-cov-2-covid-19', 'e'],
        L('MERS coronavirus', 'e', 'Camel-associated severe pneumonia in the Arabian peninsula; a high consequence infectious disease.')]]]]]],
    ['Negative-sense RNA viruses', 'Baltimore group V', 'r', [
      ['Orthomyxoviridae', [['Alphainfluenzavirus', [['influenza', 'e'],
        L('Avian influenza A(H5N1)', 'e', 'Bird flu: severe human cases after poultry or dairy cattle contact; a high consequence infectious disease.')]]]],
      ['Paramyxoviridae', [
        ['Morbillivirus', [['measles-virus', 'e']]],
        ['Orthorubulavirus', [['mumps-virus', 'e']]],
        ['Respirovirus', [L('Parainfluenza viruses 1 and 3', 'e', 'Croup in children; pneumonia after stem cell transplant.')]]]],
      ['Pneumoviridae', [
        ['Orthopneumovirus', [['respiratory-syncytial-virus-rsv', 'e']]],
        ['Metapneumovirus', [['human-metapneumovirus-and-parainfluenza', 'e']]]]],
      ['Rhabdoviridae', [['Lyssavirus', [['rabies-virus', 'e'],
        L('European bat lyssaviruses', 'e', 'Rabies-like illness after UK bat bites: give post-exposure treatment.')]]]],
      ['Filoviridae', [
        ['Orthoebolavirus', [['viral-haemorrhagic-fever-viruses', 'e']]],
        ['Orthomarburgvirus', [L('Marburg virus', 'e', 'Viral haemorrhagic fever from African fruit bats and mines; a high consequence infectious disease.')]]]],
      ['Arenaviridae', [['Mammarenavirus', [L('Lassa virus', 'e', 'Lassa fever, West Africa (rodent excreta). Ribavirin; a high consequence infectious disease.')]]]],
      ['Nairoviridae', [['Orthonairovirus', [L('Crimean-Congo haemorrhagic fever virus', 'e', 'Tick-borne haemorrhagic fever: Africa, Middle East, Asia and south-east Europe.')]]]],
      ['Hantaviridae', [['Orthohantavirus', [L('Hantaviruses', 'e', 'Rodent excreta: haemorrhagic fever with renal syndrome (Europe, Asia) and pulmonary syndrome (Americas).')]]]],
      ['Kolmioviridae', [['Deltavirus', [['hepatitis-d-virus-hdv', 'e']]]]]]],
    ['Reverse-transcribing viruses', 'Baltimore groups VI and VII', 'a', [
      ['Retroviridae', [['Lentivirus', [['hiv', 'e']]], ['Deltaretrovirus', [['htlv-1', 'e']]]]],
      ['Hepadnaviridae', [['Orthohepadnavirus', [['hepatitis-b-virus-hbv', 'e']]]]]]]
  ];
  var fungi = [
    ['Ascomycota', 'sac fungi', 'b', [
      ['Debaryomycetaceae', [['Candida', [['candida-albicans', 'y'],
        L('Candida parapsilosis', 'y', 'Line infections and neonatal candidaemia; less susceptible to echinocandins.'),
        L('Candida tropicalis', 'y', 'Candidaemia in neutropenia and haematological malignancy.')]]]],
      ['Saccharomycetaceae', [['Nakaseomyces', [['nakaseomyces-glabratus-candida-glabrata', 'y']]]]],
      ['Metschnikowiaceae', [['Candidozyma', [['candidozyma-auris-candida-auris', 'y']]]]],
      ['Pichiaceae', [['Pichia', [L('Pichia kudriavzevii', 'y', 'Intrinsically resistant to fluconazole.', 'Candida krusei')]]]],
      ['Aspergillaceae', [['Aspergillus', [['aspergillus-fumigatus', 'm'],
        L('Aspergillus flavus', 'm', 'Sinusitis, keratitis and invasive disease; commoner in hot climates.'),
        L('Aspergillus terreus', 'm', 'Intrinsically resistant to amphotericin B.'),
        L('Aspergillus niger', 'm', 'Otomycosis (black ear discharge) and aspergilloma.')]]]],
      ['Ajellomycetaceae', [
        ['Histoplasma', [L('Histoplasma capsulatum', 'd', 'Bat and bird droppings in the Americas and Africa; disseminated disease in advanced HIV.')]],
        ['Blastomyces', [L('Blastomyces dermatitidis', 'd', 'North America: pneumonia, skin and bone lesions.')]],
        ['Emergomyces', [L('Emergomyces africanus', 'd', 'Disseminated infection with skin lesions in advanced HIV, southern Africa.')]]]],
      ['Onygenaceae', [['Coccidioides', [L('Coccidioides immitis and C. posadasii', 'd', 'Valley fever: south-west USA, Mexico and South America. Laboratory hazard (HG3).')]]]],
      ['Trichocomaceae', [['Talaromyces', [L('Talaromyces marneffei', 'd', 'South-east Asia: disseminated infection with umbilicated skin lesions in advanced HIV.', 'Penicillium marneffei')]]]],
      ['Arthrodermataceae', [
        ['Trichophyton', [L('Trichophyton rubrum', 'm', 'The commonest dermatophyte: tinea pedis, unguium and corporis.'),
          L('Trichophyton indotineae', 'm', 'Extensive, often terbinafine-resistant tinea spreading from South Asia.')]],
        ['Microsporum', [L('Microsporum canis', 'm', 'Tinea capitis and corporis caught from cats and dogs.')]]]],
      ['Pneumocystidaceae', [['Pneumocystis', [L('Pneumocystis jirovecii', 'x', 'Pneumocystis pneumonia (PCP) in advanced HIV and immunosuppression; cannot be cultured. Treat with co-trimoxazole.')]]]],
      ['Nectriaceae', [['Fusarium', [L('Fusarium species', 'm', 'Keratitis; disseminated infection with skin lesions and positive blood cultures in neutropenia. Resistant to many antifungals.')]]]],
      ['Microascaceae', [
        ['Scedosporium', [L('Scedosporium apiospermum', 'm', 'Near-drowning, cystic fibrosis and transplant infections.')]],
        ['Lomentospora', [L('Lomentospora prolificans', 'm', 'Disseminated infection in neutropenia; resistant to almost all antifungals.')]]]],
      ['Sporotrichaceae', [['Sporothrix', [L('Sporothrix schenckii and S. brasiliensis', 'd', 'Rose gardener’s disease: nodules spreading along lymphatics; S. brasiliensis spreads from cats.')]]]]]],
    ['Basidiomycota', 'club fungi', 'a', [
      ['Cryptococcaceae', [['Cryptococcus', [['cryptococcus-neoformans', 'y'],
        L('Cryptococcus gattii', 'y', 'Infects immunocompetent people; larger cryptococcomas and more neurological complications.')]]]],
      ['Trichosporonaceae', [['Trichosporon', [L('Trichosporon asahii', 'y', 'Bloodstream infection in neutropenia; intrinsically resistant to echinocandins.')]]]],
      ['Malasseziaceae', [['Malassezia', [L('Malassezia furfur', 'y', 'Pityriasis versicolor and seborrhoeic dermatitis; line sepsis in neonates on lipid infusions.')]]]]]],
    ['Mucoromycota', 'mucormycetes', 'r', [
      ['Rhizopodaceae', [['Rhizopus', [L('Rhizopus arrhizus', 'm', 'Commonest cause of mucormycosis: rhino-orbital-cerebral disease in diabetic ketoacidosis. Voriconazole has no activity: use amphotericin B and surgery.')]]]],
      ['Mucoraceae', [['Mucor', [L('Mucor species', 'm', 'Mucormycosis in neutropenia, transplant and diabetes.')]]]],
      ['Lichtheimiaceae', [['Lichtheimia', [L('Lichtheimia corymbifera', 'm', 'Mucormycosis, including after trauma and burns.')]]]]]]
  ];
  var parasites = [
    ['Apicomplexa', 'protozoa: sporozoans', 'r', [
      ['Plasmodiidae', [['Plasmodium', [['plasmodium-falciparum', 'q'], ['plasmodium-vivax-and-p-ovale', 'q'],
        L('Plasmodium malariae', 'q', 'Quartan (72-hour) fevers; can recrudesce decades later; nephrotic syndrome.'),
        L('Plasmodium knowlesi', 'q', 'Monkey malaria in South-east Asia: daily fevers, can be severe; looks like P. malariae on film.')]]]],
      ['Babesiidae', [['Babesia', [L('Babesia microti and B. divergens', 'q', 'Tick-borne haemolysis, severe after splenectomy; ring forms look like malaria.')]]]],
      ['Sarcocystidae', [['Toxoplasma', [['toxoplasma-gondii', 'q']]], ['Cystoisospora', [['cystoisospora-belli', 'q']]]]],
      ['Cryptosporidiidae', [['Cryptosporidium', [['cryptosporidium', 'q']]]]],
      ['Eimeriidae', [['Cyclospora', [['cyclospora-cayetanensis', 'q']]]]]]],
    ['Amoebozoa', 'protozoa: amoebae', 'a', [
      ['Entamoebidae', [['Entamoeba', [['entamoeba-histolytica', 'q'],
        L('Entamoeba dispar', 'q', 'Looks identical to E. histolytica on microscopy but is harmless; needs PCR or antigen testing to tell apart.')]]]],
      ['Acanthamoebidae', [['Acanthamoeba', [['acanthamoeba', 'q']]]]],
      ['Balamuthiidae', [['Balamuthia', [L('Balamuthia mandrillaris', 'q', 'Granulomatous amoebic encephalitis, often after a skin lesion; very high mortality.')]]]]]],
    ['Discoba', 'protozoa: flagellates and free-living amoebae', 'g', [
      ['Trypanosomatidae', [['Leishmania', [['leishmania', 'q']]], ['Trypanosoma', [['trypanosoma-cruzi', 'q'], ['trypanosoma-brucei', 'q']]]]],
      ['Vahlkampfiidae', [['Naegleria', [L('Naegleria fowleri', 'q', 'Primary amoebic meningoencephalitis after warm freshwater swimming or nasal rinsing; nearly always fatal.')]]]]]],
    ['Metamonada', 'protozoa: anaerobic flagellates', 'b', [
      ['Hexamitidae', [['Giardia', [['giardia-duodenalis', 'q']]]]],
      ['Trichomonadidae', [['Trichomonas', [['trichomonas-vaginalis', 'q']]]]]]],
    ['Stramenopiles', 'protozoa', 'm', [
      ['Blastocystidae', [['Blastocystis', [['blastocystis', 'q']]]]]]],
    ['Nematoda', 'helminths: roundworms', 'b', [
      ['Strongyloididae', [['Strongyloides', [['strongyloides-stercoralis', 'w']]]]],
      ['Ancylostomatidae', [['Ancylostoma and Necator', [['hookworm', 'w'], ['cutaneous-larva-migrans', 'w']]]]],
      ['Ascarididae', [['Ascaris', [['ascaris-lumbricoides', 'w']]]]],
      ['Toxocaridae', [['Toxocara', [['toxocara', 'w']]]]],
      ['Anisakidae', [['Anisakis', [L('Anisakis simplex', 'w', 'Raw or undercooked fish (sushi): sudden abdominal pain within hours; allergy.')]]]],
      ['Oxyuridae', [['Enterobius', [['enterobius-vermicularis', 'w']]]]],
      ['Trichuridae', [['Trichuris', [['trichuris-trichiura', 'w']]]]],
      ['Trichinellidae', [['Trichinella', [['trichinella', 'w']]]]],
      ['Onchocercidae', [['Loa', [['loa-loa', 'w']]], ['Wuchereria', [['wuchereria-bancrofti', 'w']]],
        ['Onchocerca', [L('Onchocerca volvulus', 'w', 'River blindness: itchy rash, skin nodules and eye disease. Check for Loa loa before ivermectin.')]]]]]],
    ['Platyhelminthes', 'helminths: flatworms (tapeworms and flukes)', 'g', [
      ['Taeniidae', [['Taenia', [['taenia-solium', 'f'], ['taenia-saginata', 'f']]],
        ['Echinococcus', [['echinococcus-granulosus', 'f'], L('Echinococcus multilocularis', 'f', 'Alveolar echinococcosis from the fox tapeworm: tumour-like liver lesions.')]]]],
      ['Diphyllobothriidae', [['Dibothriocephalus', [L('Dibothriocephalus latus', 'f', 'Fish tapeworm from raw freshwater fish; vitamin B12 deficiency.', 'Diphyllobothrium latum')]]]],
      ['Hymenolepididae', [['Hymenolepis', [L('Hymenolepis nana', 'f', 'Dwarf tapeworm, the commonest human tapeworm; spread person to person.')]]]],
      ['Schistosomatidae', [['Schistosoma', [['schistosoma', 'f']]]]],
      ['Fasciolidae', [['Fasciola', [['fasciola-hepatica', 'f']]]]],
      ['Opisthorchiidae', [['Clonorchis and Opisthorchis', [L('Clonorchis sinensis and Opisthorchis viverrini', 'f', 'Liver flukes from raw freshwater fish in East Asia; cholangitis and cholangiocarcinoma.')]]]],
      ['Paragonimidae', [['Paragonimus', [L('Paragonimus westermani', 'f', 'Lung fluke from raw crabs and crayfish: haemoptysis that mimics TB.')]]]]]],
    ['Arthropoda', 'ectoparasites and vectors', 'm', [
      ['Sarcoptidae', [['Sarcoptes', [['sarcoptes-scabiei', 'r']]]]],
      ['Pediculidae', [['Pediculus', [['pediculus-humanus-capitis', 'r'], ['pediculus-humanus-corporis', 'r']]]]],
      ['Pthiridae', [['Pthirus', [L('Pthirus pubis', 'r', 'Pubic (crab) lice; screen for other sexually transmitted infections.')]]]],
      ['Ixodidae', [['Ixodes', [L('Ixodes ricinus', 'r', 'The UK sheep or deer tick: carries Lyme disease, tick-borne encephalitis and Anaplasma.')]]]],
      ['Sarcophagidae and Calliphoridae', [['Myiasis flies', [L('Fly larvae (myiasis)', 'r', 'Boil-like lesions with a breathing hole after tropical travel (e.g. Dermatobia, Cordylobia).')]]]]]]
  ];
  return {
    viruses: { tree: viruses, noun: 'viruses', cols: ['Genome type', 'Family', 'Genus', 'Virus'], aria: 'Viruses of medical importance by genome type, family and genus', x: [14, 210, 390, 560],
      keys: [['e', 'Enveloped', 'Enveloped (killed by alcohol hand rub)'], ['u', 'Non-enveloped', 'Non-enveloped (resists alcohol: use soap and water)']] },
    fungi: { tree: fungi, noun: 'fungi', cols: ['Phylum', 'Family', 'Genus', 'Species'], aria: 'Fungi of medical importance by phylum, family and genus',
      keys: [['y', 'Yeast'], ['m', 'Mould'], ['d', 'Dimorphic', 'Dimorphic (mould in the environment, yeast in tissue)'], ['x', 'Other (Pneumocystis)', 'Atypical fungus: no growth in culture']] },
    parasites: { tree: parasites, noun: 'parasites', cols: ['Phylum or group', 'Family', 'Genus', 'Species'], aria: 'Parasites of medical importance by group, family and genus', x: [14, 200, 400, 580],
      keys: [['q', 'Protozoa'], ['w', 'Roundworms'], ['f', 'Flatworms'], ['r', 'Arthropods']] }
  };
})();
