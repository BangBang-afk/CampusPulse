export const CATEGORIES = ['Technical', 'Workshop', 'Cultural', 'Seminar'];

/** Domains a student club can belong to (used by the club directory filter). */
export const CLUB_DOMAINS = ['All', 'Technical', 'Workshop', 'Cultural', 'Seminar'];

/**
 * Seed catalogue. Seat counts are chosen so the hero dashboard reads:
 * 12 events, 7 guilds, 203 open seats.
 */
export const INITIAL_EVENTS = [
  {
    id: 'evt-106',
    title: 'HackHorizon 2026: Distributed Systems & AI Sprint',
    category: 'Technical',
    date: '2026-12-05',
    time: '09:00 AM',
    venue: 'Turing Innovation Auditorium',
    organizer: 'ACM Computing Club',
    totalSeats: 120,
    seatsLeft: 34,
    featured: true,
    description:
      'A 24-hour collegiate engineering marathon challenging student squads to build resilient edge-AI and distributed cloud applications with faculty and alumni mentorship.'
  },
  {
    id: 'evt-102',
    title: 'Modern React Architecture & Container Workflows',
    category: 'Workshop',
    date: '2026-11-28',
    time: '02:00 PM',
    venue: 'Innovation Studio',
    organizer: 'IEEE Student Branch',
    totalSeats: 60,
    seatsLeft: 12,
    featured: false,
    description:
      'Intensive studio session covering component composition, custom hooks, multi-stage Docker builds, and zero-downtime deployment pipelines for student projects.'
  },
  {
    id: 'evt-103',
    title: 'Nocturne & Folk: Autumn Inter-Collegiate Showcase',
    category: 'Cultural',
    date: '2026-12-12',
    time: '06:00 PM',
    venue: 'Open-Air Stone Amphitheatre',
    organizer: 'Aarohan Cultural Society',
    totalSeats: 280,
    seatsLeft: 88,
    featured: false,
    description:
      'An evening celebration of campus artistry featuring chamber fusion ensembles, contemporary street theatre, indie acoustic sets, and student printmaking displays.'
  },
  {
    id: 'evt-104',
    title: 'Post-Quantum Cryptography & Lattice Security',
    category: 'Seminar',
    date: '2026-11-25',
    time: '11:00 AM',
    venue: 'CSE Seminar Hall',
    organizer: 'Department of Computer Science',
    totalSeats: 150,
    seatsLeft: 9,
    featured: false,
    description:
      'Distinguished faculty colloquium examining NIST post-quantum standardization, lattice-based key exchange protocols, and cryptographic migration strategies.'
  },
  {
    id: 'evt-105',
    title: 'Zero-to-One Campus Venture Pitch & Demo Day',
    category: 'Seminar',
    date: '2026-12-09',
    time: '03:00 PM',
    venue: 'Main Auditorium',
    organizer: 'E-Cell Innovation Hub',
    totalSeats: 180,
    seatsLeft: 45,
    featured: false,
    description:
      'Student founders present validated prototypes to an incubator panel, followed by a demo gallery and structured feedback on go-to-market strategy.'
  },
  {
    id: 'evt-107',
    title: 'Embedded Systems & RTOS Firmware Lab',
    category: 'Workshop',
    date: '2026-12-19',
    time: '10:00 AM',
    venue: 'Innovation Studio',
    organizer: 'IEEE Student Branch',
    totalSeats: 80,
    seatsLeft: 15,
    featured: false,
    description:
      'Hands-on firmware lab covering interrupt-driven design, real-time scheduling, and sensor telemetry on ARM Cortex development boards.'
  },
  {
    id: 'evt-108',
    title: 'Autonomous Rover Navigation with ROS2',
    category: 'Workshop',
    date: '2027-01-08',
    time: '10:30 AM',
    venue: 'Turing Innovation Auditorium',
    organizer: 'Cygnus Robotics Guild',
    totalSeats: 90,
    seatsLeft: 38,
    featured: true,
    description:
      'Build a working navigation stack: ROS2 nodes, sensor fusion, SLAM mapping, and path planning on the guild rover platforms.'
  },
  {
    id: 'evt-109',
    title: 'Competitive Programming Sprint: DP & Graphs',
    category: 'Technical',
    date: '2027-01-09',
    time: '04:00 PM',
    venue: 'CSE Seminar Hall',
    organizer: 'ACM Computing Club',
    totalSeats: 70,
    seatsLeft: 24,
    featured: false,
    description:
      'A timed contest across dynamic programming, graph traversal, and greedy strategies with editorial walkthroughs from senior finalists.'
  },
  {
    id: 'evt-110',
    title: 'Invicta 2027: Opening Gala Concert',
    category: 'Cultural',
    date: '2027-01-14',
    time: '06:30 PM',
    venue: 'Main Auditorium',
    organizer: 'Aarohan Cultural Society',
    totalSeats: 400,
    seatsLeft: 126,
    featured: false,
    description:
      'The flagship opening night of Invicta 2027 with classical dance ensembles, the campus choir, and a guest percussion showcase.'
  },
  {
    id: 'evt-111',
    title: 'Cyber Security Capture The Flag: Beginner Track',
    category: 'Technical',
    date: '2027-01-17',
    time: '09:00 AM',
    venue: 'Innovation Studio',
    organizer: 'Cygnus Robotics Guild',
    totalSeats: 80,
    seatsLeft: 31,
    featured: false,
    description:
      'An entry-level CTF covering web exploitation, cryptography, and forensics, with a guided walkthrough for first-time participants.'
  },
  {
    id: 'evt-112',
    title: 'Founder Fireside: Scaling Student Ventures',
    category: 'Seminar',
    date: '2027-01-20',
    time: '02:30 PM',
    venue: 'CSE Seminar Hall',
    organizer: 'E-Cell Innovation Hub',
    totalSeats: 120,
    seatsLeft: 52,
    featured: false,
    description:
      'Alumni founders discuss early customer discovery, hiring the first team, and the transition from campus project to funded company.'
  },
  {
    id: 'evt-113',
    title: 'UI/UX Design Sprint: Prototyping Studio',
    category: 'Workshop',
    date: '2027-01-22',
    time: '11:00 AM',
    venue: 'Open-Air Stone Amphitheatre',
    organizer: 'Aarohan Cultural Society',
    totalSeats: 60,
    seatsLeft: 0,
    featured: false,
    description:
      'A rapid design sprint from user interviews to clickable prototype, with critique rounds on hierarchy, contrast, and accessibility.'
  }
];

export const CLUBS_DATA = [
  {
    id: 'club-1',
    name: 'ACM Computing Club',
    domain: 'Technical',
    advisor: 'Dr. Raghu R',
    lead: 'Shubang Srivatsa',
    room: 'CSE Seminar Hall',
    members: 185,
    tagline:
      'Fostering algorithmic problem solving, open-source systems engineering, peer code reviews, and flagship collegiate hackathons.'
  },
  {
    id: 'club-2',
    name: 'IEEE Student Branch',
    domain: 'Workshop',
    advisor: 'Prof. Ananya Kulkarni',
    lead: 'Namya Tiwari',
    room: 'Innovation Studio',
    members: 210,
    tagline:
      'Bridging theory and hardware-software practice through cloud-native labs, embedded robotics workshops, and technical paper colloquia.'
  },
  {
    id: 'club-3',
    name: 'Aarohan Cultural Society',
    domain: 'Cultural',
    advisor: 'Prof. Meera Nair',
    lead: 'Aryan Tambole',
    room: 'Open-Air Stone Amphitheatre',
    members: 260,
    tagline:
      'The student collective for chamber acoustic ensembles, contemporary theatre productions, printmaking exhibitions, and seasonal festivals.'
  },
  {
    id: 'club-4',
    name: 'E-Cell Innovation Hub',
    domain: 'Seminar',
    advisor: 'Prof. Karthik Hegde',
    lead: 'Aarush Gupta',
    room: 'Main Auditorium',
    members: 145,
    tagline:
      'Supporting student builders through venture clinics, product design critiques, alumni founder fireside talks, and campus seed demo days.'
  },
  {
    id: 'club-5',
    name: 'Cygnus Robotics Guild',
    domain: 'Technical',
    advisor: 'Prof. Divya Menon',
    lead: 'Rohit Kamath',
    room: 'Innovation Studio',
    members: 132,
    tagline:
      'Designing autonomous rovers, drone systems, and embedded control experiments for national robotics competitions.'
  },
  {
    id: 'club-6',
    name: 'Quantum Research Forum',
    domain: 'Seminar',
    advisor: 'Prof. Sanjana Rao',
    lead: 'Ishita Menon',
    room: 'CSE Seminar Hall',
    members: 96,
    tagline:
      'Weekly reading circles on cryptography, quantum information, and distributed systems research paper dissection.'
  },
  {
    id: 'club-7',
    name: 'Debate & Literary Society',
    domain: 'Cultural',
    advisor: 'Prof. Vivek Anand',
    lead: 'Aditya Nair',
    room: 'Main Auditorium',
    members: 118,
    tagline:
      'Hosting inter-department parliamentary debates, public speaking labs, and the annual campus literary festival.'
  }
];

export const VENUES_DATA = [
  {
    id: 'ven-1',
    name: 'Main Auditorium',
    block: 'Central Academic Block, Ground Floor',
    capacity: 500,
    facilities: 'Keynotes, Venture Pitch Days & Plenary Assemblies'
  },
  {
    id: 'ven-2',
    name: 'CSE Seminar Hall',
    block: 'School of Computer Science, Level 2',
    capacity: 160,
    facilities: 'Research Colloquia, Faculty Talks & Paper Defenses'
  },
  {
    id: 'ven-3',
    name: 'Innovation Studio',
    block: 'Engineering Block C, West Wing',
    capacity: 80,
    facilities: 'Hands-On Workshops, Robotics Labs & Coding Sprints'
  },
  {
    id: 'ven-4',
    name: 'Open-Air Stone Amphitheatre',
    block: 'South Quad Courtyard',
    capacity: 350,
    facilities: 'Cultural Showcases, Acoustic Nights & Theatre'
  },
  {
    id: 'ven-5',
    name: 'Turing Innovation Auditorium',
    block: 'School of Computer Science, Level 3',
    capacity: 220,
    facilities: 'Hackathons, Demo Days & Industry Keynotes'
  }
];

/** Campus-wide announcements surfaced in the notification tray. */
export const ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    tone: 'warning',
    tag: 'Registration',
    title: 'HackHorizon squad registration closes this Friday',
    body: 'Teams of up to four must lock their roster before 11:59 PM. Walk-in entries will not be accepted.',
    date: '2026-12-01',
    pinned: true
  },
  {
    id: 'ann-2',
    tone: 'info',
    tag: 'Venue',
    title: 'Innovation Studio shifts to Level 3 from Monday',
    body: 'Renovation work in Engineering Block C moves all scheduled lab sessions to the Turing Innovation Auditorium.',
    date: '2026-11-30'
  },
  {
    id: 'ann-3',
    tone: 'success',
    tag: 'Passes',
    title: 'Digital passes now sync across browsers',
    body: 'Your booked passes and followed guilds persist locally, so refreshing or reopening the portal keeps your seat.',
    date: '2026-11-28'
  },
  {
    id: 'ann-4',
    tone: 'info',
    tag: 'Cultural',
    title: 'Nocturne & Folk auditions open for solo sets',
    body: 'Aarohan Cultural Society invites two-minute acoustic auditions at the amphitheatre green room on December 3.',
    date: '2026-11-26'
  }
];

/** Team credits shown on the About page and footer. */
export const TEAM = [
  { name: 'Shubang Srivatsa', srn: 'RVUN26CSE152', role: 'Portal engineering & data model' },
  { name: 'Namya Tiwari', srn: 'RVUN26CSE164', role: 'Component system & accessibility' },
  { name: 'Aryan Tambole', srn: 'RVUN26CSE120', role: 'Catalogue copy & cultural programming' },
  { name: 'Aarush Gupta', srn: 'RVUN26CSE166', role: 'Club directory & event validation' }
];

export const COURSE_INFO = {
  code: 'CS1309',
  title: 'Web Technology',
  term: 'B.Tech I Semester, 2026–27',
  school: 'School of Computer Science and Engineering',
  university: 'RV University, Bengaluru',
  guide: 'Dr. Raghu R'
};
