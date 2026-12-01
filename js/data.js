/* ============================================================================
   Md Towfiq — Geospatial Engineer & Cloud GIS Portfolio Data
   Zero-Redundancy Structure: Each project, paper & story lives in ONE section.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Md Towfiq",
    shortName: "Md Towfiq",
    role: "Geospatial Engineer · Enterprise Cloud GIS & GeoAI",
    location: "Kolkata, India",
    coords: { lat: 22.5726, lon: 88.3639, crs: "EPSG:4326" },
    email: "mdtowfiq010@gmail.com",
    phone: "+91 9382022828",
    github: "https://github.com/Md-Towfiq",
    linkedin: "https://www.linkedin.com/in/mdtowfiq",
    googleSite: "https://sites.google.com/view/md-towfiq",
    storyMap: "https://storymaps.arcgis.com/stories/b17f019cd80e4ed5aed0552e0811b811",
    contactForm: "https://docs.google.com/forms/d/e/1FAIpQLSdF1b96CxqZu12G4D1aChGwG43LFlLomk076LdGrCIw3ocEhw/viewform",
    resumeLocal: "assets/Md_Towfiq_Resume.pdf",
    resumeDrive: "https://drive.google.com/file/d/182UH0FMJXy2sH1TUrVok7wzHjUKHDChs/view",
    portrait: "assets/images/towfiq-portrait.jpg",
    mascot: "assets/images/avatar-mascot.png",
    languages: ["English", "Bengali", "Hindi", "Arabic"],
    typingLines: [
      'arcpy.env.workspace = "Earth"',
      'print("Hello, Spatial World!")',
      'ee.Initialize(project="md-towfiq")',
      'pulsegis.health_check("Enterprise_11.5")',
      'docker compose up arcgis-enterprise'
    ],
    bio: "Geospatial Engineer with 3+ years of experience building enterprise-scale Esri ArcGIS Enterprise ecosystems at Esri India and currently at Cognizant. A 2x National Mapathon Champion (IIT Bombay) and Microsoft Azure & Google Gemini certified engineer passionate about Cloud GIS, GeoAI, Python automation, and spatial storytelling.",
    passions: [
      "Cloud Enterprise GIS",
      "GeoAI & Remote Sensing",
      "DevOps GIS",
      "Cartography"
    ],
    metrics: [
      { value: "3+ Yrs", label: "Enterprise GIS & Cloud", detail: "Cognizant · Esri India" },
      { value: "2x Nat'l", label: "Mapathon Champion", detail: "IIT Bombay FOSSEE '23 & '24" },
      { value: "91%", label: "SAR Flood ML Accuracy", detail: "Sentinel-1 · Google Earth Engine" },
      { value: "30–40%", label: "Infra Cost Reduced", detail: "ELK Stack · GeoPortal · DSC" }
    ]
  },

  techStack: [
    {
      name: "ArcGIS Enterprise",
      sub: "Portal · Server · HA",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#e0f2fe"/><circle cx="24" cy="24" r="14" stroke="#0284c7" stroke-width="2.6"/><ellipse cx="24" cy="24" rx="6.5" ry="14" stroke="#0284c7" stroke-width="2.2"/><path d="M10.5 24h27M13 17h22M13 31h22" stroke="#0284c7" stroke-width="2"/><circle cx="33" cy="14" r="4" fill="#10b981" stroke="#fff" stroke-width="1.5"/></svg>`
    },
    {
      name: "ArcGIS Pro / ArcPy",
      sub: "Spatial Analysis · Scripting",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#dbeafe"/><polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="#0284c7" fill-opacity="0.16" stroke="#0369a1" stroke-width="2.5"/><path d="M24 14l9 5.5v11L24 36l-9-5.5v-11L24 14z" stroke="#0284c7" stroke-width="2"/><circle cx="24" cy="24" r="3.5" fill="#0369a1"/></svg>`
    },
    {
      name: "Python",
      sub: "Automation · GeoAI · APIs",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#eff6ff"/><path d="M23.8 11c-5.2 0-4.9 2.3-4.9 2.3v2.4h5v.8h-7c-2.6 0-4.9 1.6-5.6 4.6-.8 3.4-.8 5.5 0 9 .6 2.7 2.2 4.6 4.8 4.6h3.1v-4.2c0-3 2.5-5.6 5.6-5.6h5.5c2.5 0 4.5-2.1 4.5-4.6v-4.7c0-2.5-2.1-4.6-4.5-4.6h-6.5zm-2.5 2.7a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z" fill="#3776ab"/><path d="M24.2 37c5.2 0 4.9-2.3 4.9-2.3v-2.4h-5v-.8h7c2.6 0 4.9-1.6 5.6-4.6.8-3.4.8-5.5 0-9-.6-2.7-2.2-4.6-4.8-4.6h-3.1v4.2c0 3-2.5 5.6-5.6 5.6h-5.5c-2.5 0-4.5 2.1-4.5 4.6v4.7c0 2.5 2.1 4.6 4.5 4.6h6.5zm2.5-2.7a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z" fill="#f59e0b"/></svg>`
    },
    {
      name: "PostgreSQL / PostGIS",
      sub: "Spatial DB · ArcGIS Data Store",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#e0e7ff"/><ellipse cx="24" cy="15" rx="11" ry="4.5" fill="#336791" fill-opacity="0.22" stroke="#336791" stroke-width="2.4"/><path d="M13 15v18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V15" stroke="#336791" stroke-width="2.4"/><path d="M13 24c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" stroke="#336791" stroke-width="2"/></svg>`
    },
    {
      name: "QGIS",
      sub: "Open-Source GIS · Cartography",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#ecfccb"/><circle cx="23" cy="23" r="11" stroke="#589632" stroke-width="4.2"/><path d="M26 26l11 11" stroke="#84cc16" stroke-width="4.5" stroke-linecap="round"/><path d="M24 24l10 10" stroke="#4d7c0f" stroke-width="2.5" stroke-linecap="round"/></svg>`
    },
    {
      name: "Google Earth Engine",
      sub: "SAR · NDVI · Cloud RS",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#d1fae5"/><circle cx="24" cy="24" r="12" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="2.5"/><path d="M14 21c4-2 8-1 10 2s6 4 10 1M15 29c4-1 7 1 11 0s6-2 8-1" stroke="#047857" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="24" r="16" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 4"/></svg>`
    },
    {
      name: "Microsoft Azure",
      sub: "AZ-900 Certified Cloud",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#e0f2fe"/><path d="M21 12L11 35h7.5l6.5-15.5L21 12z" fill="#0284c7"/><path d="M22.5 13l5.5 14.5-9.5 7.5H37L27 13h-4.5z" fill="#0078d4"/></svg>`
    },
    {
      name: "AWS Fundamentals",
      sub: "EC2 · S3 · Cloud GIS",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#fef3c7"/><path d="M16 26c-3 0-5-2-5-4.7 0-2.4 1.8-4.4 4.1-4.6C16.2 13.4 19.3 11 23 11c4.4 0 8 3.3 8.4 7.5 2.6.4 4.6 2.5 4.6 5.1 0 2.9-2.4 5.2-5.3 5.2H16v-2.8z" fill="#1e293b" fill-opacity="0.12" stroke="#1e293b" stroke-width="2.2"/><path d="M14 33c6 4 14 4 20 0" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><path d="M31 31.5l3.5 1-1.5 3.5" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      name: "Docker & Linux",
      sub: "Containerized GIS · Ubuntu",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#e0f2fe"/><rect x="14" y="19" width="5" height="5" rx="1" fill="#0284c7"/><rect x="20" y="19" width="5" height="5" rx="1" fill="#0284c7"/><rect x="26" y="19" width="5" height="5" rx="1" fill="#0284c7"/><rect x="20" y="13" width="5" height="5" rx="1" fill="#0ea5e9"/><path d="M10 26h26c1.5 0 3-1 3.5-2.5 1.5.5 2.5 1.5 2 3.2-.8 2.8-3 4.8-6.5 6.3-3.5 1.4-8.5 2-13.5 1.2-6-.9-10.5-3.8-11.5-8.2z" fill="#0284c7"/></svg>`
    },
    {
      name: "PowerShell DSC / Bash",
      sub: "IaC · Enterprise Automation",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#dbeafe"/><rect x="9" y="12" width="30" height="24" rx="5" fill="#1e3a8a"/><path d="M16 19l6 5-6 5" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M25 29h7" stroke="#00e5a0" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },
    {
      name: "ELK Stack & Monitor",
      sub: "Elasticsearch · Kibana · ArcGIS Monitor",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#ccfbf1"/><rect x="11" y="26" width="6" height="11" rx="2" fill="#0d9488"/><rect x="21" y="18" width="6" height="19" rx="2" fill="#0ea5e9"/><rect x="31" y="11" width="6" height="26" rx="2" fill="#f59e0b"/><path d="M12 19l9-5 12-4" stroke="#0f766e" stroke-width="2" stroke-dasharray="3 2"/></svg>`
    },
    {
      name: "ArcGIS Online & Dashboards",
      sub: "Web GIS · StoryMaps · GeoPortal",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#ede9fe"/><rect x="10" y="11" width="13" height="12" rx="3" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="2"/><rect x="26" y="11" width="12" height="18" rx="3" fill="#0ea5e9" fill-opacity="0.25" stroke="#0284c7" stroke-width="2"/><rect x="10" y="26" width="13" height="11" rx="3" fill="#10b981" fill-opacity="0.25" stroke="#059669" stroke-width="2"/><rect x="26" y="32" width="12" height="5" rx="2" fill="#7c3aed"/></svg>`
    },
    {
      name: "GeoAI & Gemini AI",
      sub: "ML · MCDA · Gemini Certified",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#ecfdf5"/><path d="M24 9c1.5 8 7 13.5 15 15-8 1.5-13.5 7-15 15-1.5-8-7-13.5-15-15 8-1.5 13.5-7 15-15z" fill="url(#g)" stroke="#059669" stroke-width="2"/><defs><linearGradient id="g" x1="9" y1="9" x2="39" y2="39"><stop stop-color="#10b981"/><stop offset="1" stop-color="#0284c7"/></linearGradient></defs></svg>`
    },
    {
      name: "ENVI-met & Remote Sensing",
      sub: "3D Urban Micro-Climate · SAR",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#ffedd5"/><path d="M12 32l12 6 12-6V20l-12-6-12 6v12z" fill="#fb923c" fill-opacity="0.25" stroke="#ea580c" stroke-width="2.2"/><path d="M12 20l12 6 12-6M24 26v12" stroke="#ea580c" stroke-width="2.2"/><circle cx="34" cy="13" r="4" fill="#f59e0b"/></svg>`
    },
    {
      name: "Git & GitHub Actions",
      sub: "CI/CD · Open Source · REST APIs",
      svg: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#fee2e2"/><circle cx="17" cy="15" r="3.5" stroke="#dc2626" stroke-width="2.4"/><circle cx="17" cy="33" r="3.5" stroke="#dc2626" stroke-width="2.4"/><circle cx="32" cy="24" r="3.5" stroke="#dc2626" stroke-width="2.4"/><path d="M17 18.5v11M20.5 16.5c6 0 11.5 2 11.5 4" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/></svg>`
    }
  ],

  journey: [
    {
      id: "cognizant",
      type: "experience",
      categoryLabel: "Career · Enterprise GIS",
      badge: "Current Role",
      period: "Aug 2026 – Present",
      title: "Associate – GeoSolution Projects",
      org: "Cognizant",
      shortCity: "Kolkata",
      location: "Kolkata, India",
      lat: 22.5726,
      lon: 88.3639,
      image: "assets/images/journey-kolkata-geo.jpg",
      photoCaption: "Kolkata Salt Lake Sector V · Enterprise GeoSolutions",
      camera: { zoom: 9.6, pitch: 58, bearing: -24 },
      highlights: [
        "Delivering and supporting enterprise geospatial workflows, spatial data processing pipelines, and GIS solution implementations.",
        "Troubleshooting complex enterprise GIS environments and driving cloud-ready spatial architectures."
      ],
      tags: ["ArcGIS Enterprise", "GeoSolutions", "Spatial Data", "Cloud GIS"]
    },
    {
      id: "esri-senior",
      type: "experience",
      categoryLabel: "Career · Leadership",
      badge: "Promoted",
      period: "Apr 2026 – Jul 2026",
      title: "Managed Services Senior Engineer",
      org: "Esri India",
      shortCity: "Noida NCR",
      location: "Noida / Delhi NCR, India",
      lat: 28.5355,
      lon: 77.3910,
      image: "assets/images/cover-enterprise-cloud.jpg",
      photoCaption: "Esri India · High-Availability Cloud Enterprise GIS",
      camera: { zoom: 9.8, pitch: 60, bearing: 26 },
      highlights: [
        "Promoted to Senior Engineer for exceptional technical delivery and enterprise GIS leadership.",
        "Led ArcGIS Enterprise administration, multi-version migrations, HA upgrades, security hardening, and Tier-3 customer support."
      ],
      tags: ["ArcGIS Enterprise 11.x", "HA Architecture", "Migrations", "Leadership"]
    },
    {
      id: "esri-engineer",
      type: "experience",
      categoryLabel: "Career · Managed Services",
      badge: "ESRI Recognition Award",
      period: "Dec 2023 – Apr 2026",
      title: "Managed Services Engineer",
      org: "Esri India",
      shortCity: "Delhi NCR",
      location: "Noida / Delhi NCR, India",
      lat: 28.6139,
      lon: 77.2090,
      image: "assets/images/cover-pulsegis.jpg",
      photoCaption: "Enterprise GIS Automation · DSC, ArcPy & ELK Stack",
      camera: { zoom: 9.2, pitch: 56, bearing: -16 },
      highlights: [
        "Delivered single-machine, multi-machine, and High-Availability ArcGIS Enterprise deployments across Windows & Linux.",
        "Automated GIS infrastructure & operational workflows via PowerShell DSC, Python, and ArcPy — cutting manual effort by 25%.",
        "Integrated open-source ELK Stack & GeoPortal alongside PostgreSQL & ArcGIS Data Store, reducing project costs by 30–40%."
      ],
      tags: ["PowerShell DSC", "ArcPy", "ELK Stack", "PostgreSQL", "Linux"]
    },
    {
      id: "iit-bombay",
      type: "research",
      categoryLabel: "Research · GeoAI & SAR",
      badge: "2x Mapathon Champion",
      period: "Sep 2023 – Feb 2024",
      title: "Project Research Fellowship",
      org: "IIT Bombay FOSSEE",
      shortCity: "Mumbai",
      location: "Mumbai, India",
      lat: 19.1334,
      lon: 72.9133,
      image: "assets/images/cover-sar-flood.jpg",
      photoCaption: "Sentinel-1 SAR Post-Flood ML Classification · 91% Accuracy",
      camera: { zoom: 9.4, pitch: 58, bearing: 32 },
      highlights: [
        "Classified post-flood Sentinel-1 SAR imagery in Google Earth Engine using Machine Learning, achieving 91% flood classification accuracy.",
        "Crowned National Champion (2024) and Winner (2023) at the IIT Bombay FOSSEE National Geospatial Mapathon Challenge."
      ],
      tags: ["Sentinel-1 SAR", "Google Earth Engine", "Machine Learning", "FOSSEE"]
    },
    {
      id: "tech-mahindra",
      type: "research",
      categoryLabel: "Research · 3D Micro-Climate",
      badge: "Saudi NEOM Project",
      period: "Jan 2023 – Jun 2023",
      title: "Project Research Analyst",
      org: "Tech Mahindra",
      shortCity: "Saudi NEOM",
      location: "NEOM, Saudi Arabia (Remote Research)",
      lat: 28.0000,
      lon: 35.0000,
      image: "assets/images/cover-neom-thermal.jpg",
      photoCaption: "Saudi NEOM · ENVI-met 3D Urban Thermal Modeling",
      camera: { zoom: 7.4, pitch: 60, bearing: -28 },
      highlights: [
        "Executed 3D micro-urban thermal comfort modeling for the futuristic Saudi NEOM development using ENVI-met.",
        "Proposed green building & urban canopy strategies demonstrating 3–5°C localized thermal reduction."
      ],
      tags: ["ENVI-met", "3D Urban Modeling", "Thermal Comfort", "NEOM"]
    },
    {
      id: "iit-kgp",
      type: "research",
      categoryLabel: "Research · Remote Sensing",
      badge: "Remote Sensing",
      period: "Apr 2023 – May 2023",
      title: "Project Research Associate",
      org: "IIT Kharagpur",
      shortCity: "Kharagpur",
      location: "Kharagpur, India",
      lat: 22.3149,
      lon: 87.3105,
      image: "assets/images/journey-iitkgp-ndvi.jpg",
      photoCaption: "Multi-Temporal NDVI & EVI Forest Canopy Phenology",
      camera: { zoom: 9.3, pitch: 56, bearing: 18 },
      highlights: [
        "Analyzed multi-temporal forest phenology via NDVI & EVI spectral time-series in Google Earth Engine.",
        "Modeled vegetation-climate correlations across regional soil moisture and rainfall datasets."
      ],
      tags: ["NDVI / EVI", "Forest Phenology", "Google Earth Engine", "Climate"]
    },
    {
      id: "sig-msc",
      type: "education",
      categoryLabel: "Education · Postgraduate",
      badge: "3rd Rank · 9.0 Sem IV",
      period: "2022 – 2024",
      title: "M.Sc. in Geoinformatics",
      org: "Symbiosis Institute of Geoinformatics (SIG)",
      shortCity: "Pune",
      location: "Pune, Maharashtra, India",
      lat: 18.5314,
      lon: 73.8446,
      image: "assets/images/cover-sikkim-seismic.jpg",
      photoCaption: "SIG Pune · M.Sc. Geoinformatics & Sikkim GeoAI Research",
      camera: { zoom: 9.5, pitch: 58, bearing: -22 },
      highlights: [
        "Graduated 3rd position in cohort — CGPA: 8.63 (Sem I/II), 8.46 (Sem III), 9.0 (Sem IV).",
        "Specialized in enterprise GIS, remote sensing, spatial databases, GeoAI modeling, and Sikkim seismic vulnerability research."
      ],
      tags: ["Geoinformatics", "Spatial Databases", "GeoAI", "Remote Sensing"]
    },
    {
      id: "aliah-bsc",
      type: "education",
      categoryLabel: "Education · Undergraduate",
      badge: "Class Representative",
      period: "2019 – 2022",
      title: "B.Sc. in Geography (Honours)",
      org: "Aliah University",
      shortCity: "Kolkata East",
      location: "Kolkata, India",
      lat: 22.5892,
      lon: 88.4810,
      image: "assets/images/journey-aliah-carto.jpg",
      photoCaption: "Lower Bengal Delta · Cartography & Spatial Fieldwork",
      camera: { zoom: 9.7, pitch: 55, bearing: 22 },
      highlights: [
        "Built deep academic foundations in physical geography, human geography, spatial analysis, and cartographic storytelling.",
        "Elected Class Representative leading academic initiatives and geospatial fieldwork collaborations."
      ],
      tags: ["Geography Hons.", "Cartography", "Spatial Analysis"]
    },
    {
      id: "kv-berhampore",
      type: "education",
      categoryLabel: "Education · Foundation",
      badge: "1st Position · 91.2%",
      period: "2019",
      title: "Higher Secondary (CBSE Class XII)",
      org: "Kendriya Vidyalaya Berhampore",
      shortCity: "Berhampore",
      location: "Berhampore, West Bengal, India",
      lat: 24.1047,
      lon: 88.2512,
      image: "assets/images/journey-berhampore-map.jpg",
      photoCaption: "Bhagirathi River Basin · Berhampore, West Bengal",
      camera: { zoom: 9.6, pitch: 56, bearing: -14 },
      highlights: [
        "Secured 1st Position overall with 91.2% in CBSE Higher Secondary examinations.",
        "Served as House Leader fostering leadership, teamwork, and academic excellence."
      ],
      tags: ["CBSE", "1st Rank", "House Leader"]
    }
  ],

  /* My Works — Single, non-redundant home for all Engineering & Research Projects + Reports */
  projects: [
    {
      id: "pulsegis",
      title: "PulseGIS",
      subtitle: "ArcGIS Enterprise Remote Health Telemetry",
      category: "devops",
      status: "Open Source",
      statusTone: "emerald",
      image: "assets/images/cover-pulsegis.jpg",
      shortDesc: "Lightweight Python payload-driven health monitoring tool for ArcGIS Enterprise using REST Web APIs — enabling remote, machine-independent Enterprise validation.",
      fullDesc: "PulseGIS reimagines ArcGIS Enterprise health validation by eliminating heavy host-agent dependencies. Built purely in Python around lightweight REST API payloads, it probes Portal, ArcGIS Server, and Data Store endpoints remotely to validate operational health, token availability, and service uptime at enterprise scale.",
      impact: "Agentless, scalable remote Enterprise GIS health validation via REST APIs.",
      tech: ["Python", "ArcGIS REST API", "JSON", "Health Telemetry", "Automation"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Md-Towfiq/PulseGIS", primary: true }
      ]
    },
    {
      id: "geodispatch",
      title: "GeoDispatch (geojobs-MD)",
      subtitle: "Live Enterprise GIS & MENA Job Intelligence Portal",
      category: "devops",
      status: "Live",
      statusTone: "amber",
      image: "assets/images/cover-geodispatch.jpg",
      shortDesc: "Auto-refreshed live Esri ArcGIS Enterprise, Middle East & Remote Geospatial Job Blog powered by PowerShell scrapers and daily GitHub Actions pipelines.",
      fullDesc: "A hybrid local Windows utility and live GitHub Pages geospatial job blog aggregating Esri Careers, Earth Observation Greenhouse boards (Planet, BlackSky, Capella), MENA GIS roles (UAE, NEOM, Qatar), and remote geospatial opportunities. Runs zero-Node using PowerShell + GitHub Actions daily cron automation.",
      impact: "Automated daily 06:00 UTC aggregation across 15+ live GIS & EO job sources.",
      tech: ["PowerShell", "GitHub Actions", "HTML5/JS", "REST Feeds", "GitHub Pages"],
      links: [
        { label: "Open Live Site ↗", url: "https://md-towfiq.github.io/geojobs-MD/", primary: true },
        { label: "GitHub Repo", url: "https://github.com/Md-Towfiq/geojobs-MD", primary: false }
      ]
    },
    {
      id: "arcgis-dsc",
      title: "ArcGIS Enterprise 11.5 DSC & Docker Automation",
      subtitle: "Zero-Touch Enterprise & Linux Container Deployments",
      category: "enterprise",
      status: "Enterprise",
      statusTone: "azure",
      image: "assets/images/cover-enterprise-cloud.jpg",
      shortDesc: "Automated single, multi-machine & HA ArcGIS Enterprise deployments with PowerShell DSC, Linux Docker Notebook Server, and automated WebGISDr backups.",
      fullDesc: "Engineered repeatable Infrastructure-as-Code templates using PowerShell DSC and Python/ArcPy to provision ArcGIS Enterprise 11.3–11.5 environments across Windows and Linux Docker hosts—integrating ArcGIS Notebook Server and automated WebGISDr / PostgreSQL Cron & Task Scheduler backups.",
      impact: "100% deployment success rate, 40% faster setup, and 25% manual effort saved.",
      tech: ["ArcGIS Enterprise 11.5", "PowerShell DSC", "Docker", "Linux", "WebGISDr", "ArcPy"],
      links: [
        { label: "Six-Month Industry Report PDF", url: "https://drive.google.com/file/d/1269k8o_-qbnpMq_r-1f607M__D0Dovxz/view", primary: true }
      ]
    },
    {
      id: "elk-monitoring",
      title: "GIS Observability Platform (ELK + GeoPortal)",
      subtitle: "Enterprise Log Collection & Operational Analytics",
      category: "enterprise",
      status: "Completed",
      statusTone: "emerald",
      image: "assets/images/cover-elk-monitor.svg",
      shortDesc: "End-to-end ArcGIS Server & Portal log ingestion, indexing, and operational dashboards built with Python, Elasticsearch, Kibana & open-source GeoPortal.",
      fullDesc: "Designed a cost-effective enterprise GIS monitoring stack combining custom Python REST log collectors with Elasticsearch and Kibana dashboards plus open-source GeoPortal cataloging. Replaced expensive proprietary monitoring overhead while giving admins instant visibility into service bottlenecks and uptime.",
      impact: "30–40% project cost reduction with real-time ArcGIS Server/Portal log analytics.",
      tech: ["Elasticsearch", "Kibana", "Python", "ArcGIS Server", "GeoPortal", "PostgreSQL"],
      links: [
        { label: "Resume Overview PDF", url: "assets/Md_Towfiq_Resume.pdf", primary: true }
      ]
    },
    {
      id: "sar-flood",
      title: "Sentinel-1 SAR Post-Flood Classification",
      subtitle: "IIT Bombay FOSSEE Research Fellowship",
      category: "geoai",
      status: "91% Accuracy",
      statusTone: "emerald",
      image: "assets/images/cover-sar-flood.jpg",
      shortDesc: "All-weather post-flood inundation mapping from Sentinel-1 Synthetic Aperture Radar (SAR) imagery using Machine Learning on Google Earth Engine.",
      fullDesc: "Developed during the IIT Bombay FOSSEE Project Research Fellowship. Leveraged cloud-penetrating Sentinel-1 SAR backscatter time-series in Google Earth Engine paired with supervised ML classifiers to delineate flood-affected zones accurately during peak monsoon cloud cover.",
      impact: "91% classification accuracy enabling rapid post-disaster response mapping.",
      tech: ["Google Earth Engine", "Sentinel-1 SAR", "Machine Learning", "QGIS", "Remote Sensing"],
      links: [
        { label: "Read FOSSEE Stage 02 PDF ↗", url: "https://drive.google.com/file/d/1xgM7PtLbtZjOqiR4h-90O0x8E4ihrA0E/view", primary: true }
      ]
    },
    {
      id: "neom-thermal",
      title: "Saudi NEOM 3D Urban Micro-Climate Modeling",
      subtitle: "Tech Mahindra Research Simulation",
      category: "geoai",
      status: "3–5°C Cooling",
      statusTone: "amber",
      image: "assets/images/cover-neom-thermal.jpg",
      shortDesc: "High-resolution 3D urban thermal-comfort simulation for the Saudi NEOM project using ENVI-met, proposing green architectural cooling strategies.",
      fullDesc: "Built 3D micro-scale urban climate scenarios in ENVI-met to evaluate radiant heat, wind corridors, and pedestrian thermal comfort in arid urban environments for the Saudi NEOM initiative. Modeled vegetation canopies and high-albedo building envelopes to mitigate urban heat island intensity.",
      impact: "Proposed sustainable green-design interventions achieving 3–5°C localized cooling.",
      tech: ["ENVI-met", "3D Urban GIS", "Micro-Climate", "Spatial Simulation", "Sustainability"],
      links: [
        { label: "Read Tech Mahindra Report PDF ↗", url: "https://drive.google.com/file/d/10GN3TeEszNgx-XfISZh-7WAO3_NQfxhU/view", primary: true }
      ]
    },
    {
      id: "aliah-geo-project",
      title: "Geography Honours Field & Spatial Analysis",
      subtitle: "Aliah University Undergraduate Research",
      category: "geoai",
      status: "Academic",
      statusTone: "azure",
      image: "assets/images/cover-sikkim-seismic.jpg",
      shortDesc: "Field-surveyed geographic analysis and thematic cartographic synthesis completed for B.Sc. Geography (Honours) at Aliah University.",
      fullDesc: "Combined primary geographic field observations with thematic GIS mapping and spatial analysis methods to evaluate regional physical and socio-economic patterns.",
      impact: "Completed Honours thesis and field spatial synthesis at Aliah University.",
      tech: ["Field Survey", "Cartography", "QGIS", "Spatial Analysis"],
      links: [
        { label: "Read Project Report PDF ↗", url: "https://drive.google.com/file/d/1503rVPEXD4OfD-XF2FXXAKLa8dEZ0c75/view", primary: true }
      ]
    }
  ],

  certifications: [
    {
      id: "az900",
      category: "cloud",
      badge: "Cloud",
      badgeColor: "azure",
      type: "Microsoft Certification",
      title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      icon: "cloud",
      summary: "Verified foundational mastery of Microsoft Azure cloud architecture, compute, networking, identity security, governance, and cloud cost management for Enterprise GIS workloads.",
      skills: ["Azure Cloud", "Cloud Security", "IaaS / PaaS", "Governance"],
      url: "https://drive.google.com/file/d/1S9dm97duXmo1JbkB3zhom-RJOEqoM0aA/view"
    },
    {
      id: "fossee-champ",
      category: "awards",
      badge: "National Champion",
      badgeColor: "amber",
      type: "National Award (2023 & 2024)",
      title: "2x National Champion — IIT Bombay FOSSEE Mapathon",
      issuer: "IIT Bombay · FOSSEE GIS",
      icon: "trophy",
      summary: "Recognized twice at the national level — Champion (2024) and Winner (2023) — for high-impact open-source GIS problem-solving, spatial modeling, and thematic cartography.",
      skills: ["QGIS", "Open-Source GIS", "Spatial Analysis", "Thematic Mapping"],
      url: "https://drive.google.com/file/d/1Wsg-zd8NsOFbH-rVwHBeC1lMieQgWG-w/view"
    },
    {
      id: "esri-award",
      category: "awards",
      badge: "Excellence",
      badgeColor: "emerald",
      type: "Enterprise Recognition",
      title: "ESRI Recognition Award",
      issuer: "Esri India",
      icon: "star",
      summary: "Honored by Esri India for outstanding technical performance in Managed Services, zero-downtime ArcGIS Enterprise deployments, PowerShell DSC automation, and customer excellence.",
      skills: ["ArcGIS Enterprise", "Managed Services", "Automation", "Delivery"],
      url: "assets/Md_Towfiq_Resume.pdf"
    },
    {
      id: "gemini-cert",
      category: "cloud",
      badge: "Gen AI",
      badgeColor: "emerald",
      type: "AI Certification",
      title: "Google Gemini Certified",
      issuer: "Google",
      icon: "spark",
      summary: "Certified in leveraging Google Gemini generative AI models for geospatial automation, intelligent spatial workflows, rapid code synthesis, and analytical insight generation.",
      skills: ["Google Gemini", "GeoAI", "Prompt Engineering", "AI Workflows"],
      url: "https://sites.google.com/view/md-towfiq/about-me"
    },
    {
      id: "isro-python",
      category: "geospatial",
      badge: "Remote Sensing",
      badgeColor: "emerald",
      type: "National Technical Training",
      title: "Geoprocessing Using Python",
      issuer: "IIRS – ISRO (Indian Space Research Organisation)",
      icon: "code",
      summary: "Completed intensive spatial programming certification from the Indian Institute of Remote Sensing (ISRO), covering raster/vector automation, spatial scripting, and EO data processing.",
      skills: ["Python GIS", "Geoprocessing", "Satellite Imagery", "ISRO IIRS"],
      url: "https://drive.google.com/file/d/13jXwMePGOtVEln8k80L9dY2NyP15OoOl/view"
    },
    {
      id: "esri-carto",
      category: "geospatial",
      badge: "Cartography",
      badgeColor: "azure",
      type: "MOOC Certificate",
      title: "Cartography.",
      issuer: "Esri",
      icon: "map",
      summary: "Mastered modern cartographic design principles, projection craft, visual hierarchy, color theory, 3D elevation styling, and map storytelling inside ArcGIS Pro.",
      skills: ["Cartography", "ArcGIS Pro", "Map Design", "Symbology"],
      url: "https://drive.google.com/file/d/13R-8uddSaux4rP3adIWySXMXLICVub98/view"
    },
    {
      id: "aws-cloud",
      category: "cloud",
      badge: "Cloud",
      badgeColor: "amber",
      type: "Cloud Practitioner",
      title: "AWS Cloud Practitioner & Fundamentals",
      issuer: "AWS / Udemy",
      icon: "cloud",
      summary: "Hands-on cloud infrastructure certification covering AWS EC2, S3 spatial object storage, IAM security, VPC networking, and cloud deployment architectures for GIS platforms.",
      skills: ["AWS EC2 & S3", "Cloud Architecture", "IAM", "Networking"],
      url: "https://drive.google.com/file/d/1cLRqUJo2PBlLlBXx5MR9viGINCWQGaan/view"
    },
    {
      id: "uoft-python",
      category: "geospatial",
      badge: "Python",
      badgeColor: "azure",
      type: "Coursera Verified Certificate",
      title: "Learn to Program: The Fundamentals",
      issuer: "University of Toronto · Coursera",
      icon: "code",
      summary: "Verified computer science foundation in Python programming structures, algorithmic problem solving, modular scripting, and data manipulation.",
      skills: ["Python", "Algorithms", "Data Structures", "Scripting"],
      url: "https://drive.google.com/file/d/13m7TeYSx2cc_KDUnJBZ2IGM87BwwCU2k/view"
    },
    {
      id: "yie-cert",
      category: "awards",
      badge: "Experience",
      badgeColor: "azure",
      type: "Experience Credential",
      title: "Youth & Industry Experience Credential (YIE)",
      issuer: "Industry Experience Program",
      icon: "award",
      summary: "Recognized for applied industry geospatial work, technical documentation, and real-world project collaboration.",
      skills: ["Field & Industry GIS", "Collaboration", "Technical Reporting"],
      url: "https://drive.google.com/file/d/14Z_wjhgsV9tPACToFRhPRF1tgP1FfQN4/view"
    }
  ],

  /* Publications — Strictly academic peer-reviewed work (no redundant project PDFs!) */
  publications: [
    {
      title: "Identification of Earthquake Potential Zone for Reducing Vulnerability in Sikkim (Eastern Himalaya) Using Machine Learning and Geospatial Techniques",
      venue: "Taylor & Francis — Geospatial AI for Disaster Risk Assessment and Resilience",
      type: "Book Chapter",
      status: "Publishing Soon",
      region: "Sikkim, Eastern Himalaya (27.53° N, 88.51° E)",
      image: "assets/images/cover-sikkim-seismic.jpg",
      abstract: "Combines Multi-Criteria Decision Analysis (MCDA), machine learning classifiers, and multi-source geospatial variables (tectonic fault density, slope, elevation DEM, geomorphology, drainage, and seismic catalog records) to delineate high-precision earthquake potential zones across the seismically active Sikkim Eastern Himalaya — equipping planners with actionable disaster-risk reduction intelligence.",
      pipeline: ["DEM & Fault Tectonics", "Spatial Feature Engineering", "MCDA + ML Classification", "Vulnerability Zonation Map"],
      bibtex: `@incollection{towfiq2026sikkim,\n  title={Identification of Earthquake Potential Zone for Reducing Vulnerability in Sikkim (Eastern Himalaya) Using Machine Learning and Geospatial Techniques},\n  author={Towfiq, Md},\n  booktitle={Geospatial AI for Disaster Risk Assessment and Resilience},\n  publisher={Taylor \\& Francis},\n  year={2026}\n}`,
      links: [
        { label: "View Research Draft PDF ↗", url: "https://drive.google.com/file/d/1z5OHotXgWXNTZOBpSfjfM_H85t273kzN/view" },
        { label: "Spatial Modeling Report ↗", url: "https://drive.google.com/file/d/1QGkVwH2--6pvVh71tzh9DWlQ6hXv0NU1/view" }
      ]
    }
  ],

  /* GeoPassion — Strictly creative cartography & StoryMaps (no redundant items from My Works!) */
  geopassion: [
    {
      title: "Axis of the Sacred: The Enigma of Mount Kailash",
      tag: "ArcGIS StoryMap",
      coords: "31.0675° N, 81.3119° E · Elev. 6,638m",
      desc: "An immersive ArcGIS StoryMap unraveling the symmetrical pyramid topography, continental watershed divide, and sacred geography surrounding Mount Kailash and Lake Mansarovar.",
      image: "assets/images/cover-kailash-topo.jpg",
      cta: "Explore StoryMap ↗",
      url: "https://storymaps.arcgis.com/stories/b17f019cd80e4ed5aed0552e0811b811"
    },
    {
      title: "The Forgotten Land of India & Economic Importance of the Himalayas",
      tag: "Cartographic Essay",
      coords: "Himalayan Arc · South Asia",
      desc: "Cartographic storytelling and socio-economic spatial study examining overlooked landscapes, ecological corridors, and economic lifelines across the Indian Himalayas.",
      image: "assets/images/cover-sikkim-seismic.jpg",
      cta: "Read Himalayas Study PDF ↗",
      url: "https://drive.google.com/file/d/1Gu8iRZLi8lG8e5HNkQtoOMiKtmuSYSo5/view"
    }
  ]
};
