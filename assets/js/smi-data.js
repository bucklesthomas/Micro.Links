/* UK Standards for Microbiology Investigations (SMIs), virology: flowcharts, interpretation tables and key points,
   transcribed from the UKHSA documents. Node format: [kind, text, footnote letters, children].
   kind: s = start/specimen, t = test, q = result or question (branch), r = report, a = action or note. */
window.SMI_DATA = [];
(function (S) {
S.push({ id: 'ebv', short: 'EBV', title: 'Epstein–Barr virus serology', code: 'V 26', issue: '6', date: 'January 2019',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Laboratory diagnosis of acute EBV infection (glandular fever) using EBV-specific serology or heterophile antibody tests.',
  key: [
    'Two screening approaches are equally valid: start with EBNA IgG, or start with VCA IgM and IgG. Anti-EBNA-1 appears 3–4 weeks after onset in 95% or more, so its absence early is expected.',
    'Heterophile (Monospot, Paul-Bunnell) tests are acceptable in suitable cases but not for children under 4 or the immunocompromised: high false negative rate.',
    'In the immunocompromised, use EBV DNA PCR: serology is unreliable.',
    'VCA IgM can be falsely positive from polyclonal activation in other acute infections (CMV, parvovirus, HAV, HIV): consider testing for these.',
    'EBV IgG avidity helps separate recent from past infection; EBV PCR on blood helps when serology is inconclusive.'
  ],
  flows: [{ title: 'Laboratory diagnosis of acute EBV infection', note: 'Two routes: EBV-specific serology (left) or heterophile antibody testing (right).',
    tree: ['s', 'Suspected acute EBV infection', 'a', [
      ['t', 'EBV-specific serology', 'a,b,c,d,e,f', [
        ['t', 'EBV VCA IgM and VCA IgG', '', [
          ['q', 'Both IgG and IgM non-reactive', '', [['r', 'No serological evidence of EBV infection at any time', '']]],
          ['q', 'Any test reactive', '', [['a', 'Test EBNA IgG if not already done', '', [['r', 'Interpret using the results table below', '']]]]]]],
        ['t', 'EBNA IgG', '', [
          ['q', 'Non-reactive', '', [['a', 'Test VCA IgM and VCA IgG if not already done', '', [['r', 'Interpret using the results table below', '']]]]],
          ['q', 'Reactive', 'g', [['r', 'No evidence of recent EBV infection', '']]]]]]],
      ['t', 'Heterophile antibody test', 'a,b', [
        ['q', 'Non-reactive or non-specific', '', [['r', 'Heterophile antibody not detected', '']]],
        ['q', 'Reactive', 'h', [['r', 'Heterophile antibody detected, consistent with recent acute EBV infection', '']]]]]]],
    fn: {
      a: 'Some laboratories do not routinely test patients above a set age: the positive predictive value for acute infection is low.',
      b: 'EBV-specific serology is preferred, but properly done heterophile tests are acceptable in suitable cases. Not for children under 4 or the immunocompromised (high false negative rate). False positives occur rarely: rheumatoid disease, SLE, leukaemia, lymphoma, malaria, HIV, CMV, rubella, viral hepatitis, tularaemia, after anti-thymocyte globulin.',
      c: 'Either initial anti-EBNA-1 or initial VCA IgG and IgM screening is valid. Anti-EBNA-1 appears 3–4 weeks after onset in 95% or more, but may be absent in the immunocompromised or chronic EBV. Some laboratories add early antigen (diffuse) antibody.',
      d: 'Use EBV DNA PCR for primary or reactivated infection in the immunocompromised at risk of severe disease: serology may be unreliable.',
      e: 'EBV DNA PCR on whole blood (EDTA) or plasma can confirm when antibody results are inconclusive.',
      f: 'EBV IgG avidity can help distinguish acute from past infection.',
      g: 'Interpret with caution: in under 5% EBNA IgG is detectable early, by immunofluorescence as soon as 10 days after onset.',
      h: 'If the blood count fits acute EBV, regard as confirmed. If not, or not available, regard as unconfirmed and consider EBV-specific serology.'
    } }],
  tables: [{ title: 'Interpreting EBV serology', foot: 'VCA is viral capsid antigen and EBNA is Epstein–Barr nuclear antigen (usually anti-EBNA-1). VCA IgM rises early in acute infection and fades over weeks to months. VCA IgG appears at the same time and stays for life. EBNA IgG only appears weeks to months after onset and then stays for life, so a positive EBNA IgG argues against recent primary infection; it can be lost when immunosuppressed.', head: ['VCA IgM', 'VCA IgG', 'EBNA IgG', 'Interpretation', 'Notes'], rows: [
    ['Not detected', 'Not detected', 'Not detected', 'No serological evidence of EBV infection at any time.', 'Retest if very recent onset. Consider HIV testing.'],
    ['Not detected', 'Detected', 'Detected', 'Consistent with past EBV infection.', 'Consider HIV testing if at risk.'],
    ['Detected', 'Detected', 'Not detected', 'Consistent with recent acute EBV infection.', 'Consider a false negative anti-EBNA-1.'],
    ['Detected', 'Not detected', 'Not detected', 'Consistent with, but not diagnostic of, early acute EBV infection. Repeat in 4–6 weeks.', 'IgM may be false: repeat. EBV PCR may help.'],
    ['Not detected', 'Detected', 'Not detected', 'May be distant past infection, but recent infection cannot be excluded. Repeat in 4–6 weeks if recent infection suspected.', 'Consider EBV PCR and heterophile test.'],
    ['Detected', 'Detected', 'Detected', 'EBV infection at some time. Hard to interpret: IgM may be false, or late primary infection or reactivation.', 'Unrelated acute infection can trigger non-specific VCA IgM: consider CMV IgM, parvovirus IgM, HAV IgM and HIV. EBV PCR and heterophile test may help; repeat.']] }]
});

S.push({ id: 'hav', short: 'Hepatitis A', title: 'Hepatitis A virus acute infection serology', code: 'V 27', issue: '4.1', date: 'May 2025',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'HAV IgM testing for acute hepatitis A. Other tests should be considered in the immunocompromised.',
  key: [
    'A reactive HAV IgM means acute or recent (under 6 months) infection, but IgM specificity is often poor: interpret with HAV IgG, LFTs, rheumatoid factor, EBV VCA IgM, onset date, risk factors and age.',
    'A negative IgM taken less than 5 days after symptom onset does not exclude hepatitis A: ask for a second sample.',
    'False positive IgM is more common in older adults and people from endemic countries; IgM can last over 200 days and can follow vaccination.',
    'IgM may be unreliable in the significantly immunocompromised: consider HAV PCR.',
    'Report positives to the health protection team, and refer to the reference laboratory for confirmation, PCR and genotyping.'
  ],
  flows: [{ title: 'Hepatitis A acute infection serology',
    tree: ['t', 'HAV IgM assay', 'a', [
      ['q', 'Not reactive', '', [['r', 'Not detected: no evidence of recent HAV infection', 'c,d']]],
      ['q', 'Reactive', 'b', [
        ['q', 'Serology index and clinical picture fit HAV infection', '', [['r', 'Detected: consistent with recent HAV infection', 'b,f', [['a', 'Report to UKHSA (Blood Safety, Hepatitis, STI and HIV); refer to reference laboratory', 'e']]]]],
        ['q', 'Serology index and clinical picture do not fit', 'b', [['r', 'Detected: does not suggest recent HAV infection. Probably non-specific IgM reactivity', 'd,f']]]]]]],
    fn: {
      a: 'HAV IgM may be unreliable in the significantly immunocompromised: consider referral for HAV PCR.',
      b: 'IgM specificity is often poor. Interpret with HAV IgG, EBV VCA IgM, rheumatoid factor, LFTs, symptoms and onset date, risk factors (contact, MSM) and age. False IgM is commoner in older adults and those from endemic countries; IgM can last over 200 days and can follow recent vaccination. Use local assay data for the serology index.',
      c: 'Report no evidence of recent infection only if the sample was taken 5 or more days after onset. Earlier samples may be too soon: request a second sample.',
      d: 'HAV IgG helps interpret negative or suspected false reactive IgM. Testing an earlier or later sample may help.',
      e: 'Consider sending serum, blood or stool to the reference laboratory for an alternative assay or PCR, and genotyping for surveillance.',
      f: 'With a false positive IgM and uncertain diagnosis, do confirmatory testing and discuss with the public health team.'
    } }]
});

S.push({ id: 'encephalitis', short: 'Encephalitis', title: 'Investigation of viral encephalitis', code: 'V 43', issue: '2.4', date: 'May 2025',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Viral investigation of acute, subacute, postinfectious and chronic encephalitis. Bacterial, fungal (Cryptococcus, Aspergillus), parasitic (Toxoplasma) and prion causes should be excluded in parallel when indicated.',
  key: [
    'Acute encephalitis: CSF PCR for HSV-1, HSV-2, VZV, enterovirus and parechovirus, plus HHV-6 in children under 3. In epidemics add mumps and influenza A and B.',
    'Immunocompromised: add CMV, EBV, HHV-6, JC virus and HIV as the picture suggests. Travel: consider arboviruses (Japanese encephalitis, dengue, tick-borne encephalitis, West Nile), Nipah, polio and rabies.',
    'HSV positive: repeat CSF after 14 days of aciclovir to check clearance.',
    'Subacute and postinfectious disease: paired CSF and serum to look for intrathecal antibody (measles, rubella, mumps, EBV, VZV, vaccinia).',
    'A negative PCR does not rule infection out. Consider rabies after bat contact even in the UK.'
  ],
  flows: [{ title: 'Investigation of viral encephalitis', note: 'Choose the branch by how the illness presents.',
    tree: ['s', 'Suspected viral encephalitis', '', [
      ['q', 'Acute', '', [['s', 'CSF and blood', 'a,b', [
        ['t', 'Immunocompetent, routine CSF PCR: HSV-1, HSV-2, VZV, enterovirus, parechovirus; HHV-6 if child under 3. In an epidemic: mumps, influenza A and B', '', []],
        ['t', 'Immunocompromised: as immunocompetent, and consider CMV, EBV, HHV-6, JC virus, HIV (by clinical features, risk factors, underlying condition and imaging)', '', []],
        ['t', 'Travel abroad: as immunocompetent, and consider by areas visited and animal or arthropod contact: arboviruses (Japanese encephalitis, dengue, tick-borne encephalitis, Nipah, Murray Valley, St Louis), polio, rabies, West Nile', 'e,f', []],
        ['r', 'HSV detected by PCR: repeat CSF after 14 days of aciclovir to check clearance. Other agents: DNA detected by PCR. Negative: not detected, but a negative PCR does not rule infection out', 'g']]]]],
      ['q', 'Subacute', '', [['s', 'CSF and serum: test for intrathecal antibody', 'c', [['t', 'Measles, rubella', '', [['r', 'Raised CSF antibody titre consistent with infection, or no evidence of intrathecal antibody production', '']]]]]]],
      ['q', 'Postinfectious', '', [['s', 'CSF and serum: test for intrathecal antibody', 'c', [['t', 'Guided by preceding illness or vaccination; especially measles, mumps, EBV, vaccinia, VZV', '', [['r', 'Raised CSF antibody titre consistent with infection, or no evidence of intrathecal antibody production', '']]]]]]],
      ['q', 'Chronic', '', [['s', 'CSF and blood: PCR', 'd', [['t', 'Immunodeficient: enterovirus. Immunocompetent: mumps (rare)', '', [['r', 'Detected or not detected by PCR. A negative PCR does not rule infection out', 'g']]]]]]]]],
    fn: {
      a: 'EDTA blood for PCR, especially for neonatal herpes simplex infection.',
      b: 'Other specimens can support the diagnosis: faeces for enterovirus, blood HIV PCR in seroconversion illness, low-avidity HHV-6 IgG and HHV-6 IgM in a young child.',
      c: 'Paired CSF and serum are needed to detect intrathecal antibody production.',
      d: 'Clotted blood can be used for enterovirus and parechovirus PCR.',
      e: 'Consider rabies after bat contact, even in WHO rabies-free areas such as the UK.',
      f: 'Some non-endemic countries, including the UK, test for West Nile virus routinely for surveillance.',
      g: 'Report positives to public health and surveillance authorities (UKHSA, Public Health Scotland).'
    } }]
});

S.push({ id: 'hcv', short: 'Hepatitis C', title: 'Laboratory diagnosis of hepatitis C virus', code: 'V 5', issue: '8', date: 'October 2026',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'HCV antibody screening confirmed by HCV RNA NAAT on whole blood, serum, plasma, dried blood spots and capillary blood. Not for donor screening, oral fluid, or treatment monitoring.',
  key: [
    'Screen with HCV antibody, then reflex HCV RNA NAAT on the same sample if antibody is reactive or indeterminate. Core antigen is an alternative but less sensitive; RNA is the recommended confirmation.',
    'Test RNA first (not antibody) in the immunocompromised, suspected acute hepatitis C, or recent or ongoing high-risk exposure: antibody takes 8–12 weeks and may never appear in the immunocompromised.',
    'Antibody alone cannot tell past, chronic or re-infection apart. RNA detected for over 6 months means chronic infection; about 30% clear spontaneously within 6 months.',
    'Antibody positive, RNA not detected: no active infection (past infection likely). If recently acquired infection is suspected, repeat RNA at 12 and 24 weeks (EASL).',
    'After a first RNA-detected result: request a repeat sample to confirm identity, check hepatitis A and B vaccination, offer other BBV tests, refer to a specialist; consider genotyping.',
    'SVR (cure) is undetectable RNA at least 12 weeks after treatment. Reinfection is new RNA at least 6 months after SVR with a different genotype or strain.'
  ],
  flows: [{ title: 'HCV antibody testing confirmed by HCV RNA NAAT',
    tree: ['t', 'HCV antibody test (whole blood, serum, plasma, DBS, capillary blood)', 'a', [
      ['q', 'Not reactive', '', [['r', 'Negative (see results table)', '']]],
      ['q', 'Reactive', 'b', [['r', 'Positive: perform HCV RNA NAAT from the original tube', '', [['t', 'HCV RNA NAAT', '', [
        ['t', 'Qualitative (DBS, capillary blood, serum, plasma)', 'd', [
          ['q', 'Not detected', '', [['r', 'Not detected', '']]],
          ['q', 'Detected', '', [['r', 'Detected; follow up with quantitative NAAT', 'g']]]]],
        ['t', 'Quantitative (plasma, serum, capillary blood)', 'e,f', [
          ['q', 'Not detected', '', [['r', 'Not detected', '']]],
          ['q', 'Detected', '', [['r', 'Detected: below, within, or above the limits of quantitation (report value in IU/mL and log)', 'g']]]]]]]]]]],
      ['q', 'Indeterminate', 'c', [['r', 'Indeterminate: perform HCV RNA NAAT from the original tube (as for reactive)', '']]]]],
    fn: {
      a: 'Screen directly with HCV RNA NAAT in the immunocompromised and those at high risk of recent or ongoing infection: more reliable than antibody.',
      b: 'If further testing will be delayed and the result matters now, send an interim report: “Initial HCV antibody reactive. Hepatitis C RNA result to follow”.',
      c: 'Some kits have no indeterminate range; laboratories may set one from local data.',
      d: 'If qualitative RNA is positive on DBS or capillary blood, follow up with quantitative RNA to assess viral load and guide treatment.',
      e: 'Detected quantitative results report three fields: Detected, value in IU/mL and log value. Not detected results report only “Not detected”.',
      f: 'Capillary blood can be used for quantitative results if validated locally.',
      g: 'For very low levels near the assay limit, add a comment that the result is close to the limit and may need clinical correlation or a repeat.'
    } }],
  tables: [{ title: 'Interpreting HCV antibody and RNA results', head: ['HCV antibody', 'HCV RNA', 'Interpretation', 'Notes'], rows: [
    ['Negative', 'Not tested', 'HCV antibody negative.', 'In suspected acute hepatitis C or the immunocompromised, RNA testing should be part of the first tests.'],
    ['Negative', 'Detected', 'Active HCV infection. Refer to a specialist; hepatitis A and B vaccines if appropriate.', 'Acute infection, or chronic infection in an immunocompromised patient. Consider genotyping and other BBV tests.'],
    ['Positive', 'Detected', 'Active HCV infection. Refer to a specialist; hepatitis A and B vaccines if appropriate.', 'RNA confirms the antibody is a true positive. Consider genotyping and other BBV tests.'],
    ['Indeterminate', 'Detected', 'Active HCV infection. Refer to a specialist; hepatitis A and B vaccines if appropriate.', 'May be recent infection: review history and earlier results for seroconversion. Consider genotyping and other BBV tests.'],
    ['Positive', 'Not detected', 'No evidence of active HCV infection.', 'May be past infection. If recent infection is suspected, repeat RNA at 12 and 24 weeks to confirm clearance (EASL 2020).'],
    ['Indeterminate', 'Not detected', 'No evidence of active HCV infection.', 'May be false reactivity or waning antibody.']] }]
});

S.push({ id: 'hbv', short: 'Hepatitis B', title: 'Investigation of hepatitis B infection', code: 'V 4', issue: '6.1', date: 'July 2021',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Confirming a reactive HBsAg screen (by neutralisation or an alternative assay) and interpreting hepatitis B serological profiles.',
  key: [
    'Use HBsAg assays that detect immune and vaccine escape variants, with sensitivity of 0.05 IU/mL or better.',
    'Confirm every reactive HBsAg, either by neutralisation on the original sample or by an alternative assay of at least equal sensitivity.',
    'Test anti-HBc in HBsAg-negative people at increased risk of exposure or reactivation (before immunosuppression, chemotherapy, rituximab) and in chronic liver disease.',
    'HBsAg can be detectable for about a week after hepatitis B vaccination: always ask about recent immunisation.',
    'Anti-HBc IgM at levels consistent with acute infection: phone the health protection team urgently. All other new infections: report the next working day.',
    'With any new infection: repeat sample to confirm, test household and sexual contacts, exclude HCV, HIV and HDV, refer to a liver specialist, and arrange neonatal prophylaxis in pregnancy.',
    'HBsAg for 6 months or more means chronic infection. Isolated anti-HBc may be false: confirm with a second assay (anti-HBe supports it).'
  ],
  flows: [
    { title: 'Algorithm 1: HBsAg confirmation by neutralisation',
      tree: ['t', 'HBsAg assay', 'a', [
        ['q', 'Not reactive', '', [['r', 'HBsAg not detected', 'c']]],
        ['q', 'Reactive', '', [['t', 'Confirm specificity by neutralisation on the original sample', 'b,d', [
          ['q', 'Confirmed', '', [['a', 'Test other markers', '']]],
          ['q', 'Not confirmed', '', [['r', 'HBsAg not detected', '']]]]]]]]],
      fn: {
        a: 'Use assays that detect immune and vaccine escape variants, with HBsAg sensitivity of 0.05 IU/mL or less.',
        b: 'Haemolysed samples (for example cadaveric) can give non-neutralisable false reactive results.',
        c: 'Test for anti-HBc when HBsAg is negative in people at increased risk of exposure or reactivation, and in chronic liver disease.',
        d: 'Low-level HBsAg may be too low to neutralise, and very high levels may need dilution. Consider an alternative HBsAg assay of equal sensitivity, or HBV DNA.'
      } },
    { title: 'Algorithm 2: HBsAg confirmation by an alternative assay',
      tree: ['t', 'HBsAg assay', 'a', [
        ['q', 'Not reactive', '', [['r', 'HBsAg not detected', 'b']]],
        ['q', 'Reactive', '', [['t', 'Confirm on the original sample with an alternative HBsAg assay of at least equal sensitivity', '', [
          ['q', 'Reactive', '', [['a', 'Test other markers', '']]],
          ['q', 'Not reactive', '', [['t', 'Repeat the first assay on the original sample (if available)', '', [
            ['q', 'Both tests not reactive', '', [['r', 'HBsAg not detected', '']]],
            ['q', 'First test reactive, second not reactive', '', [['t', 'Anti-HBc test', '', [
              ['q', 'Anti-HBc not reactive', '', [['r', 'Screening reactivity not confirmed: likely non-specific HBsAg reactivity. Please send another sample', 'd']]],
              ['q', 'Anti-HBc reactive', 'c', [['r', 'Screening reactivity not confirmed; anti-HBc reactive. Test other markers; please send another sample', 'd']]]]]]]]]]]]]]]]],
      fn: {
        a: 'Use assays that detect immune and vaccine escape variants, with HBsAg sensitivity of 0.05 IU/mL or less.',
        b: 'Test for anti-HBc when HBsAg is negative in people at increased risk of exposure or reactivation, and in chronic liver disease.',
        c: 'Consider false anti-HBc reactivity, especially at low levels.',
        d: 'Some laboratories test the original sample for HBV DNA instead of asking for a repeat sample.'
      } }],
  tables: [{ title: 'Interpreting hepatitis B serology (first sample)', head: ['HBsAg', 'Anti-HBc', 'Anti-HBc IgM', 'Other markers', 'Interpretation', 'Notes'], rows: [
    ['Not reactive', 'Not reactive', '', 'Anti-HBs not reactive or not tested', 'No evidence of current or past hepatitis B.', 'Ongoing risk: see the Green Book (vaccinate).'],
    ['Not reactive', 'Reactive', '', 'Anti-HBs reactive', 'Past hepatitis B infection. May reactivate if immunocompromised.', ''],
    ['Not reactive', 'Reactive', '', 'Anti-HBs not reactive', 'Past hepatitis B infection (isolated anti-HBc). May reactivate if immunocompromised.', 'Confirm isolated anti-HBc with a second assay: it can be false. Anti-HBe supports it.'],
    ['Not reactive', 'Reactive', 'Reactive', 'HBeAg not reactive; anti-HBs low or not reactive', 'Relatively recent, resolving infection. Send a repeat sample.', 'In fulminant hepatitis HBsAg may already be negative; anti-HBc and IgM may be the only markers.'],
    ['Reactive', 'Not reactive', 'Not reactive', 'HBV DNA detected', 'Early acute hepatitis B. Repeat sample, notify the health protection team urgently, test contacts, exclude HCV, HIV and HDV, refer to liver specialist.', 'Antibodies can take weeks to appear. If pregnant, ensure treatment of the baby.'],
    ['Reactive', 'Not reactive', 'Not reactive', 'HBV DNA not tested', 'HBsAg detected. Send a sample in 1 week, or EDTA for HBV DNA, if not recently vaccinated.', 'Vaccine HBsAg can be detected for about a week after immunisation.'],
    ['Reactive', 'Not reactive', 'Not reactive', 'HBV DNA not detected', 'HBsAg detected, no evidence of viral replication.', 'Recently immunised?'],
    ['Reactive', 'Not reactive', 'Not reactive', 'HBeAg reactive', 'Early acute hepatitis B. Repeat now and at 6 months to see if chronic or resolved; notify urgently; manage contacts.', 'If pregnant, ensure treatment of the baby.'],
    ['Reactive', 'Reactive', 'Reactive', 'HBeAg reactive', 'Recent infection. Repeat now and at 3–6 months to check resolution; notify urgently; manage contacts.', 'Depends on IgM level: consider anti-HBc IgG avidity (reference laboratory). A flare of chronic hepatitis B cannot be excluded.'],
    ['Reactive', 'Reactive', 'Not reactive', 'HBeAg and anti-HBe either; HBV DNA either', 'Current infection, most likely chronic. Repeat now and at 6 months to confirm chronicity; manage contacts; refer to liver specialist.', 'Notify. If pregnant, ensure treatment of the baby.'],
    ['Reactive', 'Reactive', 'Reactive', 'HBeAg not reactive, anti-HBe reactive', 'Interpret with history and IgM level; test HBV DNA; repeat sample; manage contacts; refer.', 'Resolving acute infection or a flare of chronic hepatitis B both possible.']] }]
});

S.push({ id: 'hiv', short: 'HIV', title: 'Laboratory diagnosis of HIV infection', code: 'V 11', issue: '5.1', date: 'May 2025',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Laboratory screening, confirmation and typing of HIV in blood, including acute infection and people on ART, PEP or PrEP. Not for infants under 18 months (see CHIVA), donor screening, POCT or self-testing.',
  key: [
    'Screen with a 4th generation antibody/antigen assay; confirm any reactive result with a second 4th generation assay, then type with an antibody differentiation assay. Three reactive assays are needed for a positive result.',
    'Always confirm a new diagnosis on a second sample before it is reported as definitive.',
    'Window periods (99th percentile): 4th generation laboratory test 45 days; 3rd generation laboratory test 60 days; 3rd generation rapid test 90 days.',
    'HIV RNA is detectable about 10 days after infection and p24 antigen 4–10 days later. NAAT is not for screening (false positives) but helps in suspected acute infection or persistently indeterminate results, with specialist input.',
    'After PEP: repeat a 4th generation test at least 45 days after finishing the 28-day course (at least 10.5 weeks after exposure).',
    'PrEP, PEP and early ART can blunt antibody responses: atypical or slowly rising results should be discussed with an expert and repeated at 4 and 8 weeks after stopping PrEP.'
  ],
  flows: [
    { title: 'HIV screening and confirmation',
      tree: ['t', 'HIV Ab/Ag immunoassay (4th generation)', '', [
        ['q', 'Not reactive', '', [['r', 'HIV Ab/Ag not detected', '']]],
        ['q', 'Reactive', '', [['t', 'Second HIV-1/2 Ab/Ag immunoassay (4th generation)', '', [
          ['q', 'Reactive', '', [['r', 'Interim report (if referring for typing): HIV Ab/Ag screening assay reactive', '', [['a', 'Typing assay (next flowchart)', '']]]]],
          ['q', 'Not reactive or indeterminate', '', [['a', 'Discordant, inconclusive: next step depends on setting and result profile', '', [
            ['q', 'Recent or acute HIV suspected, or high risk', '', [['t', 'HIV-1 NAAT or p24-only immunoassay', '', [
              ['q', 'Reactive', '', [['r', 'Consistent with acute HIV-1 infection. Request new specimen', '']]],
              ['q', 'Not reactive', '', [['r', 'Indeterminate HIV screening results. Retest a new sample 14 days after the first', '']]]]]]],
            ['q', 'Low-risk population', '', [['r', 'Screening assay not confirmed: most likely false positive. Retest a new sample 14 days after the first', '']]]]]]]]]]]]] },
    { title: 'HIV typing and differentiation',
      tree: ['t', 'HIV antibody differentiation assay', '', [
        ['q', 'HIV-1 positive, HIV-2 negative', '', [['r', 'HIV-1 antibody detected. Repeat serology or NAAT on a new sample; EDTA for HIV-1 viral load', '']]],
        ['q', 'HIV-1 negative, HIV-2 positive', '', [['r', 'HIV-2 antibody detected. Repeat on a new sample; EDTA for HIV-2 viral load', '']]],
        ['q', 'Both positive', '', [['r', 'HIV-1 and HIV-2 antibody detected (could not be differentiated). Repeat; send to reference laboratory for type confirmation', '']]],
        ['q', 'Not reactive, indeterminate or discordant', '', [['t', 'HIV-1 p24 neutralisation or NAAT', '', [
          ['q', 'Reactive', '', [['r', 'Consistent with acute HIV-1 infection. Request new specimen for NAAT and serology', '']]],
          ['q', 'Not reactive', '', [['r', 'Indeterminate. New specimen for NAAT and serology at least 14 days later; consider HIV-2 viral load at the reference laboratory', '']]]]]]]]] }],
  tables: [{ title: 'HIV window periods', head: ['Test', 'Median (IQR), days', '99th percentile, days', 'Recommended window, days'], rows: [
    ['Antibody/antigen (4th generation laboratory)', '17.8 (13.0–23.6)', '44.3', '45'],
    ['IgG/IgM (3rd generation laboratory)', '23.1 (18.4–28.8)', '49.5', '60'],
    ['IgG rapid test (3rd generation POCT)', '31.1 (26.2–37.0)', '56.7', '90'],
    ['Western blot', '36.5 (31.0–43.2)', '64.8', '90']] }]
});

S.push({ id: 'syphilis', short: 'Syphilis', title: 'Laboratory diagnosis of syphilis', code: 'V 44', issue: '3.1', date: 'May 2025',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Laboratory diagnosis of Treponema pallidum infection: primary, secondary, latent and tertiary syphilis, neurosyphilis and early congenital syphilis.',
  key: [
    'Screen with a treponemal EIA/CLIA (IgM and IgG). Confirm reactive screens with a second treponemal test (EIA/CLIA, TPHA or TPLA; TPPA was withdrawn in 2022), and do an RPR for activity.',
    'Early primary syphilis: swab the lesion for T. pallidum PCR. A negative screen within 3 months of infection does not exclude syphilis: repeat at 2 weeks, and at 3 months after a high-risk contact.',
    'RPR above 1:16 suggests active or recent infection or reinfection. A fourfold rise in RPR, or seroconversion, means recent infection. Repeat the RPR on the day treatment starts.',
    'Prozone (very high antibody) can give a false negative RPR in secondary or early latent syphilis.',
    'Treponemal tests also detect yaws and bejel. Treat positive treponemal serology as syphilis unless previous treatment is documented.',
    'Neurosyphilis: no single test diagnoses or excludes it. CSF RPR is positive in only about 50% but is diagnostic without blood contamination; a negative CSF TPHA makes it unlikely; CSF TPHA over 1:320 supports it. Serum RPR of 1:32 or more raises the likelihood; a negative serum RPR virtually excludes it.',
    'Congenital: test the baby’s blood, not cord blood, alongside the mother’s. A baby RPR 4 or more times the mother’s titre suggests congenital syphilis. Test at birth and 3 months, then RPR every 3 months until negative. Test siblings.'
  ],
  flows: [
    { title: 'Treponemal serology screening and confirmation',
      tree: ['t', 'Treponemal test 1: EIA/CLIA (IgM and IgG). Consider PCR of any lesions', 'a', [
        ['q', 'Positive or equivocal', '', [['t', 'Treponemal test 2 (EIA/CLIA, TPHA or TPLA)', 'd', []], ['t', 'RPR', 'e,f', [['r', 'Interpret with the results table', '']]]]],
        ['q', 'Negative', 'b', [
          ['r', 'Treponemal antibody not detected. Repeat at 2 weeks if early primary infection suspected; repeat 3 months after any high-risk contact', ''],
          ['a', 'If early primary infection suspected: PCR any lesions and consider treponemal test 2', 'c,d']]]]],
      fn: {
        a: 'At least one test should be done on the primary tube.',
        b: 'False negative screens can occur in the immunocompromised. A negative result within 3 months of infection cannot exclude early syphilis.',
        c: 'Treponemal IgM lacks sensitivity and specificity: do not use it to stage disease, diagnose reinfection or set treatment length. It may help in suspected primary syphilis, and can persist 12–18 months after treatment.',
        d: 'The second treponemal test confirms the screen and identifies false positives; ideally it uses different antigens. TPHA/TPLA may be less sensitive than some EIA/CLIAs: if early syphilis is suspected, request a second sample 2 weeks later.',
        e: 'Prozone (high antibody titres) can give false negative results in secondary or early latent syphilis.',
        f: 'Repeat the RPR on the day treatment starts so that the highest titre is documented.'
      } },
    { title: 'Early congenital syphilis',
      tree: ['s', 'Baby to be tested', '', [
        ['q', 'Suspected case (symptomatic baby)', 'a', [['t', 'Treponemal PCR', 'e', [
          ['q', 'Positive', '', [['r', 'Consistent with congenital syphilis', 'f']]],
          ['q', 'Negative', '', [['r', 'PCR negative: does not exclude congenital syphilis. Send blood for treponemal antibody testing', '']]]]]]],
        ['q', 'At-risk infant (mother with positive treponemal serology)', 'b', [['t', 'Treponemal IgM, RPR and treponemal antibody on the baby’s blood', 'c,d', [['r', 'Interpret the combination with the congenital table; follow-up blood needed', '']]]]]]],
      fn: {
        a: 'Early congenital syphilis appears within 2 years of birth: snuffles, perioral fissures, hepatomegaly and jaundice, cataracts, growth retardation, rash, mucous patches, condylomata lata. Take a matching maternal blood at the same time.',
        b: 'All babies of mothers with confirmed positive treponemal serology need clinical evaluation and serology, unless the maternal result was a biological false positive or syphilis was cured before this pregnancy. Maternal RPR should fall by 3 and be negative by 6 months; treponemal antibody by 18 months. Test at birth and 3 months, then RPR every 3 months until negative; if titres are stable or rising, treat. Late maternal infection may give negative serology in mother and baby at birth.',
        c: 'Use the baby’s blood, not cord blood. Prioritise treponemal IgM on small samples.',
        d: 'EIA, CLIA, TPLA or TPHA; no need to confirm with a second treponemal test.',
        e: 'PCR samples: nasal discharge, nasopharyngeal aspirate, throat or lesion swabs, blood, CSF, placenta; after fetal loss, liver, lung and spleen.',
        f: 'Test siblings when maternal or congenital syphilis is diagnosed.'
      } }],
  tables: [
    { title: 'Interpreting treponemal serology', head: ['Test 1 (EIA/CLIA)', 'Test 2', 'RPR', 'Interpretation and report'], rows: [
      ['Positive', 'Positive', '1:16 or less, or negative', 'Treponemal infection at some time; active infection not excluded. New diagnosis: send a further sample. If first sample with low-level reactivity: may be cross-reactivity or early infection, repeat in 2 weeks. Persistent low-level reactivity may be non-specific; consider IgG immunoblot.'],
      ['Positive', 'Positive', 'Above 1:16', 'Recent or active infection (or reinfection). Send a further sample if new. On follow-up, report changes in RPR titre.'],
      ['Negative', 'Negative', 'Positive (any titre)', 'Isolated RPR is likely non-specific. Repeat in 2 weeks to exclude recent infection.'],
      ['Negative', 'Negative', 'Negative (if done)', 'No serological evidence of infection. Suspected primary syphilis: retest at least 2 weeks after onset. Recent contact: retest at 3 months.'],
      ['One positive or equivocal', 'The other negative', 'Negative', 'May be cross-reactivity or early infection: repeat in 2 weeks. Same profile on repeat: probably non-specific; consider IgG immunoblot if risk or high reactivity.'],
      ['One positive or equivocal', 'The other negative', 'Positive', 'Unusual profile. May be cross-reactivity or early infection: repeat in 2 weeks. If RPR titre high consider treating; if repeated, IgG immunoblot.'],
      ['PCR detected', '', '', 'T. pallidum detected, consistent with active syphilis.'],
      ['PCR not detected', '', '', 'Review serology in light of the clinical picture.']] },
    { title: 'Interpreting early congenital syphilis serology (baby)', head: ['IgM', 'RPR', 'Treponemal antibody', 'Interpretation'], rows: [
      ['Positive', 'Positive', 'Positive or equivocal', 'Consistent with congenital infection. Repeat to confirm; consider PCR.'],
      ['Positive', 'Negative', 'Negative', 'If mother infected late in pregnancy: possible congenital syphilis, repeat and send PCR. Otherwise IgM probably false: repeat, check maternal antibody, consider PCR.'],
      ['Negative', 'Negative', 'Negative', 'No serological evidence. If under 3 months and mother infected late: repeat at 3 months.'],
      ['Negative', 'Positive, 4 or more times maternal titre', 'Positive or equivocal', 'Consistent with congenital syphilis. Repeat; consider PCR.'],
      ['Negative', 'Positive, under 4 times maternal titre', 'Positive or equivocal', 'Suggests passive maternal antibody, but most infected babies have titres equal to or slightly below the mother’s. Repeat RPR every 3 months until negative.'],
      ['Negative', 'Negative', 'Positive or equivocal', 'Around birth: probably passive maternal antibody; repeat at 3 months. From 3 months: passive antibody, no further testing.'],
      ['Negative', 'Positive', 'Negative', 'Repeat RPR on the same sample; if still reactive, probable false positive RPR. Repeat serology at 3 months.']] }]
});

(function () {
  var FN = {
    a: 'Specimens: first-catch urine (preferred) or urethral swab for people with a penis; vulvovaginal swab (can be self-collected) for people with a vagina. Urine is not suitable for people with a vagina unless nothing else is possible.',
    b: 'Laboratories using dual CT/NG NAATs should follow the national confirmation strategy for the gonorrhoea component.',
    c: 'Follow good molecular practice, including environmental sampling for C. trachomatis (UK SMI Q 2 and Q 4).',
    d: 'Use an inhibition control for each specimen; without one, false negatives can occur. Rectal samples, urine in pregnancy and urine in the third week after menstruation are more often inhibitory.'
  };
  var invalid = ['q', 'Invalid', '', [['a', 'Re-test the original specimen following the manufacturer’s instructions', '', [['q', 'Invalid again', '', [['r', 'Invalid result. Send a repeat sample', '']]]]]]];
  var lgv = ['r', 'C. trachomatis detected, awaiting LGV typing. Do LGV typing on the original sample', '', [['q', 'LGV reactive', '', [['r', 'Second report: LGV detected', '']]], ['q', 'LGV not reactive', '', [['r', 'Second report: LGV not detected', '']]]]];
  S.push({ id: 'ctng', short: 'Chlamydia and gonorrhoea', title: 'Chlamydia and gonorrhoea: testing by NAAT', code: 'V 37', issue: '5', date: 'December 2024',
    url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
    scope: 'NAAT testing of urogenital, rectal and pharyngeal samples for C. trachomatis, LGV and N. gonorrhoeae. Not for eye, joint or neonatal infection, or point-of-care tests. EIA tests are not recommended.',
    key: [
      'Best samples: vulvovaginal swab (self-taken is fine) for people with a vagina; first-void urine (held at least 1 hour, first 20 mL) for people with a penis. Endocervical swabs are less sensitive than self-taken vulvovaginal swabs.',
      'C. trachomatis on a rectal swab, or any site in GBMSM living with HIV: do LGV typing on the original sample.',
      'Gonorrhoea from an extra-genital site, or where the test’s positive predictive value is under 90%: confirm with a second molecular target, because commensal Neisseria can cross-react (especially in the throat).',
      'Every gonorrhoea NAAT positive needs a culture before treatment for susceptibility testing; ceftriaxone resistance is rising, mainly linked to Asia-Pacific travel. The SMI asks for a test of cure in every patient; BASHH 2025 no longer does so routinely for susceptible anogenital infection treated with ceftriaxone 1 g.',
      'Chlamydia test of cure (at least 3 weeks after treatment) only in pregnancy, suspected LGV, poor adherence, persisting symptoms, or rectal infection treated with azithromycin or 1 week of doxycycline. Retest under-25s at 3–6 months.',
      'Medico-legal cases: confirm any positive with a second NAAT using a different target, and keep the chain of evidence.'
    ],
    flows: [
      { title: 'Algorithm 1: testing for Chlamydia trachomatis',
        tree: ['t', 'Test specimen by C. trachomatis NAAT', 'a,b,c,d', [
          ['q', 'Reactive', '', [
            ['q', 'Genital or throat specimen', '', [['r', 'C. trachomatis detected', '']]],
            ['q', 'Rectal swab, or any specimen from GBMSM living with HIV (regardless of symptoms)', '', [lgv]]]],
          ['q', 'Not reactive', '', [['r', 'C. trachomatis not detected', '']]],
          invalid]], fn: FN },
      { title: 'Algorithm 2: testing for Neisseria gonorrhoeae',
        tree: ['t', 'Test specimen by N. gonorrhoeae NAAT', 'a,b,c,d', [
          ['q', 'Reactive', '', [
            ['q', 'Genital tract sample', '', [['r', 'N. gonorrhoeae detected. Request sample for culture and susceptibility testing', '']]],
            ['q', 'Extra-genital sample', '', [['t', 'Confirm with a separate molecular target', '', [
              ['q', 'Not reactive', '', [['r', 'Indeterminate. Ask for a repeat specimen as per local guidelines', '']]],
              ['q', 'Reactive', '', [['r', 'N. gonorrhoeae detected. Request sample for culture and susceptibility testing', '']]]]]]]]],
          ['q', 'Not reactive', '', [['r', 'N. gonorrhoeae not detected', '']]],
          invalid]], fn: FN },
      { title: 'Algorithm 3: medico-legal cases',
        tree: ['s', 'Medico-legal case', '', [
          ['q', 'CT and/or NG not reactive', '', [['r', 'C. trachomatis and/or N. gonorrhoeae not detected', '']]],
          ['q', 'CT and/or NG reactive', '', [['t', 'Confirm with a separate molecular target', '', [
            ['q', 'Not reactive', '', [['r', 'Indeterminate. Ask for a repeat specimen as per local guidelines', '']]],
            ['q', 'Reactive for N. gonorrhoeae', '', [['r', 'N. gonorrhoeae detected. Request sample for susceptibilities', '']]],
            ['q', 'Reactive for C. trachomatis', '', [
              ['q', 'Genital or throat specimen', '', [['r', 'C. trachomatis detected', '']]],
              ['q', 'Rectal swab', '', [lgv]]]]]]]],
          invalid]] }],
    tables: [{ title: 'Reporting CT and NG NAAT results', head: ['Screening assay', 'Confirmatory assay', 'Report', 'Comment'], rows: [
      ['Reactive', 'Not needed', 'Detected', 'Consistent with infection. For CT, refer relevant samples for LGV typing.'],
      ['Reactive', 'Reactive', 'Detected', 'Consistent with infection. For CT, refer relevant samples for LGV typing.'],
      ['Not reactive', 'Not needed', 'Not detected', 'Not detected.'],
      ['Reactive', 'Not reactive', 'Indeterminate', 'Initial reactivity not confirmed. Consider sending a repeat specimen.']] }]
  });
})();

S.push({ id: 'psittacosis', short: 'Psittacosis and chlamydial abortion', title: 'Chlamydial zoonotic infections', code: 'V 57', issue: '2.2', date: 'May 2025',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Human infection with zoonotic chlamydiae: psittacosis (Chlamydia psittaci, from birds) and chlamydial abortion (Chlamydia abortus, from sheep and goats). Specimens: blood, respiratory samples, eye and throat swabs, placenta and amniotic fluid. This SMI has no flowchart.',
  key: [
    'Lab tests are unsatisfactory: no commercial test is both sensitive and species-specific. Start anti-chlamydial treatment on history and clinical suspicion rather than waiting for results.',
    'Psittacosis: incubation 5–15 days; flu-like illness to pneumonia, respiratory failure and septic shock. Spread by inhaling dried droppings, secretions or feather dust: direct bird contact is not needed. Pet parrots, budgerigars, cockatiels, pigeons and canaries; outbreaks on duck and turkey farms and at slaughter.',
    'PCR on sputum, throat swabs or respiratory aspirates is the fastest test. Serology needs a fourfold rise between paired sera (2–4 weeks), so is mainly retrospective or for outbreaks.',
    'Serology cross-reacts: CFT detects all Chlamydiaceae (C. pneumoniae, C. trachomatis); MIF is the reference standard but variable; in the WIF test, equal titres to C. pneumoniae and C. psittaci are treated as psittacosis.',
    'C. psittaci is a Hazard Group 3 organism: warn the laboratory about respiratory samples. Culture needs containment level 3.',
    'Chlamydial abortion: C. abortus from aborting ewes, lambs and placentae. In pregnancy it can cause abortion or stillbirth with renal failure, liver dysfunction and DIC. Pregnant women should avoid lambing. Diagnose by PCR on placenta or fetus; WIF serology uses C. abortus antigen.',
    'C. psittaci is a notifiable organism for laboratories in England and Scotland.'
  ],
  flows: [],
  tables: [{ title: 'The two zoonotic chlamydial infections', head: ['', 'Psittacosis (avian chlamydiosis)', 'Chlamydial abortion'], rows: [
    ['Organism', 'Chlamydia (Chlamydophila) psittaci', 'Chlamydia (Chlamydophila) abortus'],
    ['Source', 'Birds: psittacines, pigeons, finches, canaries; poultry (ducks, turkeys)', 'Sheep and goats (occasionally cattle), especially at lambing'],
    ['Route', 'Inhaled dust from droppings, feathers and secretions; mouth-to-beak', 'Probably inhaled aerosols from placentae, aborted lambs, contaminated clothing'],
    ['Illness', 'Flu-like illness, pneumonia, respiratory failure, septic shock', 'Mild flu-like illness; in pregnancy, abortion or stillbirth with renal failure, liver dysfunction and DIC'],
    ['Best tests', 'PCR on respiratory samples; paired serology (fourfold rise)', 'PCR on placenta or fetus; WIF or CFT serology'],
    ['Triggers for testing', 'Compatible illness after bird exposure; farm outbreaks', 'Pregnancy loss with maternal organ failure after contact with sheep']] }]
});

(function () {
  var FNC = {
    a: 'Screen with HEV IgM alone or IgM with IgG, depending on local practice.',
    b: 'HEV IgM alone is not diagnostic: assay specificity is often low. If screening with IgM only, follow a reactive IgM with HEV RNA or HEV IgG.',
    c: 'Consider sending to the reference laboratory for genotyping and sequencing. Genotyping is recommended in pregnancy (genotype 1, from travel, causes more severe disease).',
    d: 'Interpret a reactive IgM with the clinical picture, the IgM index, and after excluding other causes.'
  };
  var igmOnly = ['a', 'HEV IgM alone is not diagnostic. Test HEV RNA, or repeat in 2 weeks to look for seroconversion', '', [['t', 'HEV RNA', '', [
    ['q', 'Not detected', '', [['r', 'HEV IgM reactivity likely to be non-specific. No evidence of HEV infection on further testing', 'd']]],
    ['q', 'Detected', 'c', [['r', 'Consistent with acute HEV infection', '']]]]]]];
  var recent = ['r', 'Serology consistent with recent HEV infection. Please correlate with clinical presentation (consider HEV RNA and referral for confirmation)', 'c,d'];
  S.push({ id: 'hev', short: 'Hepatitis E', title: 'Screening and monitoring for hepatitis E infection', code: 'V 53', issue: '1.1', date: 'May 2025',
    url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
    scope: 'Diagnosis of HEV in immunocompetent and immunocompromised people, and monitoring of persistent infection during treatment.',
    key: [
      'Immunocompetent: screen with HEV IgM (with or without IgG). A reactive IgM alone is not diagnostic: confirm with HEV RNA, or IgG seroconversion on a sample 2 weeks later.',
      'Immunocompromised (transplant, HIV, lymphoma, leukaemia): test HEV RNA, not antibody. Seroconversion is often late or absent and does not mean clearance.',
      'Persistent infection is viraemia for 3 months or more; an unchanged viral load over 1 month makes persistence very likely. It can cause rapid fibrosis and cirrhosis.',
      'Reducing immunosuppression clears about 30%. Otherwise ribavirin (unlicensed); a rapid fall in viral load in week 1 predicts response.',
      'Do not stop treatment until two stool samples 4 weeks apart are negative: stool shedding outlasts viraemia by about 4 weeks and ongoing shedding predicts relapse. Recheck blood at 6 months, or sooner if ALT rises.',
      'Genotype 3 (UK, pork) is the usual cause. Genotype the virus in pregnancy, especially after travel: genotype 1 is linked to severe illness.'
    ],
    flows: [
      { title: 'Immunocompetent: screening with HEV IgM and IgG',
        tree: ['t', 'HEV IgM and IgG', 'a', [
          ['q', 'IgM not reactive, IgG not reactive', '', [['r', 'No serological evidence of HEV infection', '']]],
          ['q', 'IgM reactive, IgG not reactive', 'b', [igmOnly]],
          ['q', 'IgM reactive, IgG reactive', '', [recent]],
          ['q', 'IgM not reactive, IgG reactive', '', [['r', 'Consistent with past HEV infection. No serological evidence of recent infection', '']]]]], fn: FNC },
      { title: 'Immunocompetent: screening with HEV IgM only',
        tree: ['t', 'HEV IgM', 'a', [
          ['q', 'Reactive', 'b', [
            ['t', 'HEV RNA', '', [
              ['q', 'Not detected', '', [['a', 'No evidence of current infection; IgM likely non-specific. Test HEV IgG', '', [['t', 'HEV IgG', '', [
                ['q', 'Reactive', '', [['r', 'Serology consistent with recent HEV infection. Please correlate with clinical presentation', 'd']]],
                ['q', 'Not reactive', '', [['r', 'HEV IgM reactivity likely to be non-specific. No evidence of HEV infection on further testing', '']]]]]]]]],
              ['q', 'Detected', '', [['r', 'Consistent with acute HEV infection', '']]]]],
            ['t', 'or HEV IgG', '', [
              ['q', 'Reactive', '', [recent]],
              ['q', 'Not reactive', '', [igmOnly]]]]]],
          ['q', 'Not reactive', '', [['r', 'No serological evidence of recent HEV infection', '']]]]], fn: FNC },
      { title: 'Immunocompromised',
        tree: ['t', 'HEV RNA (quantitative)', 'a,b', [
          ['q', 'Not detected', '', [['r', 'No evidence of current HEV infection', '']]],
          ['q', 'Detected', '', [['r', 'Evidence of current HEV infection. Monitor HEV RNA in blood and/or stool monthly', 'c,d', [['t', 'HEV RNA in blood and/or stool monthly', 'e,f', [
            ['q', 'Two consecutive monthly blood and stool samples negative', '', [['r', 'Clearance confirmed. Retest blood at 6 months, or sooner if transaminitis recurs', '']]],
            ['q', 'Blood HEV RNA detectable for 3 consecutive months', 'g', [['r', 'Established persistent HEV infection. Monitor blood HEV RNA every 3–6 months; consider treatment', '']]]]]]]]]]],
        fn: {
          a: 'Use a quantitative assay calibrated to the WHO International Standard.',
          b: 'In immunosuppression (HIV, lymphoma, leukaemia) and solid organ transplants, HEV RNA testing is essential: seroconversion is often delayed or absent, and does not necessarily mean clearance.',
          c: 'Archived earlier samples can show how long infection has been present.',
          d: 'Antibody results, where available, may help management.',
          e: 'Viral load trend: falling suggests resolving infection, rising suggests developing recent infection, unchanged suggests established persistence.',
          f: 'Alternatively monitor blood until RNA is not detected, then blood and stool until clearance is confirmed.',
          g: 'See the monitoring-on-treatment flowchart.'
        } },
      { title: 'Monitoring during antiviral treatment for persistent HEV',
        tree: ['s', 'Baseline HEV RNA in blood and stool', 'a', [['a', 'Consider blood HEV RNA at day 7 to assess early response', 'b', [['t', 'Monitor HEV RNA in blood and stool monthly', 'c,d', [
          ['q', 'First negative result in blood or stool', '', [['r', 'HEV RNA not detected. Retest blood and stool in 4 weeks to confirm clearance (then keep monitoring)', '']]],
          ['q', 'Two consecutive monthly blood and stool samples negative', 'e,f', [['r', 'Clearance confirmed. Retest blood at 6 months, or sooner if transaminitis recurs', '']]],
          ['q', 'HEV RNA detected in blood or stool', '', [['r', 'Persisting HEV RNA. Retest blood and stool in 4 weeks (keep monitoring)', '']]]]]]]]],
        fn: {
          a: 'Use a quantitative assay calibrated to the WHO International Standard.',
          b: 'A rapid fall in the first week predicts a sustained virological response.',
          c: 'A falling viral load is likely to mean resolving infection.',
          d: 'Alternatively monitor blood until RNA is not detected, then blood and stool until clearance is confirmed.',
          e: 'Relapse shows as RNA returning in blood, stool or both.',
          f: 'Relapse after stopping treatment is commonly linked to ongoing stool shedding at the end of treatment: confirm two negative stool samples 4 weeks apart before stopping.'
        } }],
    tables: [{ title: 'Interpreting HEV results (immunocompetent)', head: ['HEV IgM', 'HEV IgG', 'HEV RNA (blood)', 'Interpretation'], rows: [
      ['Not reactive', 'Not tested', 'Not tested', 'No serological evidence of recent HEV infection.'],
      ['Not reactive', 'Not reactive', 'Not tested', 'No serological evidence of HEV infection.'],
      ['Not reactive', 'Reactive', 'Not tested', 'Past HEV infection; no evidence of recent infection.'],
      ['Reactive', 'Not tested', 'Not detected', 'No evidence of current infection; IgM likely non-specific. Consider IgG.'],
      ['Reactive', 'Any', 'Detected', 'Consistent with acute HEV infection.'],
      ['Reactive', 'Not reactive', 'Not tested', 'IgM alone is not diagnostic: test HEV RNA or repeat in 2 weeks for seroconversion.'],
      ['Reactive', 'Not reactive', 'Not detected', 'IgM likely non-specific. No evidence of HEV infection.'],
      ['Reactive', 'Reactive', 'Not detected', 'Recent HEV infection or non-specific IgM; RNA not detected. Interpret with the clinical picture and IgM index.'],
      ['Reactive', 'Reactive', 'Not tested', 'Consistent with recent HEV infection. Correlate clinically; consider HEV RNA.']] }]
  });
})();

(function () {
  var recentPrimary = ['r', 'Consistent with recent primary CMV infection. Report or notify; see congenital infection flowchart', 'i,j'];
  var guthrie = ['t', 'CMV NAAT on the Guthrie card (newborn blood spot)', 'j', [
    ['q', 'Reactive', '', [['r', 'Confirmed congenital CMV infection. Report or notify', 'm']]],
    ['q', 'Not reactive', '', [['r', 'Congenital infection cannot be excluded', '']]]]];
  S.push({ id: 'cmv', short: 'CMV', title: 'Investigation of cytomegalovirus infection', code: 'V 28', issue: '4.1', date: 'May 2025',
    url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
    scope: 'CMV IgG status (donors and people at risk), CMV in symptomatic non-pregnant immunocompetent people, in pregnancy, and congenital or intrauterine CMV. Not the immunocompromised, where NAAT (not serology) is used.',
    key: [
      'CMV IgM alone cannot diagnose primary infection: it occurs in primary infection, reinfection, reactivation and false positives (including acute EBV, so check heterophile or EBV VCA IgM).',
      'Recent blood products, IVIG or anti-D can give passive CMV IgG (half-life about 3 weeks). In infants under 12 months IgG may be maternal.',
      'IgM positive, IgG negative: test CMV NAAT on the same serum or plasma (positive means primary infection), or repeat IgG in 1–3 weeks for seroconversion.',
      'In pregnancy, IgG avidity dates infection: low avidity means infection in roughly the last 3 months; high avidity before 16 weeks excludes primary infection in this pregnancy; intermediate is hard to interpret, so repeat in 3 weeks. Testing an earlier (booking) sample is the most useful step.',
      'Transmission risk is 30–40% after primary maternal infection and about 1% after non-primary. Amniocentesis needs to be at least 6 weeks after maternal infection and after 21 weeks’ gestation.',
      'Congenital CMV: urine or saliva NAAT within 3 weeks of birth is the gold standard (take saliva before a breastfeed, twice). After 3 weeks, test the Guthrie card (70–80% sensitive). A CMV IgG-negative mother excludes congenital CMV.',
      'Confirmed congenital CMV needs paediatric and audiology follow-up; symptomatic neonates with CNS or organ disease may get valganciclovir.'
    ],
    flows: [
      { title: 'Determining CMV IgG status',
        tree: ['s', 'CMV IgG status needed as part of a care pathway (donors, future transplant recipients, immunosuppression)', 'a,b,c', [['t', 'CMV IgG', 'd', [
          ['q', 'Reactive', '', [['r', 'CMV infection at some time, or passively acquired antibody', 'd,e']]],
          ['q', 'Not reactive', '', [['r', 'No evidence of past CMV infection', '']]]]]]],
        fn: {
          a: 'Includes blood and organ donors and people at risk of CMV disease.',
          b: 'At risk: future graft recipients and people on (or due to start) immunosuppression. IgG status guides prevention and pre-emptive treatment.',
          c: 'Not all milk banks screen breast milk donors: treatment of the milk can reduce or remove contamination.',
          d: 'Recent blood, blood products or anti-D can give passive IgG (half-life about 3 weeks), causing false positives or apparent seroconversion. If unknown at transplant, assume the worst case.',
          e: 'CMV IgG in blood and organ donors means the donation may be infectious.'
        } },
      { title: 'Symptomatic non-pregnant immunocompetent people',
        tree: ['s', 'Possible CMV illness (mononucleosis, fever, hepatitis, PUO)', 'a,b', [['t', 'CMV IgM', '', [
          ['q', 'Not reactive', '', [['r', 'No evidence of recent CMV infection', '']]],
          ['q', 'Reactive', 'c,d', [['t', 'CMV IgG', 'e', [
            ['q', 'Not reactive', 'g', [['r', 'CMV IgM detected, IgG not detected. Repeat CMV IgG in 1–3 weeks', 'h', [['t', 'Repeat CMV IgG', 'f', [
              ['q', 'Not reactive', '', [['r', 'No evidence of recent CMV infection', 'd']]],
              ['q', 'Reactive', '', [['r', 'Evidence of recent primary CMV infection. Report or notify', '']]]]]]]]],
            ['q', 'Reactive', 'f', [['r', 'Suggestive of recent CMV infection. Report or notify', 'h,i,j,k']]]]]]]]]]],
        fn: {
          a: 'Clinical mononucleosis, fever, hepatitis or PUO in an immunocompetent person.',
          b: 'In women, ask about pregnancy; if pregnant, use the pregnancy flowchart.',
          c: 'IgM may mean primary infection, reinfection, reactivation or a false positive, so it cannot diagnose primary infection alone.',
          d: 'Exclude false positive IgM from acute EBV with a heterophile test or EBV VCA IgM.',
          e: 'Testing an earlier sample for IgG and IgM helps.',
          f: 'Infants under 12 months may have maternal IgG: check the mother’s status and, if positive, test the infant’s blood or urine for CMV (congenital flowchart).',
          g: 'Consider CMV NAAT on the same serum or plasma: positive means primary infection. If negative, primary infection is unlikely but not excluded: repeat IgG in 1–3 weeks.',
          h: 'Review the level of IgM reactivity using local assay experience.',
          i: 'Recent infection includes primary infection and reinfection.',
          j: 'Consider IgG avidity on the same sample, especially where timing matters (pregnancy).',
          k: 'Testing an earlier sample can separate primary from secondary infection.'
        } },
      { title: 'Pregnant women',
        tree: ['s', 'Suspected primary CMV infection in pregnancy', 'a', [['t', 'CMV IgM', '', [
          ['q', 'Not reactive', '', [['r', 'No evidence of recent primary CMV infection', '']]],
          ['q', 'Reactive', 'b,c', [['t', 'CMV IgG', '', [
            ['q', 'Not reactive', 'f', [['r', 'CMV IgM detected, IgG not detected. Repeat CMV IgG in 1–3 weeks', '', [['t', 'Repeat CMV IgG', '', [
              ['q', 'Not reactive', '', [['r', 'No evidence of recent primary CMV infection', 'e']]],
              ['q', 'Reactive', '', [recentPrimary]]]]]]]],
            ['q', 'Reactive', 'd', [
              ['t', 'Test an earlier sample (if available) for CMV IgG and IgM', '', [
                ['q', 'Earlier IgG not reactive, IgM not reactive', '', [recentPrimary]],
                ['q', 'Earlier IgG not reactive, IgM reactive', '', [['r', 'Evidence of recent primary CMV infection before the earlier sample. Report or notify; see congenital flowchart', 'i,j']]],
                ['q', 'Earlier IgG reactive, IgM not reactive', '', [['r', 'No evidence of recent primary CMV infection. Reactivation or reinfection cannot be excluded', 'h']]],
                ['q', 'Earlier IgG reactive, IgM reactive', '', [['a', 'Interpret with avidity', '']]]]],
              ['t', 'CMV IgG avidity (current sample)', 'g', [
                ['q', 'High', 'k', [['r', 'No evidence of recent primary infection in the past 3 months. Reactivation or reinfection cannot be excluded', 'e']]],
                ['q', 'Low', 'l', [recentPrimary]],
                ['q', 'Intermediate', 'm', [['r', 'Recent CMV infection cannot be excluded', ''], ['t', 'Repeat avidity in 3 weeks', '', [
                  ['q', 'Rises', '', [recentPrimary]],
                  ['q', 'Stable', '', [['r', 'Recent CMV infection cannot be excluded', '']]]]]]]]]]]]]]]]]]],
        fn: {
          a: 'Suspect CMV in pregnant women with mononucleosis, fever, hepatitis or myalgia. If she is well but there are fetal concerns, use the congenital flowchart.',
          b: 'IgM may mean primary infection, reinfection, reactivation or a false positive: it cannot diagnose primary infection alone.',
          c: 'Exclude false positive IgM from acute EBV with a heterophile test or EBV VCA IgM.',
          d: 'If referring for avidity, an interim report can say: “Suggestive of recent CMV infection. CMV IgG avidity result will follow. Please send another sample in 1 to 3 weeks.”',
          e: 'High-avidity IgG before 16 weeks excludes primary infection in pregnancy, but non-primary infection is still possible; decide on prenatal testing case by case if scans suggest infection. Look for other causes.',
          f: 'Consider NAAT on blood or urine: positive means primary infection. If negative, primary infection is unlikely but not excluded: repeat IgG in 1–3 weeks.',
          g: 'Low avidity means high risk of intrauterine infection; high avidity in the first trimester means low risk. Test the earlier sample for avidity too if possible: rising avidity confirms infection around the earlier sample. Persistently low avidity beyond 18 weeks may be non-specific. Avidity cannot confirm or exclude reactivation or reinfection.',
          h: 'Consider avidity on the earlier sample (usually interpreted only with a positive IgM).',
          i: 'Risk of intrauterine infection is about 32%. It can be confirmed by CMV in amniotic fluid, taken at least 6 weeks after presumed maternal infection and after 21 weeks’ gestation.',
          j: 'Test the newborn: CMV NAAT on urine or saliva in the first 3 weeks (a positive blood IgM also confirms but lacks sensitivity).',
          k: 'High avidity: no evidence of infection in the past 3 months.',
          l: 'Low avidity: infection usually less than 3 months before the sample.',
          m: 'Intermediate avidity is hard to interpret: recent primary infection cannot be excluded, especially after the first trimester.'
        } },
      { title: 'Intrauterine and congenital infection',
        tree: ['s', 'Suspected congenital infection: maternal CMV IgG confirmed, with other evidence of maternal infection', 'a', [
          ['q', 'Antenatal diagnosis', 'b', [['t', 'CMV NAAT on amniotic fluid', 'f', [
            ['q', 'Reactive', 'k', [['r', 'Confirmed intrauterine CMV infection. Report or notify', 'm']]],
            ['q', 'Not reactive', 'l', [['r', 'No evidence of intrauterine infection. Consider testing urine or saliva after birth', '']]]]]]],
          ['q', 'Neonatal diagnosis (3 weeks of age or less)', 'c,d', [['t', 'CMV NAAT on urine or saliva within 3 weeks of birth', 'g', [
            ['q', 'Reactive', '', [['a', 'Confirm with repeat testing on urine or saliva', 'i', [['r', 'Confirmed congenital CMV infection. Report or notify', 'm']]]]],
            ['q', 'Not reactive', '', [['t', 'Repeat CMV NAAT on urine or saliva', 'i', [
              ['q', 'Reactive', '', [['a', 'Confirm with repeat testing', 'i', [['r', 'Confirmed congenital CMV infection', 'm']]]]],
              ['q', 'Not reactive', '', [['r', 'Not consistent with congenital infection', '']]]]]]]]]]],
          ['q', 'Late diagnosis (over 3 weeks of age)', 'd,e', [
            ['q', '3 weeks to 12 months', '', [['t', 'CMV NAAT on urine or saliva', 'g,h,i', [
              ['q', 'Reactive', '', [guthrie]],
              ['q', 'Not reactive', '', [['t', 'Repeat urine or saliva', 'h,i', [
                ['q', 'Reactive', '', [guthrie]],
                ['q', 'Not reactive', '', [['r', 'Congenital CMV infection unlikely', '']]]]]]]]]]],
            ['q', 'Over 12 months', '', [['t', 'CMV IgG', '', [
              ['q', 'Reactive', '', [guthrie]],
              ['q', 'Not reactive', '', [['r', 'No evidence of congenital CMV infection', '']]]]]]]]]]],
        fn: {
          a: 'A CMV IgG-negative mother excludes congenital CMV. Transmission is 30–40% after primary and about 1% after recurrent maternal infection. Not all infected babies have symptoms or sequelae.',
          b: 'Antenatal diagnosis: suspected recent maternal infection, or scan features such as growth restriction, ventriculomegaly, intracranial calcification, microcephaly, ascites, hepatomegaly, echogenic bowel or thick placenta.',
          c: 'Neonatal diagnosis: hearing loss, growth restriction, microcephaly, hepatosplenomegaly, petechiae, jaundice, intracranial calcification, white matter disease, polymicrogyria or retinitis; or maternal recent infection, inconclusive results, abnormal scans, or declined amniocentesis.',
          d: 'CMV NAAT on urine or saliva within 3 weeks of birth is the gold standard. Breast milk can make saliva falsely positive: take two saliva swabs before a feed.',
          e: 'Late diagnosis: children, usually well at birth, who develop hearing loss, learning or developmental delay or visual impairment, typically within 5–7 years.',
          f: 'Amniocentesis at least 6 weeks after presumed maternal infection and after 21 weeks’ gestation for best sensitivity.',
          g: 'Urine and saliva are equally sensitive; dried saliva PCR works well. A positive NAAT after 3 weeks cannot separate congenital from postnatal infection.',
          h: 'Shedding lasts years, falling steeply after 5; intermittent shedding means testing twice may be needed.',
          i: 'If results disagree, check for laboratory error and consider a third sample. Recently breastfed infants can have false positive saliva.',
          j: 'NAAT on the dried blood spot (Guthrie card) is 70–80% sensitive.',
          k: 'If the pregnancy continues, test the neonate.',
          l: 'Amniotic fluid NAAT has a negative predictive value of 92.7–95.7%.',
          m: 'All confirmed cases need regular paediatric and audiology follow-up. Symptomatic neonates with CNS or organ disease may receive valganciclovir.'
        } }]
  });
})();

S.push({ id: 'rash', short: 'Rash in pregnancy', title: 'Investigation of exposure to vesicular and non-vesicular rash in pregnancy', code: 'V 30', issue: '6.3', date: 'July 2026',
  url: 'https://www.rcpath.org/profession/publications/standards-for-microbiology-investigations.html',
  scope: 'Immunocompetent pregnant people in contact with a rash illness: parvovirus B19, rubella, measles (non-vesicular) and varicella zoster (vesicular). For an ill pregnant person with a rash, see the separate UKHSA rash guidance.',
  key: [
    'For a non-vesicular rash contact, consider parvovirus B19, rubella and measles in parallel. Measles and rubella testing depends on local epidemiology and immunity history.',
    'Regard as immune: 2 documented doses of vaccine, or laboratory evidence of immunity. For VZV: a reliable history of chickenpox or shingles, a previous IgG, or 2 doses of varicella vaccine.',
    'If a booking blood taken 4 or more weeks before the contact is stored, test it for IgG first: if positive, the risk is remote.',
    'Parvovirus B19: fetal loss and hydrops risk is highest before 20 weeks. Rubella: severe defects mainly before 16 weeks, deafness up to 20 weeks.',
    'Measles HNIG must be given within 6 days of exposure, so test quickly. Isolated IgG results from samples 6 or more days after exposure cannot be interpreted.',
    'VZV: quantitative IgG under 100 mIU/mL means susceptible. Oral antivirals are now the prophylaxis of choice at any stage of pregnancy; IVIG only if oral antivirals cannot be taken.',
    'Reactive rubella IgM is usually false positive in the UK: always refer to the reference laboratory for confirmation and IgG avidity.'
  ],
  flows: [
    { title: 'Algorithm 1: overview of rash contact in pregnancy',
      tree: ['s', 'Immunocompetent pregnant person in contact with a rash', '', [
        ['q', 'Non-vesicular rash', '', [
          ['t', 'Parvovirus B19', '', [['a', 'B19 IgM and IgG testing (Algorithm 2)', '']]],
          ['t', 'Measles*', '', [['q', '2 vaccine doses or known immune?', '', [
            ['q', 'Yes', '', [['r', 'Measles risk remote. Advise to seek care if a rash develops', '']]],
            ['q', 'No', '', [['q', 'Index case likely measles?', '', [
              ['q', 'No', '', [['r', 'Measles risk remote', '']]],
              ['q', 'Yes', '', [['a', 'Measles IgG testing (Algorithm 4)', '']]]]]]]]]]],
          ['t', 'Rubella*', '', [['q', '2 vaccine doses or previous positive rubella antibody?', '', [
            ['q', 'Yes', '', [['r', 'Rubella risk remote', 'j']]],
            ['q', 'No', '', [['a', 'Rubella IgG and IgM testing (Algorithm 3)', '']]]]]]]]],
        ['q', 'Vesicular rash (chickenpox or shingles)', 't', [
          ['q', 'Reliable history of chickenpox or shingles, previous IgG, or 2 doses of varicella vaccine?', '', [
            ['q', 'Yes', '', [['r', 'Do not test. Advise to seek care if a rash develops', '']]],
            ['q', 'No', '', [['a', 'VZV IgG testing (Algorithm 5)', '']]]]]]]]],
      note: '* Measles and rubella testing depends on local epidemiology.',
      fn: {
        j: 'If regarded as immune, the risk of rubella is remote, but the person should return for testing if a relevant illness (rash, arthralgia) develops.',
        t: 'Hand, foot and mouth disease (enteroviruses) can look like chickenpox: send a throat or vesicle swab for PCR when the features are not clearly VZV.'
      } },
    { title: 'Algorithm 2: parvovirus B19',
      tree: ['t', 'B19 IgM and IgG on blood taken soon after contact (ideally within 4 weeks)', 'a,b,c,d', [
        ['q', 'IgG not reactive or equivocal, IgM not reactive', '', [['r', 'Susceptible to parvovirus B19. Send further serum 1 month after last contact even if asymptomatic, or earlier if illness develops. Advise to seek care if rash or symptoms develop', 'i']]],
        ['q', 'IgG reactive, IgM not reactive', 'd,e', [['r', 'Evidence of past (not recent) parvovirus B19 infection, indicating immunity', '']]],
        ['q', 'IgG reactive or not, IgM reactive', 'f,g', [
          ['a', 'Consider B19 NAAT or an alternative IgM assay. Test an earlier sample, or further serum 7 to 10 days later for IgG seroconversion', 'h', [
            ['r', 'Confirmed IgM reactive: evidence of recent parvovirus B19 infection. If pregnancy ongoing, refer to obstetrician for fetal monitoring', '']]]]]]],
      fn: {
        a: 'Parvovirus B19 is infectious for 7 to 10 days before the rash, including the day of onset.',
        b: 'Fetal loss and hydrops risk is highest within the first 20 weeks. After 20 weeks the risk is low, but still follow the algorithm.',
        c: 'If a booking blood taken 4 or more weeks before the contact is available, test it for IgG instead. If IgG positive, the risk is remote.',
        d: 'If contact is declared 1 month or more after exposure, a negative IgM may not exclude recent infection: test an earlier sample if possible.',
        e: 'Testing earlier and current samples may show unrecognised infection in pregnancy by IgG seroconversion: seek specialist advice.',
        f: 'IgM can persist. Testing an earlier sample can show whether seroconversion has happened.',
        g: 'Low-level IgM reactivity is often non-specific. Consider cross-reacting IgM and recent EBV infection.',
        h: 'If confirmation is delayed, issue an interim report stating that low reactivity may be non-specific.',
        i: 'Test the later sample for B19 IgG and IgM.'
      } },
    { title: 'Algorithm 3: rubella (no evidence of past infection or vaccination)',
      tree: ['t', 'Rubella IgM and IgG on blood taken soon after contact (ideally within 4 weeks)', 'c,d,f,j,k', [
        ['q', 'IgG not reactive or equivocal, IgM not reactive', '', [['r', 'No evidence of immunity to rubella: regard as susceptible. Test serum 1 month after last contact, or earlier if illness develops', 'n,o']]],
        ['q', 'IgG reactive, IgM not reactive', '', [['r', 'No evidence of recent primary rubella. Regard as immune, whatever the vaccination status', '']]],
        ['q', 'IgG reactive or not, IgM reactive', 'g,l,m', [
          ['a', 'Second confirmatory IgM test and/or reference laboratory confirmation with IgG avidity. Issue an interim report', 'p', [
            ['r', 'Report as the reference laboratory indicates. Consider public health notification of the initial result', '']]]]]]],
      fn: {
        c: 'If a booking blood taken 4 or more weeks before the contact is available, test it for IgG instead. If IgG positive, the risk is remote.',
        d: 'If contact is declared 1 month or more after exposure, a negative IgM may not exclude recent infection: test an earlier sample if possible.',
        f: 'IgM can persist. Testing an earlier sample can show whether seroconversion has happened.',
        g: 'Low-level IgM reactivity is often non-specific. Consider cross-reacting IgM and recent EBV infection.',
        j: 'For people whose rubella immunity is unknown or unconfirmed.',
        k: 'Severe defects occur mainly with infection in the first 16 weeks; deafness can follow infection at 16 to 20 weeks. After 20 weeks the risk is remote, but keep testing to date the infection.',
        l: 'If an earlier sample was IgG negative and seroconversion has occurred, investigate further.',
        m: 'Primary rubella is uncommon in the UK and most initial reactive IgM results are false positive. Contact the clinical team and make sure a follow-up sample arrives in time.',
        n: 'If confirmed susceptible, advise 2 doses of MMR after pregnancy (if no contraindication).',
        o: 'Test the later serum for rubella IgG and IgM; consider NAAT (oral fluid, throat swab or urine) if illness develops or seroconversion is seen.',
        p: 'Obtain further serum 7 to 10 days after the first test, or test stored earlier blood. Results compatible with rubella always go to the reference laboratory for confirmation and avidity.'
      } },
    { title: 'Algorithm 4: measles',
      tree: ['t', 'Measles IgG on blood taken soon after contact (ideally within 6 days)', 'c,q,r', [
        ['q', 'Not reactive', '', [['r', 'Susceptible to measles. Consider HNIG prophylaxis and advise vaccination after pregnancy. See the Green Book and UKHSA guidance', 'n']]],
        ['q', 'Equivocal', '', [['r', 'Uncertain immunity. Prophylaxis not offered: most people with equivocal serology have adequate immunity. Consider vaccination after pregnancy', '']]],
        ['q', 'Reactive', '', [['r', 'Evidence of immunity from past infection or immunisation. Regard as immune', '']]]]],
      fn: {
        c: 'If a booking blood taken 4 or more weeks before the contact is available, test it for IgG instead. If IgG positive, the risk is remote.',
        n: 'Advise 2 doses of MMR after pregnancy (if no contraindication).',
        q: 'HNIG is given to susceptible pregnant people up to 6 days after exposure.',
        r: 'Isolated IgG results from samples taken 6 or more days after exposure cannot be interpreted here: follow UKHSA measles post-exposure guidance.'
      } },
    { title: 'Algorithm 5: varicella zoster (VZV)',
      tree: ['t', 'Quantitative VZV IgG on blood taken soon after contact (for qualitative assays see the table below)', 'c', [
        ['q', 'Under 100 mIU/mL', '', [['r', 'Susceptible to chickenpox. Risk-assess the exposure; if significant, consider prophylaxis', 's']]],
        ['q', '100 mIU/mL or more', '', [['r', 'Evidence of immunity from past infection or immunisation. Regard as immune', '']]]]],
      fn: {
        c: 'If a booking blood taken 4 or more weeks before the contact is available, test it for IgG instead. If IgG positive, the risk is remote.',
        s: 'Oral antivirals are now the prophylaxis of choice for susceptible pregnant contacts at any stage. Offer IVIG only if oral antivirals cannot be taken (malabsorption, renal toxicity).'
      } }
  ],
  tables: [
    { title: 'Parvovirus B19 IgM and IgG', head: ['B19 IgG', 'B19 IgM', 'Interpretation', 'Notes'], rows: [
      ['Not reactive or equivocal', 'Not reactive', 'Susceptible to parvovirus B19. Send serum 1 month after last contact even if asymptomatic, or earlier if illness develops.', 'Advise to seek care if rash or symptoms develop.'],
      ['Reactive', 'Not reactive', 'Past (not recent) parvovirus B19 infection, indicating immunity.', ''],
      ['Reactive or not reactive', 'Reactive', 'After additional testing, confirmed IgM reactive: recent B19 infection. If pregnancy ongoing, refer to obstetrician for fetal monitoring.', 'Test earlier samples or further serum 7 to 10 days later. Consider B19 NAAT or an alternative IgM assay.']] },
    { title: 'Rubella IgM and IgG', head: ['Rubella IgG', 'Rubella IgM', 'Interpretation', 'Notes'], rows: [
      ['Not reactive or equivocal', 'Not reactive', 'No evidence of immunity: regard as susceptible. Test serum 1 month after last contact, or earlier if illness develops.', 'Consider NAAT (oral fluid, throat swab or urine) if illness or seroconversion.'],
      ['Reactive', 'Not reactive', 'No evidence of recent primary rubella. Regard as immune, whatever the vaccination status.', ''],
      ['Reactive or not reactive', 'Reactive', 'Issue an interim report; report results from the reference laboratory.', 'Test earlier samples or further serum 7 to 10 days later. Refer for confirmation and avidity. Consider public health notification.']] },
    { title: 'Measles IgG', head: ['Measles IgG', 'Interpretation', 'Notes'], rows: [
      ['Not reactive', 'Susceptible to measles. Consider HNIG and advise vaccination after pregnancy.', 'HNIG recommended (within 6 days).'],
      ['Equivocal', 'Uncertain immunity. Prophylaxis not offered.', 'Most with equivocal serology are immune. Consider vaccination after pregnancy.'],
      ['Reactive', 'Immune from past infection or immunisation.', '']] },
    { title: 'VZV IgG', head: ['VZV IgG', 'Interpretation', 'Notes'], rows: [
      ['Quantitative under 100 mIU/mL', 'Susceptible to chickenpox. Consider prophylaxis per UKHSA guidance.', ''],
      ['Quantitative 100 mIU/mL or more', 'Immune from past infection or immunisation.', ''],
      ['Qualitative not reactive', 'Susceptible. Retest with a quantitative assay.', 'If the quantitative result is not back within 7 days of exposure, give prophylaxis.'],
      ['Qualitative equivocal', 'Uncertain immunity. Retest with a quantitative assay.', 'If the quantitative result is not back within 7 days of exposure, give prophylaxis.'],
      ['Qualitative reactive', 'Immune. Retest quantitatively and interpret per UKHSA guidance.', '']] }
  ]
});

})(window.SMI_DATA);
