// Every fact the site shows lives here. Sources are named beside the figures.

export const profile = {
  name: "Muhammad Hafizh Fenaldi",
  shortName: "Hafizh Fenaldi",
  email: "mhafizfenaldhie2904@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhammad-hafizh-fenaldi/",
  github: "https://github.com/OoguroRYuya",
  location: "Bandung, Indonesia",
  cv: "/resume.pdf",
};

// Source: public/laporan-coworking.pdf, section 3 (config B).
export const aclConfig = [
  "access-list 110 deny ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255",
  "access-list 110 permit ip any any",
  "interface vlan 30",
  "ip access-group 110 in",
];

// Source: public/laporan-coworking.pdf, section 3 (config A).
export const natConfig = [
  "access-list 10 permit 192.168.0.0 0.0.255.255",
  "ip nat inside source list 10 interface GigabitEthernet0/0/0 overload",
  "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
];

// Source: public/laporan-coworking.pdf, section 4. All eight tests; `home` marks the short list.
export const aclTests = [
  { test: "Coworking VLAN to staff VLAN", result: "Blocked", key: true, home: true },
  { test: "Client to its gateway", result: "Reachable" },
  { test: "Wi-Fi client to internal server", result: "Reachable", home: true },
  { test: "Internal subnet to ISP through NAT", result: "Reachable", home: true },
  { test: "Lookup of coworking.local", result: "Resolved", home: true },
  { test: "Complex PDU stress test", result: "No drops" },
  { test: "Interface change sent to Syslog", result: "Logged", home: true },
  { test: "Server ports over telnet", result: "Open" },
];

// Source: hpc-dashboard, backend/montecarlo.py, run().
export const splitCode = [
  "half = total_samples // 2",
  "parts = [(config.COMPUTE_NODES[0], half, seed_base),",
  "         (config.COMPUTE_NODES[1], total_samples - half, seed_base + 1)]",
  "with ThreadPoolExecutor(max_workers=len(parts)) as pool:",
  "    futures = [pool.submit(_run_on_node, n, s, seed, timeout)",
  "               for n, s, seed in parts]",
];

// Source: NeuroAI, integration commit of 26 May 2026. It adds 14 routes; these are six of them.
export const neuroRoutes = [
  "POST /eeg/start",
  "POST /eeg/stop",
  "POST /eye-tracking/session/start",
  "POST /eye-tracking/session/stop",
  "POST /face/register",
  "POST /face/verify",
];

// Source: HPC dashboard job database, real mode, mean of 3 runs per cell.
export const speedup = [
  { samples: "10 million", one: "1.23 s", two: "0.77 s", speedup: "1.59×" },
  { samples: "50 million", one: "5.03 s", two: "2.88 s", speedup: "1.74×" },
  { samples: "200 million", one: "21.45 s", two: "11.66 s", speedup: "1.84×" },
];

// `tone` colours the result chip: ok = passed or blocked as planned, cool = a measured number.
export const caseStudies = [
  {
    slug: "coworking-network",
    label: "Network design",
    title: "Coworking space network",
    summary: "Members, guests and staff share one building, but not each other’s data.",
    stack: "VLANs, NAT, WPA2, Syslog",
    result: "Staff VLAN blocked",
    tone: "ok",
    image: {
      src: "/coworking-space.png",
      width: 1597,
      height: 672,
      alt: "Packet Tracer topology: ISP router, main router and core switch feeding staff, server, coworking and guest networks",
      caption: "Coworking topology, five VLANs",
    },
    facts: [["VLANs", "5"], ["Active users", "about 150"], ["Tests passed", "8 of 8"], ["Team", "3 people"]],
    note: "Simulated in Packet Tracer. It still has one ISP link and no full QoS; the report lists both as next steps.",
    context: "February to June 2026",
    links: [
      { label: "Read the report", href: "/laporan-coworking.pdf" },
      { label: "Download the .pkt file", href: "/coworking-space.pkt", download: true },
    ],
  },
  {
    slug: "ssh-brute-force",
    label: "Attack and defence",
    title: "SSH brute-force lab",
    summary: "I attacked a lab host, then made the network notice and shut the door.",
    stack: "Nmap, Hydra, Snort, Windows Firewall",
    result: "Port filtered",
    tone: "ok",
    facts: [["Scan", "Nmap"], ["Attack", "Hydra"], ["Detect", "Snort IDS"], ["Block", "Windows Firewall"]],
    note: "Run on an isolated lab network. The re-test ended in connection timeouts.",
    context: "December 2025",
    links: [],
  },
  {
    slug: "hpc-dashboard",
    label: "Parallel computing",
    title: "HPC cluster dashboard",
    summary: "A web panel that monitors a three-node Docker cluster and splits jobs across it.",
    stack: "Flask, Docker, SSH, SQLite, React",
    result: "1.84× faster",
    tone: "cool",
    image: {
      src: "/hpc-analysis.png",
      width: 2880,
      height: 1800,
      alt: "The dashboard’s analysis page, with a bar chart and table of speedup per sample count",
      caption: "Speedup page of the dashboard, 200 million samples",
    },
    facts: [["Cluster", "3 nodes"], ["Runs per cell", "3"], ["Team", "3 people"], ["My part", "Backend"]],
    note: "I wrote the Flask backend, the Docker and SSH integration, the job worker and the compute program. Both nodes share one physical host, so this is not a multi-host scaling claim.",
    context: "November 2026",
    links: [{ label: "See the code", href: "https://github.com/OoguroRYuya/hpc-dashboard" }],
  },
  {
    slug: "campus-network",
    label: "Network design",
    title: "Enterprise campus network",
    summary: "Admin, lecturers, labs and guests get separate access on one campus.",
    stack: "Cisco ASA, wireless controller, ACLs",
    result: "6 VLANs",
    tone: "cool",
    image: {
      src: "/institusi-pendidikan.png",
      width: 841,
      height: 716,
      alt: "Packet Tracer topology: router, ASA firewall and core switch feeding admin, lecturer, wireless, lab and server networks",
      caption: "Campus topology behind an ASA 5506-X",
    },
    facts: [["VLANs", "6"], ["Firewall", "ASA 5506-X"], ["Wireless", "Controller"], ["Servers", "DHCP, DNS, Syslog"]],
    note: "Access lists control what each department can reach. Simulated in Packet Tracer.",
    context: "February to June 2026",
    links: [{ label: "Download the .pkt file", href: "/institusi-pendidikan.pkt", download: true }],
  },
];

export const warnet = {
  title: "Warnet Medan Empire",
  desc: "Internet cafe network with OSPF, IPv6 and SSH limited to admin addresses. Team of three, 2025.",
  image: {
    src: "/medan-empire.png",
    width: 957,
    height: 652,
    alt: "Packet Tracer topology: a central router linking the regular, VIP, VVIP and server rooms",
    caption: "Internet cafe topology, four rooms",
  },
  links: [
    { label: "Read the report", href: "/laporan-warnet.pdf" },
    { label: "Download the .pkt file", href: "/medan-empire.pkt", download: true },
  ],
};

export const moreProjects = [
  {
    title: "NeuroAI",
    desc: "Web app that reads student focus from EEG, eye tracking and face checks. I connected the previous team's ML modules to it during my internship.",
    stack: "Next.js, FastAPI, Gemini",
    href: "https://github.com/neuroAIPIPP/NeuroAI",
  },
  {
    title: "LangkahLegal",
    desc: "Legal consultation platform. I worked on the backend: consultation flow, consultant dashboard and admin checks.",
    stack: "FastAPI, Supabase, React",
    href: "https://github.com/LangkahLegal/LangkahLegal",
  },
  {
    title: "WhatToDo",
    desc: "Offline-first to-do and notes app with PIN-locked, AES-256 encrypted notes. In development.",
    stack: "React Native, SQLite, Firebase",
    href: "https://github.com/OoguroRYuya/WhatToDo",
  },
  {
    title: "Infiltra-VR",
    desc: "VR game about soil water infiltration. I worked on inventory, game management and simulation scripts.",
    stack: "Unity, C#",
    href: "https://github.com/luthfiarsd/Infiltra-VR",
  },
  {
    title: "RasaNusantara",
    desc: "Search over traditional Indonesian dishes, backed by an RDF knowledge graph.",
    stack: "TypeScript, Python, SPARQL",
    href: "https://github.com/OoguroRYuya/RasaNusantara",
  },
  {
    title: "Cryptography coursework",
    desc: "Hill, Vigenère and ElGamal ciphers, plus steganography, written from scratch.",
    stack: "Python",
    href: "https://github.com/OoguroRYuya/230006-Kripto25",
  },
];

export const archive = [
  { title: "Datware Tunas", desc: "ETL pipeline and star-schema warehouse, Python", href: "https://github.com/OoguroRYuya/Datware_Tunas" },
  { title: "Weather Prediction", desc: "Forecast app on BMKG data, Streamlit", href: "https://github.com/Skywalks567/WeatherPrediction" },
  { title: "KaryaKita", desc: "Showcase site for local creators, JavaScript", href: "https://github.com/OoguroRYuya/Karya-Kita" },
  { title: "Ikeh Furniture", desc: "Furniture shop prototype, PHP", href: "https://github.com/OoguroRYuya/Kelompok-3-Ikeh-Furniture" },
  { title: "Color Picker", desc: "Desktop colour tool, Python", href: "https://github.com/OoguroRYuya/ColorPicker" },
];

export const experience = [
  {
    role: "Teaching Assistant, Cryptography",
    place: "Universitas Padjadjaran",
    dates: "Aug 2026 to present",
    desc: "I lead labs on classical ciphers, DES, AES, RSA and ECC, and grade student projects.",
  },
  {
    role: "Intern, Machine Learning Integration",
    place: "Center for Teaching and Learning Innovation (PIPP), Universitas Padjadjaran",
    dates: "Apr to Jun 2026",
    desc: "I integrated the previous team's machine learning modules (EEG, eye tracking, face verification) into NeuroAI, a web app that monitors student focus.",
    mark: "14 API routes",
  },
];

export const leadership = [
  {
    role: "Project Manager",
    place: "Putra Putri MIPA 2025",
    dates: "Aug to Nov 2025",
    desc: "Led the team through the faculty ambassador selection.",
    mark: "20+ people",
  },
  {
    role: "Chairman",
    place: "Paguyuban Putra Putri MIPA",
    dates: "Nov 2024 to Dec 2025",
    desc: "Ran the faculty ambassador organisation after placing in the 2024 selection.",
    mark: "2nd runner-up",
  },
  {
    role: "Organizational Development Staff",
    place: "Himatif FMIPA Unpad",
    dates: "2024 to 2025",
    desc: "Best staff of the bureau, term 1 of 2024.",
    mark: "Best staff",
  },
  {
    role: "Head of Catalisator Department",
    place: "Character Building Season",
    dates: "May to Oct 2024",
    desc: "Coordinated the publication and funding divisions for student orientation.",
  },
];

export const education = [
  {
    role: "Bachelor of Computer Science, Informatics",
    place: "Universitas Padjadjaran",
    dates: "2023 to 2027 (expected)",
    mark: "GPA 3.79 / 4.00",
  },
  {
    role: "Mathematics and Natural Sciences",
    place: "MAN Insan Cendekia Kota Batam",
    dates: "2020 to 2023",
    mark: "92.95 / 100",
  },
];

// Each row names the work that proves it. `kind` says what a reader can open there.
export const skills = [
  { skill: "VLANs, inter-VLAN routing, ACLs, NAT", proof: "Coworking space network", href: "/projects#coworking-network", kind: "Report" },
  { skill: "Cisco ASA, wireless controller, DHCP", proof: "Enterprise campus network", href: "/projects#campus-network", kind: "Simulation" },
  { skill: "OSPF, IPv6", proof: "Warnet Medan Empire", href: "/projects#more-work", kind: "Report" },
  { skill: "Nmap, Hydra, Snort, firewall rules", proof: "SSH brute-force lab", href: "/projects#ssh-brute-force", kind: "Lab" },
  { skill: "Classical ciphers, ElGamal, steganography", proof: "Cryptography coursework", href: "https://github.com/OoguroRYuya/230006-Kripto25", kind: "Code" },
  { skill: "Python, Flask, SQLite, Docker, Linux", proof: "HPC cluster dashboard", href: "/projects#hpc-dashboard", kind: "Code" },
  { skill: "FastAPI, Supabase", proof: "LangkahLegal", href: "https://github.com/LangkahLegal/LangkahLegal", kind: "Code" },
  { skill: "React Native, TypeScript, Firebase", proof: "WhatToDo", href: "https://github.com/OoguroRYuya/WhatToDo", kind: "Code" },
  { skill: "Unity, C#", proof: "Infiltra-VR", href: "https://github.com/luthfiarsd/Infiltra-VR", kind: "Code" },
];

export const otherSkills = "GNS3, Wireshark, Node.js, Next.js, React, Tailwind CSS, PostgreSQL, MySQL, Git, Figma";

export const languages = "Indonesian (native), English (Universitas Padjadjaran English Language Test: 573, December 2026)";

export const certificates = [
  { title: "CCNA: Enterprise Networking, Security, and Automation", issuer: "Cisco Networking Academy", date: "Jul 2026", href: "/certificates/ccna-enterprise-networking-security-automation.pdf" },
  { title: "CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco Networking Academy", date: "Jun 2026", href: "/certificates/ccna-switching-routing-wireless-essentials.pdf" },
  { title: "Build REST APIs with FastAPI", issuer: "LinkedIn Learning", date: "Jun 2026", href: "/certificates/build-rest-apis-with-fastapi.pdf" },
  { title: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", date: "May 2026", href: "/certificates/ccna-introduction-to-networks.pdf" },
  { title: "Networking Basics", issuer: "Cisco Networking Academy", date: "Jan 2026", href: "/certificates/networking-basics.pdf" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Dec 2025", href: "/certificates/introduction-to-cybersecurity.pdf" },
  { title: "Samsung Innovation Campus, stage 3", issuer: "Samsung and Hacktiv8", date: "Apr 2025", href: "/certificates/samsung-innovation-campus-stage3.pdf" },
  { title: "Samsung Innovation Campus, stage 2", issuer: "Samsung and Hacktiv8", date: "Mar 2025", href: "/certificates/samsung-innovation-campus-stage2.pdf" },
  { title: "Samsung Innovation Campus, stage 1", issuer: "Samsung and Hacktiv8", date: "Jan 2025", href: "/certificates/samsung-innovation-campus-stage1.pdf" },
];
