export const CATEGORIES = ['Technical', 'Workshop', 'Cultural', 'Seminar'];

export const INITIAL_EVENTS = [
  {
    id: 'evt-101',
    title: 'RVU HackSprint 2026: Full-Stack Web Challenge',
    category: 'Technical',
    date: '2026-12-12',
    time: '09:30 AM',
    venue: 'SoCSE Innovation Lab 302',
    organizer: 'ByteCode Developer Club',
    totalSeats: 120,
    seatsLeft: 28,
    featured: true,
    description:
      'A 12-hour collegiate product sprint where student teams architect, prototype, and pitch responsive full-stack web solutions for campus sustainability.'
  },
  {
    id: 'evt-102',
    title: 'Modern React & UI Systems Hands-On Studio',
    category: 'Workshop',
    date: '2026-12-15',
    time: '02:00 PM',
    venue: 'Seminar Hall B, Academic Block 2',
    organizer: 'ACM Student Chapter',
    totalSeats: 60,
    seatsLeft: 14,
    featured: false,
    description:
      'Practical workshop covering component composition, custom React hooks, state persistence patterns, and accessible Bootstrap 5 design systems.'
  },
  {
    id: 'evt-103',
    title: 'Kalakshetra Acoustic & Indie Night',
    category: 'Cultural',
    date: '2026-12-18',
    time: '05:30 PM',
    venue: 'Open Air Amphitheatre',
    organizer: 'Swara Music & Arts Society',
    totalSeats: 250,
    seatsLeft: 64,
    featured: false,
    description:
      'An evening showcase of student acoustic bands, classical fusion ensembles, and spoken-word performances under the campus amphitheatre lights.'
  },
  {
    id: 'evt-104',
    title: 'Distributed Cloud & Edge AI Research Colloquium',
    category: 'Seminar',
    date: '2026-12-21',
    time: '11:00 AM',
    venue: 'Main Auditorium, RV University',
    organizer: 'Department of Computer Science & Engineering',
    totalSeats: 180,
    seatsLeft: 52,
    featured: false,
    description:
      'Keynote symposium featuring faculty researchers and industry architects discussing low-latency inference, WebAssembly runtimes, and scalable cloud systems.'
  },
  {
    id: 'evt-105',
    title: 'Open-Source Git & Linux Kernel Boot Camp',
    category: 'Workshop',
    date: '2026-12-23',
    time: '10:30 AM',
    venue: 'Systems Computing Lab 104',
    organizer: 'FOSS & Linux User Group',
    totalSeats: 75,
    seatsLeft: 19,
    featured: false,
    description:
      'Learn clean branching workflows, pull request reviews, shell automation, and making your first upstream open-source contribution.'
  },
  {
    id: 'evt-106',
    title: 'Design Thinking & Product Architecture Summit',
    category: 'Seminar',
    date: '2026-12-27',
    time: '03:00 PM',
    venue: 'Design & Media Atrium',
    organizer: 'UX & Product Guild',
    totalSeats: 100,
    seatsLeft: 35,
    featured: false,
    description:
      'Interactive panel dissecting human-centered interface engineering, usability heuristics, and cross-functional engineering workflows.'
  }
];

export const CLUBS_DATA = [
  {
    id: 'club-1',
    name: 'ByteCode Developer Club',
    domain: 'Technical',
    advisor: 'Dr. Raghu R',
    lead: 'Shubang Srivatsa',
    room: 'Lab 302, SoCSE Block',
    members: 145,
    tagline: 'Building production web apps, developer tooling, and campus hackathons.'
  },
  {
    id: 'club-2',
    name: 'ACM Student Chapter',
    domain: 'Technical',
    advisor: 'Prof. Ananya Kulkarni',
    lead: 'Namya Tiwari',
    room: 'Seminar Hall B',
    members: 190,
    tagline: 'Advancing computing research, algorithmic problem solving, and technical workshops.'
  },
  {
    id: 'club-3',
    name: 'Swara Music & Arts Society',
    domain: 'Cultural',
    advisor: 'Prof. Meera Nair',
    lead: 'Aryan Tambole',
    room: 'Cultural Studio 12',
    members: 112,
    tagline: 'Curating live acoustic nights, theatre productions, and annual cultural fests.'
  },
  {
    id: 'club-4',
    name: 'FOSS & Linux User Group',
    domain: 'Workshop',
    advisor: 'Prof. Karthik Hegde',
    lead: 'Aarush Gupta',
    room: 'Systems Lab 104',
    members: 98,
    tagline: 'Championing open-source software, Linux administration, and collaborative coding.'
  }
];

export const VENUES_DATA = [
  {
    id: 'ven-1',
    name: 'Main Auditorium, RV University',
    block: 'Administrative & Central Block',
    capacity: 400,
    facilities: '4K Laser Projection, Line-Array Audio, Live Streaming Desk'
  },
  {
    id: 'ven-2',
    name: 'SoCSE Innovation Lab 302',
    block: 'School of CSE, 3rd Floor',
    capacity: 120,
    facilities: 'Dual-Monitor Workstations, High-Speed Wi-Fi 6, Modular Pods'
  },
  {
    id: 'ven-3',
    name: 'Seminar Hall B, Academic Block 2',
    block: 'Academic Block 2, 1st Floor',
    capacity: 150,
    facilities: 'Smart Interactive Podium, Acoustic Panelling, Recording Rig'
  },
  {
    id: 'ven-4',
    name: 'Open Air Amphitheatre',
    block: 'Central Campus Courtyard',
    capacity: 350,
    facilities: 'Outdoor Stage Lighting, Truss Rigging, Tiered Stone Seating'
  }
];
