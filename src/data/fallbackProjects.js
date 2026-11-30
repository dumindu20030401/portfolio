// Genuine portfolio work: status and scope notes distinguish implementation from design.
// Replace empty demoUrl / githubUrl fields with your real links when available.
// Local fallback remains visible without MongoDB.
// Vite BASE_URL is "/" locally and "/portfolio/" on GitHub Pages
// when vite.config.js sets the correct base for the deployment.
const projectImage = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const fallbackProjects = [
  {
    "slug": "campusstay-platform",
    "number": "01",
    "title": "CampusStay — Hostel & Boarding Platform",
    "description": "An academic platform for managing student accommodation and related services. The project includes documented workflows for hostel discovery, booking requests, property administration, maintenance, and meal subscriptions.",
    "stack": "PHP, MySQL, HTML, CSS, UML",
    "category": "Full Stack",
    "status": "Academic project · In progress",
    "highlights": [
      "Prepared requirements and role-based workflows for students, landlords, caretakers, meal hosts, and administrators.",
      "Designed UML activity diagrams and a database structure for listings, bookings, maintenance, and meal services.",
      "Started the PHP/MySQL application foundation using a local XAMPP-style development environment."
    ],
    "scopeNote": "Some features described here are designed requirements rather than completed application functionality.",
    "image": projectImage("projects/campusstay-platform.webp"),
    "imageAlt": "CampusStay student hostel booking dashboard concept with accommodation cards and map",
    "visual": "dashboard",
    "imageKind": "concept",
    "demoUrl": "",
    "githubUrl": "",
    "order": 1
  },
  {
    "slug": "network-traffic-triage",
    "number": "02",
    "title": "Network Traffic Triage Tool",
    "description": "A browser-based educational tool that analyzes exported Wireshark packet-list CSV files locally. It summarizes traffic patterns and explains why unusual activity may deserve closer investigation.",
    "stack": "HTML, CSS, JavaScript, Wireshark CSV",
    "category": "Web Apps",
    "status": "Educational project · Version 1",
    "highlights": [
      "Reads packet-list CSV files directly in the browser without uploading network data to a server.",
      "Summarizes common protocols and top talkers, with heuristics for ports, bursts, and other unusual patterns.",
      "Provides plain-English investigation suggestions and an exportable report for learning SOC-style triage."
    ],
    "scopeNote": "Anomalies are investigation leads, not automatic evidence of an attack or malware.",
    "image": projectImage("projects/network-traffic-triage.webp"),
    "imageAlt": "Network traffic triage dashboard concept with packet charts and investigation alerts",
    "visual": "dashboard",
    "imageKind": "concept",
    "demoUrl": "",
    "githubUrl": "",
    "order": 2
  },
  {
    "slug": "quorumseat",
    "number": "03",
    "title": "QuorumSeat — Distributed Reservation Platform",
    "description": "A distributed seat reservation platform for exploring replicated state, majority-based decisions, leader elections and system behavior under controlled faults.",
    "stack": "REST, Raft-style consensus, Lamport clocks, Replication",
    "category": "Distributed Systems",
    "status": "Academic distributed systems project",
    "highlights": [
      "Cluster command center for inspecting five independent replicas, observed leader, election term and commit index.",
      "24-seat reservation interface with majority-committed operations and a strong-read control.",
      "Fault laboratory for controlled node crashes, restarts, and timing or RPC fault experiments."
    ],
    "scopeNote": "Educational distributed systems prototype. The supplied screenshot shows the management connection is unreachable; successful reservations and fault recovery require running cluster services.",
    "image": projectImage("projects/quorumseat.png"),
    "imageAlt": "QuorumSeat command center showing cluster metrics, seat reservations and controlled fault laboratory",
    "visual": "dashboard",
    "imageKind": "screenshot",
    "demoUrl": "",
    "githubUrl": "",
    "order": 3
  },
  {
    "slug": "cybersentinel",
    "number": "04",
    "title": "CyberSentinel — Cybersecurity Threat Detection & Incident Response",
    "description": "A security operations dashboard for examining imported security telemetry, reviewing threat alerts, investigating incidents and summarizing network traffic.",
    "stack": "Security analytics, Network traffic, Batch analysis, Incident response",
    "category": "Cybersecurity",
    "status": "Security operations demonstration",
    "highlights": [
      "Security overview with traffic activity, threat severity, incident counts and security log summaries.",
      "Dedicated workspaces for alerts, incidents, network traffic, data ingestion and reports.",
      "Access control and audit trail views for security operations workflows."
    ],
    "scopeNote": "The screenshot uses synthetic demonstration data and batch analysis. Alerts are investigation leads, not confirmed attacks. Live monitoring and AI-model performance have not been verified.",
    "image": projectImage("projects/cybersentinel.png"),
    "imageAlt": "CyberSentinel security overview with synthetic traffic records, alert severity chart and incident metrics",
    "visual": "dashboard",
    "imageKind": "screenshot",
    "demoUrl": "",
    "githubUrl": "",
    "order": 4
  },
  {
    "slug": "trustcert",
    "number": "05",
    "title": "TrustCert — Digital Certificate Verification Platform",
    "description": "A digital credential management and verification platform designed to help institutions issue signed certificates and check credential authenticity and status.",
    "stack": "Ed25519, Digital signatures, Credential verification, Audit trails",
    "category": "Digital Credentials",
    "status": "Credential verification demonstration",
    "highlights": [
      "Institution dashboard displaying issued, valid and revoked credentials and verification checks.",
      "Certificate issuance, public verification, issuer identity, team management and audit activity interfaces.",
      "Ed25519 signature engine indicated by the application console, with credential status and verification outcome summaries."
    ],
    "scopeNote": "Demonstration workspace; sample credentials are not accredited qualifications. Cryptographic implementation and verification security have not been independently audited.",
    "image": projectImage("projects/trustcert.webp"),
    "imageAlt": "TrustCert institution console showing credential issuance and verification status",
    "visual": "dashboard",
    "imageKind": "screenshot",
    "demoUrl": "",
    "githubUrl": "",
    "order": 5
  }
];