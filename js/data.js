/**
 * DoctorNet India — Structured Content Store
 * All facts, figures, stories, media links, districts, and volunteer rosters
 * sourced directly from the existing DoctorNet India Google Site.
 */

window.DOCTORNET_DATA = {
  contact: {
    email: "doctornet.india@gmail.com",
    phonePrimary: "+91 99446 22570",
    phonePrimaryClean: "919944622570",
    whatsappAlt: "+91 94426 39490",
    whatsappAltClean: "919442639490",
    appealsCoordinator: "Mrs. Rajalakshmi",
    appealsPhone: "+91 95009 79989",
    appealsPhoneClean: "919500979989",
    facebook: "https://facebook.com/doctornetindia",
    instagram: "https://instagram.com/doctornet.india",
    youtubeChannel: "https://www.youtube.com/channel/UCMUAHBXJzbcsSlPsnlylhRQ/videos",
    hospitalForm: "https://tiny.cc/hospital_schemes",
    pledgeFormEmbed: "https://docs.google.com/forms/d/e/1FAIpQLSe3Vhep_D3a4_AP5YF2_h9vEuggubSOlDe5e3AZ1-zH5yclKA/viewform?embedded=true",
    pledgeFormDirect: "https://docs.google.com/forms/d/e/1FAIpQLSe3Vhep_D3a4_AP5YF2_h9vEuggubSOlDe5e3AZ1-zH5yclKA/viewform",
    volunteerFormEmbed: "https://docs.google.com/forms/d/1grb3NDch3OwuhfF-06DJjs-rUPignEHqVd-LlYuZzCU/viewform?embedded=true",
    volunteerFormDirect: "https://docs.google.com/forms/d/1grb3NDch3OwuhfF-06DJjs-rUPignEHqVd-LlYuZzCU/viewform",
    cmchisPortal: "https://www.cmchistn.com/",
    cmchisTamilFaq: "https://www.cmchistn.com/circular/FAQ_tamil.pdf",
    patientsSheet2020: "https://docs.google.com/spreadsheets/d/142EJlGfv2wHe3t5dZ1f6K0mEF8RANmwimVV6QnPKVGo/edit",
    newsletterNov2019: "https://drive.google.com/file/d/1BUfWbkU_ULe5H16exKr7GmomgGAZhIQk/view?usp=sharing"
  },

  programs: [
    {
      id: "curative",
      tag: "Core Program",
      title: "Curative Health Guidance",
      metric: "4,200+ Patients Guided",
      period: "2017 – April 2026",
      summary: "Guided 4,200+ socio-economically disadvantaged patients across Tamil Nadu & Kerala—75% rural, 8% tribal, and 17% urban—combining specialist hospital navigation with steadfast emotional reassurance.",
      highlights: [
        "Direct referrals from grassroots NGOs, village health workers, and tribal hospitals",
        "Coordination with 600+ empathetic specialist doctors for accurate diagnosis and treatment pathways",
        "Navigation of government hospitals, TN CMCHIS / Ayushman Bharat schemes, and charitable subsidies"
      ],
      breakdown: [
        { label: "Rural", value: "75%" },
        { label: "Urban Marginalized", value: "17%" },
        { label: "Tribal Communities", value: "8%" }
      ],
      image: "assets/images/rural-care.jpg",
      imageCaption: "Walking alongside rural families from first referral to recovery."
    },
    {
      id: "support-groups",
      tag: "Peer Care",
      title: "Patient Support Groups",
      metric: "Renal · Cancer · Differently Abled",
      period: "Ongoing Peer Circles",
      summary: "Long-term illnesses demand more than prescriptions. Our 3 patient support groups—Renal, Cancer, and Differently Abled—are led by recovered patients and volunteers who hold space for families through every milestone.",
      highlights: [
        "Renal Support Group: dialysis check-ins, transplant guidance, and regular emotional companionship",
        "Cancer Support Group: diagnosis-to-recovery accompaniment across Chennai and Coimbatore hospitals",
        "Differently Abled Support Group: rehabilitation referrals, livelihood linkage, and government welfare access"
      ],
      breakdown: [
        { label: "Renal Care", value: "5 Volunteers" },
        { label: "Cancer Care", value: "5 Volunteers" },
        { label: "Differently Abled", value: "3 Volunteers" }
      ],
      image: "assets/images/support-circle.jpg",
      imageCaption: "Peer circles where patients and families find solidarity and hope.",
      videoId: "nIcKw-zncBc",
      videoLabel: "Watch Differently Abled Support Group Meet (Aug 2026)"
    },
    {
      id: "phc",
      tag: "Public Health",
      title: "Govt. PHC Collaboration",
      metric: "89 PHCs in Coimbatore",
      period: "District-Wide Partnership",
      summary: "Providing compassionate emotional support and continuous follow-up to high-risk pregnant women referred across 89 Government Primary Health Centres (PHCs) in Coimbatore district.",
      highlights: [
        "Close collaboration with public health nurses and PHC medical officers",
        "Regular warm check-ins reducing fear and drop-off during high-risk pregnancies",
        "Seamless escalation to tertiary government and charitable hospitals when needed"
      ],
      breakdown: [
        { label: "Partner Centres", value: "89 PHCs" },
        { label: "District", value: "Coimbatore" },
        { label: "Focus", value: "Maternal Care" }
      ],
      image: "assets/images/rural-care.jpg",
      imageCaption: "Strengthening public health systems through human warmth."
    },
    {
      id: "mental-community",
      tag: "Preventive Health",
      title: "Mental Health, Community & School Outreach",
      metric: "Community-Led Prevention",
      period: "Payir & Coimbatore",
      summary: "Moving upstream with a multi-tier community mental health pilot alongside Payir, sustained health outreach in a marginalized Coimbatore community, and preventive health sessions in Government schools.",
      highlights: [
        "Multi-tier community mental health pilot co-designed with Payir (Perambalur)",
        "Sustained community health presence in a marginalized Coimbatore neighborhood",
        "Preventive health and well-being education sessions across Coimbatore Government schools"
      ],
      breakdown: [
        { label: "Mental Health", value: "Payir Pilot" },
        { label: "Youth Reach", value: "Govt. Schools" },
        { label: "Alignment", value: "UN SDG 3" }
      ],
      image: "assets/images/hero-community.jpg",
      imageCaption: "Preventive health rooted in dignity, dialogue, and local leadership."
    },
    {
      id: "pandemic",
      tag: "2020–2021 Archive",
      title: "COVID-19 Pandemic Relief",
      metric: "400+ Villages · 400 Callers",
      period: "First & Second Waves",
      summary: "When rural lockdowns cut families off from hospitals, DoctorNet mobilized volunteer doctors and 24 psychologists to bring medical guidance and crisis counseling directly to villages.",
      highlights: [
        "2nd Wave (May–June 2021): Guided 154+ rural COVID patients via tele-consultation & home isolation support; trained AID India volunteers across 400+ Tamil Nadu villages",
        "1st Wave (2020): Partnered with SOCHARA and MNI for a free 24-psychologist helpline counseling 400 distress callers from small towns and villages",
        "Maintained lockdown follow-ups for existing patients and facilitated COVID insurance for 12 high-risk patients"
      ],
      breakdown: [
        { label: "Villages Reached", value: "400+" },
        { label: "Helpline Callers", value: "400" },
        { label: "Psychologists", value: "24" }
      ],
      image: "assets/images/support-circle.jpg",
      imageCaption: "Community-rooted tele-care and mental health support during crisis.",
      externalLink: "https://www.youtube.com/channel/UCMUAHBXJzbcsSlPsnlylhRQ/videos",
      externalLabel: "Watch COVID Awareness Videos on YouTube"
    }
  ],

  /* 25 Districts plotted accurately on our stylized South India (Tamil Nadu + Kerala) SVG canvas (viewBox 0 0 420 500) */
  districts: [
    // Tamil Nadu (19)
    { id: "chennai", name: "Chennai", region: "tn", x: 325, y: 74, badge: "Tertiary Care Hub", note: "Partner tertiary centers including Adyar Cancer Institute & Kauvery Hospital (free newborn brain/spine surgery)." },
    { id: "kancheepuram", name: "Kancheepuram", region: "tn", x: 298, y: 92, badge: "Northern TN", note: "Rural referrals coordinated with Chennai and Vellore specialist hospitals." },
    { id: "vellore", name: "Vellore (CMC)", region: "tn", x: 256, y: 86, badge: "Key Hospital Partner", note: "Trusted clinical partner Christian Medical College (CMC) Vellore; winner of 2023 Equity in Health poster award." },
    { id: "tiruvannamalai", name: "Tiruvannamalai", region: "tn", x: 250, y: 128, badge: "Rural Network", note: "Village referrals connected to specialist consultations and subsidized care." },
    { id: "salem", name: "Salem", region: "tn", x: 204, y: 184, badge: "Western-Central TN", note: "Regional referral bridge connecting rural and hill families to tertiary clinics." },
    { id: "erode", name: "Erode", region: "tn", x: 170, y: 204, badge: "Western TN", note: "Active patient navigation corridor linking rural blocks with Coimbatore hospitals." },
    { id: "namakkal", name: "Namakkal", region: "tn", x: 205, y: 218, badge: "Central TN", note: "Ongoing specialist referrals and government health insurance guidance." },
    { id: "perambalur", name: "Perambalur (Payir)", region: "tn", x: 248, y: 224, badge: "Grassroots Partner", note: "Home to partner NGO Payir — co-anchoring rural referrals, community mental health pilot, and school outreach." },
    { id: "coimbatore", name: "Coimbatore (89 PHCs)", region: "tn", x: 130, y: 234, badge: "Headquarters · 89 PHCs", note: "Founded here in 2017. Collaborating across 89 Govt. PHCs, PSG Hospital, Ganga Hospital, GKNM, and Govt. schools." },
    { id: "tirupur", name: "Tirupur", region: "tn", x: 158, y: 242, badge: "Western TN", note: "Serving rural and industrial-belt disadvantaged families including Dharapuram emergency referrals." },
    { id: "karur", name: "Karur", region: "tn", x: 202, y: 248, badge: "Central TN", note: "Rural patient referrals and post-treatment continuity support." },
    { id: "tiruchirapalli", name: "Tiruchirapalli", region: "tn", x: 240, y: 256, badge: "Central Hub", note: "Central Tamil Nadu referral point connecting delta and dryland districts." },
    { id: "thanjavur", name: "Thanjavur", region: "tn", x: 278, y: 264, badge: "Cauvery Delta", note: "Delta community referrals and CMCHIS insurance navigation." },
    { id: "nagapattinam", name: "Nagapattinam", region: "tn", x: 312, y: 266, badge: "Coastal TN", note: "Coastal and rural families guided through specialist diagnosis and care." },
    { id: "oddanchatram", name: "Oddanchatram", region: "tn", x: 178, y: 282, badge: "Partner Hospital", note: "Close collaboration with Christian Fellowship Hospital (CFH) Oddanchatram for affordable rural care." },
    { id: "dindigul", name: "Dindigul", region: "tn", x: 200, y: 294, badge: "Southern-Central TN", note: "Connecting Palani and surrounding rural villages to sound medical advice." },
    { id: "madurai", name: "Madurai", region: "tn", x: 214, y: 336, badge: "Southern Hub", note: "Regional referral support for southern Tamil Nadu rural patients." },
    { id: "virudhunagar", name: "Virudhunagar", region: "tn", x: 202, y: 370, badge: "Southern TN", note: "Patient follow-up, hospital accompaniment, and subsidy facilitation." },
    { id: "tirunelveli", name: "Tirunelveli", region: "tn", x: 184, y: 422, badge: "Deep South TN", note: "Extending empathetic medical navigation all the way to southern Tamil Nadu." },

    // Tribal & Kerala Regions (6)
    { id: "sittilingi", name: "Sittilingi (Tribal)", region: "tribal", x: 230, y: 172, badge: "Tribal Health Partner", note: "Partnering with Tribal Health Initiative (THI), Sittilingi to support Adivasi patients needing tertiary care." },
    { id: "sathyamangalam", name: "Sathyamangalam", region: "tribal", x: 146, y: 186, badge: "Urali Tribal Outreach", note: "Referral links established with the Urali tribal community in Gundri near Sathyamangalam Tiger Reserve." },
    { id: "gudalur", name: "Gudalur (Kerala Border)", region: "tribal", x: 102, y: 192, badge: "ASHWINI Adivasi Hospital", note: "Deep partnership with ASHWINI Gudalur Adivasi Hospital — interfacing with specialists, blood donors, and transport." },
    { id: "nilgiris", name: "Nilgiris (Tribal)", region: "tribal", x: 122, y: 206, badge: "Hill & Tribal Care", note: "Dedicated field volunteers guiding Nilgiris tribal families through unfamiliar city hospitals." },
    { id: "marayoor", name: "Marayoor, Kerala", region: "tribal", x: 136, y: 288, badge: "Kerala Outreach", note: "Cross-border healthcare guidance for tribal and rural communities in the Western Ghats of Kerala." },
    { id: "kodaikanal", name: "Kodaikanal Hills (KC Patty)", region: "tribal", x: 162, y: 304, badge: "KC Patty PHC Partner", note: "Bridging cultural and geographic gaps for Adivasi patients from Kodaikanal & Palani hills with Dr. Rajkumar." }
  ],

  donationTiers: [
    {
      amount: 500,
      label: "₹500",
      title: "First Village-to-Hospital Visit",
      description: "Covers a disadvantaged patient's first village-to-hospital travel, registration, and accompanied consultation.",
      impactTag: "Removes the very first barrier to care"
    },
    {
      amount: 2000,
      label: "₹2,000",
      title: "Essential Diagnostic Tests",
      description: "Covers critical lab panels, scans, and biopsy diagnostics needed so specialist doctors can establish a clear treatment plan.",
      impactTag: "Unlocks an accurate diagnosis"
    },
    {
      amount: 10000,
      label: "₹10,000",
      title: "A Month of Chemotherapy Follow-Up",
      description: "Sustains a cancer patient through a full month of chemotherapy cycles, medicines, nutrition, and volunteer check-ins.",
      impactTag: "Keeps life-saving care uninterrupted"
    },
    {
      amount: 50000,
      label: "₹50,000+",
      title: "Co-Fund Critical Surgery or BMT",
      description: "Directly co-funds a major hospital surgery, transplant, or bone marrow transplantation alongside government & hospital subsidies.",
      impactTag: "Saves a young life in crisis"
    }
  ],

  timeline: [
    {
      id: "2025-26",
      year: "2025–26",
      range: "April 2025 – March 2026",
      patients: 450,
      patientsLabel: "450 patients (+111 in Jan–Mar 2025)",
      subsidy: 23,
      subsidyLabel: "₹23 Lakhs (+₹2.12L in Q1 2025)",
      surgeries: "Govt. Insurance Connected",
      headline: "Latest Annual Impact Report",
      summary: "Guided 450 disadvantaged patients for specialist advice and hospital care, connected eligible families with government health insurance, and facilitated ₹23 Lakhs in hospitalization subsidies (plus 111 patients and ₹2.12 Lakhs subsidy in Jan–Mar 2025).",
      videos: [
        { id: "lzcfrE96cLA", title: "DoctorNet India Newsletter (Apr 2025 – Mar 2026)" }
      ]
    },
    {
      id: "2024",
      year: "2024",
      range: "January – December 2024",
      patients: 570,
      patientsLabel: "570 patients guided",
      subsidy: 43,
      subsidyLabel: "₹43 Lakhs hospital subsidies",
      surgeries: "60 Govt. insurance surgeries",
      headline: "Highest Annual Reach & Subsidies",
      summary: "Supported 570 rural, tribal, and urban disadvantaged patients across Tamil Nadu and Kerala, unlocking ₹43 Lakhs in charitable hospital subsidies and 60 government health insurance surgeries.",
      videos: [
        { id: "gwohn6DkfCY", title: "2024 Newsletter | 2024 செய்தி மடல்" },
        { id: "Hfnn50fAD8U", title: "2024 Annual Highlights Video" }
      ]
    },
    {
      id: "2023",
      year: "2023",
      range: "January – December 2023",
      patients: 421,
      patientsLabel: "421 patients guided",
      subsidy: 27.5,
      subsidyLabel: "₹27.5 Lakhs hospital subsidies",
      surgeries: "37 Govt. insurance surgeries",
      headline: "CMC Vellore Award & Scaling Subsidies",
      summary: "Guided 421 patients, facilitated ₹27.5 Lakhs in hospital subsidies and 37 government insurance surgeries, and won an award at the Equity in Health Conference at CMC Vellore (Nov 2023).",
      videos: []
    },
    {
      id: "2021-22",
      year: "2021–22",
      range: "2021 & 2022 Combined",
      patients: 325,
      patientsLabel: "301 (2022) · 350+ (2021)",
      subsidy: 0,
      subsidyLabel: "Pandemic & 5-Year Milestone",
      surgeries: "400+ Villages Reached",
      headline: "5-Year Milestone & Second Wave Response",
      summary: "2022: Guided 301 patients across Tamil Nadu celebrating 5 years of service. 2021: Guided 150+ rural COVID patients across 400+ villages alongside 200+ non-COVID patients.",
      videos: [
        { id: "LLNLZbcTL2U", title: "2022 Five-Year Report Video" },
        { id: "UtxEdnmqJgY", title: "2021 Annual & COVID Relief Video" },
        { id: "z-N2Q0Po2c0", title: "5-Year Video Report" }
      ]
    },
    {
      id: "2019-20",
      year: "2019–20",
      range: "2019 & 2020 Records",
      patients: 250,
      patientsLabel: "250 patients (17 districts)",
      subsidy: 0,
      subsidyLabel: "24-Psychologist Helpline",
      surgeries: "47% Recovered · 40% In Care",
      headline: "17 Districts, Tribal Visits & Lockdown Continuity",
      summary: "2020: Sustained follow-ups through lockdown plus a free 24-psychologist helpline (400 callers). 2019: Guided 250 patients across 17 districts in TN, Kerala & Assam, trained 40 activists in a 2-day health workshop, and visited Sittilingi, Gudalur & Oddanchatram tribal hospitals.",
      videos: []
    },
    {
      id: "2017-18",
      year: "2017–18",
      range: "January 2017 – 2018",
      patients: 40,
      patientsLabel: "First 40 patients",
      subsidy: 0,
      subsidyLabel: "Trust-First Foundation",
      surgeries: "TN & Pondicherry",
      headline: "Humble Beginnings in Coimbatore",
      summary: "Started in January 2017 by a small circle of empathetic doctors and volunteers, guiding our first 40 patients across Tamil Nadu and Pondicherry and laying the foundation of a trust-first referral network.",
      videos: []
    }
  ],

  press: [
    {
      outlet: "The Hindu",
      date: "Nov 2026",
      title: "\"An Empathy Net\" — Chennai Edition Feature",
      blurb: "Feature by Liffy Thomas highlighting DoctorNet India's volunteer-driven medical navigation model across Tamil Nadu.",
      url: null
    },
    {
      outlet: "Anandha Vikatan",
      date: "Aug–Sep 2026 & 2025",
      title: "3-Page Print Feature, Renal Support Meet & 2,500+ Beneficiaries",
      blurb: "In-depth coverage including the Coimbatore Dialysis Patients Support Meet and DoctorNet's 7-year journey.",
      url: "https://www.vikatan.com/health/dialysis-patients-support-meeting-held-in-coimbatore",
      secondaryUrl: "https://www.vikatan.com/health/doctornet-more-than-2500-beneficiaries-in-7-years-doctor-net-movement-extends-a-helping-hand",
      secondaryLabel: "7-Year Feature"
    },
    {
      outlet: "Kungumam Weekly",
      date: "Jul 2026",
      title: "Weekly Feature Profile (PDF)",
      blurb: "Spotlight on grassroots volunteer accompaniment for rural families navigating city hospitals.",
      url: "https://drive.google.com/file/d/1nNj8HiEV9S7MYmmMHX2vFQCIRSVi4JeD/view"
    },
    {
      outlet: "Nivarana",
      date: "2024",
      title: "\"The Village That Saved Me: A Mother's Story\"",
      blurb: "A moving public-health narrative chronicling struggle, solidarity, and survival enabled by grassroots care.",
      url: "https://nivarana.org/vital-signs/the-village-that-saved-me-a-mothers-story-of-struggle-and-survival"
    },
    {
      outlet: "GaonConnection",
      date: "2022",
      title: "Bridging Tribal Healthcare Inequity Across Tamil Nadu",
      blurb: "National rural-reporting feature on DoctorNet India, Ekta Parishad, and tribal cancer & specialist care.",
      url: "https://www.gaonconnection.com/english/tamil-nadu-tribal-healthcare-coimbatore-doctornet-india-cancer-ekta-parishad-rural-health-doctors-remote-areas-poverty-50480/articleshow/124945107.html"
    },
    {
      outlet: "BBC Tamil",
      date: "2019",
      title: "Early Profile of DoctorNet India",
      blurb: "One of the earliest regional spotlights on how empathetic doctors bridged rural health gaps.",
      url: "https://www.bbc.com/tamil/india-50762889"
    }
  ],

  monthlyNewsletters: [
    {
      date: "Apr 2025 – Mar 2026",
      title: "Annual Newsletter (2025–2026)",
      patients: "450 patients · ₹23L subsidy",
      summary: "Specialist medical guidance, government health insurance navigation, and hospital fee subsidies across Tamil Nadu & Kerala.",
      videoId: "lzcfrE96cLA",
      canvaUrl: "",
      pdfUrl: ""
    },
    {
      date: "Jan – Dec 2024",
      title: "2024 Newsletter | 2024 செய்தி மடல்",
      patients: "570 patients · ₹43L subsidy · 60 surgeries",
      summary: "Bilingual annual summary highlighting 60 TN Govt. insurance surgeries and ₹43 Lakhs in charitable hospital subsidies.",
      videoId: "gwohn6DkfCY",
      canvaUrl: "",
      pdfUrl: ""
    },
    {
      date: "Jan – Dec 2023",
      title: "2023 Annual Newsletter",
      patients: "421 patients · ₹27.5L subsidy · 37 surgeries",
      summary: "Scaling specialist navigation and winning the Equity in Health Conference poster award at CMC Vellore.",
      videoId: "Hfnn50fAD8U",
      canvaUrl: "",
      pdfUrl: ""
    },
    {
      date: "Dec 2019",
      title: "December 2019 Monthly Newsletter",
      patients: "17 patients · 8 districts",
      summary: "Monthly field digest documenting patient follow-ups, referrals, and outcomes (47% recovered completely, 40% continuing care).",
      videoId: "",
      canvaUrl: "",
      pdfUrl: "https://drive.google.com/file/d/1BUfWbkU_ULe5H16exKr7GmomgGAZhIQk/view?usp=sharing"
    },
    {
      date: "Nov 2019",
      title: "November 2019 Monthly Newsletter",
      patients: "27 patients guided",
      summary: "Rural and tribal hospital referrals, preventive health outreach, and volunteer coordination updates.",
      videoId: "",
      canvaUrl: "",
      pdfUrl: "https://drive.google.com/file/d/1s5-NdiYyUQeHGtfsuucYC_bJcfjM0izU/view?usp=sharing"
    },
    {
      date: "Oct 2019",
      title: "October 2019 Monthly Newsletter",
      patients: "18 patients guided",
      summary: "Monthly community health update and specialist referral outcomes across Tamil Nadu and Kerala.",
      videoId: "",
      canvaUrl: "",
      pdfUrl: "https://drive.google.com/file/d/1_0Vf7pgno2XDtIxoVtnd6OryjkIFWnpB/view?usp=sharing"
    }
  ],

  fieldMilestones: [
    {
      date: "July 2025",
      title: "Remembering Mrs. Kalpana",
      summary: "On 4 July 2025, Mrs. Kalpana passed away after bravely fighting cancer for a year. Over six years, her empathetic care for hundreds of patients—especially kidney patients—left lasting change.",
      videoId: "KtEtcyO_ITU",
      videoLabel: "Watch Tribute Video"
    },
    {
      date: "5–6 April 2025",
      title: "Annual Volunteer Meet",
      summary: "Two days of reflection and learning with Prasanna Saligram (social determinants of health), Senthil (Payir), Prema (Tribal Health Initiative), and psychologist Nalini on volunteer self-care."
    },
    {
      date: "Nov 2023",
      title: "Award at Equity in Health Conference, CMC Vellore",
      summary: "DoctorNet India presented a poster on grassroots healthcare navigation at Christian Medical College, Vellore, and won an award recognizing its model."
    },
    {
      date: "Sep 2022",
      title: "Five Years of DoctorNet India",
      summary: "170 people gathered to celebrate 5 years alongside Dr. Rajkumar Ramasamy and teams from Payir, Gudalur Adivasi Hospital, Tribal Health Initiative (Sittilingi), and KC Patty.",
      videoId: "z-N2Q0Po2c0",
      videoLabel: "Watch 5-Year Report"
    },
    {
      date: "2021 – 2022",
      title: "TNAU Student Support & \"Why Work in Rural?\" Webinar",
      summary: "Guided a differently abled student from rehabilitation with Ganga Hospital & Payir to TNAU admission (Feb 2022); hosted 90 doctors in our webinar with Dr. Regi, Dr. Nandakumar, Dr. Shylaja & Dr. Rajkumar (Dec 2021)."
    },
    {
      date: "2019 – 2021",
      title: "SOCHARA Fellowship & Gundri Tribal Outreach",
      summary: "Founders completed SOCHARA's 1-year Community Health Learning Programme (Jun 2021) and visited the Urali tribe in Gundri near Sathyamangalam Tiger Reserve to build referral bridges (Sep 2019)."
    }
  ],

  testimonials: [
    {
      category: "hospitals",
      quote: "We have responded to 16 referrals from DoctorNet to CMC in the last 1.5 years and provided care to many of them. Aravindan, Abirami and team have contributed to making health care accessible in needy areas.",
      author: "Dr. Anand Zachariah",
      role: "Medicine Dept., CMC Vellore",
      date: "Nov 2022",
      featured: true
    },
    {
      category: "hospitals",
      quote: "What began as a compassionate vision in the hearts of one dedicated couple has today blossomed into a remarkable movement of healing and hope across Tamil Nadu. In a world where many speak loudly, you have chosen to serve quietly.",
      author: "Dr. Jeyachandran Karunakaran",
      role: "Smart Mini Health Center",
      date: "May 2026",
      featured: true
    },
    {
      category: "tribal",
      quote: "When we became partners with DoctorNet India, we found a refreshing organization that bridged the huge gap between our Adivasi patients and the existing health system through personalized and loving care.",
      author: "Dr. Rajkumar",
      role: "KC Patty PHC, Kodaikanal Hills",
      featured: true
    },
    {
      category: "tribal",
      quote: "Helped tribal patients in all possible ways — interfacing with consulting doctors, blood donors, and transport.",
      author: "Dr. Mrudula",
      role: "ASHWINI Gudalur Adivasi Hospital"
    },
    {
      category: "hospitals",
      quote: "DoctorNet India's dedicated volunteers ensure rural patients from remote hills reach affordable hospital care without getting lost in the system.",
      author: "Dr. Immanuel",
      role: "Christian Fellowship Hospital, Oddanchatram",
      date: "Jan 2021"
    },
    {
      category: "hospitals",
      quote: "They are the mastermind and also the foot soldier — waiting long hours outside clinics and holding hands with communities.",
      author: "Dr. Ilangovan Veerappan",
      role: "Nephrology & Kidney Transplant Specialist"
    },
    {
      category: "hospitals",
      quote: "Touched and amazed by their sincerity and drive to network the need to the availability.",
      author: "Dr. Madhu Periasamy",
      role: "Plastic Surgeon, Ganga Hospital"
    },
    {
      category: "grassroots",
      quote: "Village volunteers directly connect patients to doctors, get diagnoses, follow up, and organize surgeries free or at low cost.",
      author: "Dr. Balaji Sampath",
      role: "Founder, AID India"
    },
    {
      category: "grassroots",
      quote: "Gave poor women in Kodaikanal & Palani hill villages access to sound medical advice.",
      author: "Mr. David Barun Kumar",
      role: "Founder, India Nirman Sangh"
    },
    {
      category: "grassroots",
      quote: "DoctorNet serves ordinary, tribal, and marginalized families with motherly care and human warmth across Tamil Nadu and Kerala.",
      author: "Thiru. Dhanaraj",
      role: "Ekta Parishad (Tamil Endorsement)"
    }
  ],

  videoTestimonials: [
    {
      id: "MFasY3mOG-8",
      speaker: "Dr. Nandakumar Menon",
      org: "Gudalur Adivasi Hospital",
      title: "Wishes on 5 Years of DoctorNet India"
    },
    {
      id: "O5euNou9LQU",
      speaker: "Dr. Denis Xavier",
      org: "St. John's Hospital, Bangalore",
      title: "Message of Support for DoctorNet India"
    },
    {
      id: "PpC5j6bxLwA",
      speaker: "Recovered Community Member",
      org: "Patient Story",
      title: "Journey of Recovery from Alcohol Addiction"
    }
  ],

  leadership: {
    cofounders: [
      {
        name: "Aravindan R",
        role: "Co-Founder (Since 2017)",
        credentials: "MCA · MSW · SOCHARA Fellowship · NIMHANS Diploma in Community Mental Health",
        bio: "Former Oracle software professional (20+ years) and long-time volunteer with AID India and Payir, anchoring partnerships, community mental health, and systems thinking."
      },
      {
        name: "Abirami D",
        role: "Co-Founder (Since 2017)",
        credentials: "B.Sc. (Biotechnology / Biochemistry) · PG Diploma in Community Health (SOCHARA)",
        bio: "Volunteered 4 years with 'Oru Rubayil Or Uyir' before co-founding DoctorNet India. Serves as the primary bridge guiding volunteers and patients past practical, clinical, and emotional hurdles."
      }
    ],
    trustees: [
      {
        name: "Mr. Guru Mathrubootham",
        role: "Trustee",
        bio: "30+ years in technology and 20+ years volunteering with AID India (since 1998) in education, livelihoods, and environmental rights. B.E. (CEG), MSW (SVMU), and former Secretary of SOCHARA."
      },
      {
        name: "Dr. Preethi Xavier",
        role: "Trustee",
        bio: "Homoeopath anchoring health, education, farming, and watershed work at Payir (Perambalur) and co-founder of Thoorigai Grama Pengal Koottamaippu. Leads community and school health education."
      },
      {
        name: "Dr. Arun Kumar D",
        role: "Trustee",
        bio: "Consultant anaesthetist in Coimbatore with an MD from PGIMER Chandigarh and prior clinical experience in the UK, guiding DoctorNet India's medical governance and equity mission."
      }
    ]
  },

  volunteers: [
    // Patient Navigation & Insurance (10)
    { name: "Rajalakshmi", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Active Appeals & Cancer Coordination" },
    { name: "Santhosh", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Hospital Accompaniment" },
    { name: "Rajesh", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Govt. Hospitals & Insurance" },
    { name: "Shayam", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Registration & Blood Donors" },
    { name: "Hema", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Follow-up & Handover" },
    { name: "Navaneethan", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Logistics & Interpretation" },
    { name: "Gobika", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Patient Onboarding" },
    { name: "Yuvashree", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Post-Treatment Follow-up" },
    { name: "Keerthana", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "CMCHIS & Ayushman Bharat Forms" },
    { name: "Paramu", group: "navigation", groupLabel: "Patient Navigation & Insurance", role: "Village Transport & Accompaniment" },

    // Renal Support Group (5)
    { name: "Mrs. Kalpana", group: "renal", groupLabel: "Renal Support Group", role: "In Loving Memory — 6 years backbone of renal group", memorial: true },
    { name: "Visalakshi", group: "renal", groupLabel: "Renal Support Group", role: "Counseling & Check-ins" },
    { name: "Geetha", group: "renal", groupLabel: "Renal Support Group", role: "Dialysis Group Support" },
    { name: "Ranganayaki", group: "renal", groupLabel: "Renal Support Group", role: "Dialysis Follow-up & Moral Support" },
    { name: "Padma", group: "renal", groupLabel: "Renal Support Group", role: "Multi-Group Support" },

    // Cancer Support Group (5)
    { name: "Rajalakshmi", group: "cancer", groupLabel: "Cancer Support Group", role: "Case Coordination & Appeals" },
    { name: "Sangeetha", group: "cancer", groupLabel: "Cancer Support Group", role: "Hospitalization & Recovery Support" },
    { name: "Deepa", group: "cancer", groupLabel: "Cancer Support Group", role: "Chennai & Coimbatore Cancer Care" },
    { name: "Mahisha", group: "cancer", groupLabel: "Cancer Support Group", role: "Chemotherapy Check-ins" },
    { name: "Brindha", group: "cancer", groupLabel: "Cancer Support Group", role: "Diagnosis-to-Recovery Support" },

    // Differently Abled Support Group (3)
    { name: "Lavanya", group: "abled", groupLabel: "Differently Abled Support", role: "Group Facilitator & Livelihoods" },
    { name: "Ashwini", group: "abled", groupLabel: "Differently Abled Support", role: "Rehabilitation & Govt. Welfare Schemes" },
    { name: "Padma", group: "abled", groupLabel: "Differently Abled Support", role: "Peer Support" },

    // Field, Tribal & School Outreach (9)
    { name: "Selva", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Rural Partner Liaison" },
    { name: "Ramesh", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Coimbatore Outreach" },
    { name: "Madhankumar", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Nilgiris & Kodaikanal Tribal Hospitals" },
    { name: "Angai", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Village Health Workers" },
    { name: "Logeshwari", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Referral Tracking" },
    { name: "Suriya", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Tribal Hospital Navigation" },
    { name: "Elamathi", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Rural Referrals" },
    { name: "Marudhu", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "PHC Liaison" },
    { name: "Janakiraman", group: "outreach", groupLabel: "Field, Tribal & School Outreach", role: "Coimbatore Govt. School Health" }
  ]
};
