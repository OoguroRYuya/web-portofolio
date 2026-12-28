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

// Source: public/laporan-coworking.pdf, sections 3 and 4.
export const aclConfig = [
  "access-list 110 deny ip 192.168.30.0 0.0.0.255 192.168.20.0 0.0.0.255",
  "access-list 110 permit ip any any",
  "interface vlan 30",
  "ip access-group 110 in",
];

export const aclTests = [
  { test: "Coworking VLAN to staff VLAN", result: "Blocked", blocked: true },
  { test: "Wi-Fi client to internal server", result: "Reachable" },
  { test: "Internal subnet to ISP through NAT", result: "Reachable" },
  { test: "Lookup of coworking.local", result: "Resolved" },
  { test: "Interface change sent to Syslog", result: "Logged" },
];

// Source: HPC dashboard job database, real mode, mean of 3 runs per cell.
export const speedup = [
  { samples: "10 million", one: "1.23 s", two: "0.77 s", speedup: "1.59×" },
  { samples: "50 million", one: "5.03 s", two: "2.88 s", speedup: "1.74×" },
  { samples: "200 million", one: "21.45 s", two: "11.66 s", speedup: "1.84×" },
];

export const caseStudies = [
  {
    slug: "coworking-network",
    title: "Coworking space network",
    summary: "A Packet Tracer design for a space with about 150 active users.",
    stack: "Five VLANs, NAT, WPA2, Syslog",
    result: "Access to staff blocked",
    image: {
      src: "/coworking-space.png",
      width: 1597,
      height: 672,
      alt: "Packet Tracer topology: ISP router, main router and core switch feeding staff, server, coworking and guest networks",
    },
    facts: [
      ["Problem", "Members, guests and staff share one building, but not each other’s data."],
      ["Built", "Inter-VLAN routing on a layer 3 core switch, an ACL between tenants, and central Syslog."],
      ["Result", "All eight tests passed in simulation, including the blocked path to staff."],
      ["Limits", "One ISP link and no full QoS yet. The report lists both as next steps."],
    ],
    context: "Team of three, February to June 2026",
    links: [
      { label: "Read the report", href: "/laporan-coworking.pdf" },
      { label: "Download the .pkt file", href: "/coworking-space.pkt", download: true },
    ],
  },
  {
    slug: "ssh-brute-force",
    title: "SSH brute-force lab",
    summary: "Attack and defence on an isolated lab network.",
    stack: "Nmap, Hydra, Snort, Windows Firewall",
    result: "Port filtered on re-test",
    steps: [
      ["Scan", "Nmap finds the open SSH service."],
      ["Attack", "Hydra runs a dictionary attack on the login."],
      ["Detect", "Snort matches the attack signature."],
      ["Block", "A script adds the firewall rule, and the re-test times out."],
    ],
    context: "December 2025",
    links: [],
  },
  {
    slug: "hpc-dashboard",
    title: "HPC cluster dashboard",
    summary: "A web panel that monitors a three-node Docker cluster and runs parallel jobs on it.",
    stack: "Flask, Docker, SSH, SQLite, React",
    result: "1.84× faster on two nodes",
    image: {
      src: "/hpc-analysis.png",
      width: 2880,
      height: 1800,
      alt: "The dashboard’s analysis page, with a bar chart and table of speedup per sample count",
    },
    facts: [
      ["Problem", "Checking three containers and their jobs took a separate terminal command each time."],
      ["My part", "The Flask backend, the Docker and SSH integration, the job worker and the compute program."],
      ["Result", "Two nodes finished 200 million samples in 11.66 s, against 21.45 s on one."],
      ["Limits", "Both nodes share one physical host, so this is not a multi-host scaling claim."],
    ],
    context: "Team of three, November 2026",
    links: [{ label: "See the code", href: "https://github.com/OoguroRYuya/hpc-dashboard" }],
  },
  {
    slug: "campus-network",
    title: "Enterprise campus network",
    summary: "A segmented campus design with a firewall at the edge.",
    stack: "Cisco ASA, wireless controller, DHCP, ACLs",
    result: "Six VLANs, one firewall",
    image: {
      src: "/institusi-pendidikan.png",
      width: 841,
      height: 716,
      alt: "Packet Tracer topology: router, ASA firewall and core switch feeding admin, lecturer, wireless, lab and server networks",
    },
    facts: [
      ["Problem", "Admin, lecturers, labs and guests need separate access on one campus."],
      ["Built", "Six VLANs behind an ASA 5506-X, with a wireless controller and DHCP, DNS and Syslog servers."],
      ["Result", "Access lists control what each department can reach, in simulation."],
    ],
    context: "February to June 2026",
    links: [{ label: "Download the .pkt file", href: "/institusi-pendidikan.pkt", download: true }],
  },
];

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
    title: "Warnet Medan Empire",
    desc: "Internet cafe network with OSPF, IPv6 and SSH limited to admin addresses.",
    stack: "Cisco Packet Tracer",
    href: "/laporan-warnet.pdf",
    extra: { label: ".pkt file", href: "/medan-empire.pkt" },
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
  },
];

export const leadership = [
  {
    role: "Project Manager",
    place: "Putra Putri MIPA 2025",
    dates: "Aug to Nov 2025",
    desc: "Led a team of more than 20 through the faculty ambassador selection.",
  },
  {
    role: "Chairman",
    place: "Paguyuban Putra Putri MIPA",
    dates: "Nov 2024 to Dec 2025",
    desc: "Ran the faculty ambassador organisation. 2nd runner-up in the 2024 selection.",
  },
  {
    role: "Organizational Development Staff",
    place: "Himatif FMIPA Unpad",
    dates: "2024 to 2025",
    desc: "Best staff of the bureau, term 1 of 2024.",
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
    desc: "GPA 3.79 of 4.00.",
  },
  {
    role: "Mathematics and Natural Sciences",
    place: "MAN Insan Cendekia Kota Batam",
    dates: "2020 to 2023",
    desc: "Final score 92.95 of 100.",
  },
];

export const skills = [
  ["Networking", "Cisco Packet Tracer, GNS3, VLANs, OSPF, NAT, ACLs, IPv6"],
  ["Security", "Nmap, Wireshark, Hydra, Snort, firewall rules, applied cryptography"],
  ["Backend", "Python, Flask, FastAPI, Node.js, PostgreSQL, MySQL, SQLite"],
  ["Frontend", "Next.js, React, React Native, TypeScript, Tailwind CSS"],
  ["Tools", "Docker, Linux, Git, Figma, Unity"],
  ["Languages", "Indonesian (native), English (Universitas Padjadjaran English Language Test: 573, December 2026)"],
];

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
