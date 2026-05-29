import { Notice, Facility, GalleryItem, Testimonial } from './types';

export const NOTICES: Notice[] = [
  {
    id: 'notice-1',
    title: 'Admissions Open for Academic Year 2026-27',
    category: 'Admission',
    date: 'May 25, 2026',
    description: 'Registration forms are now available online and at the administrative block for classes Nursery to IX.',
    isImportant: true
  },
  {
    id: 'notice-2',
    title: 'Upcoming Parent-Teacher Meeting (PTM)',
    category: 'Academic',
    date: 'June 02, 2026',
    description: 'PTM for Grades I to X is scheduled to discuss Periodic Test-1 results. Academic reports will be shared.',
    isImportant: true
  },
  {
    id: 'notice-3',
    title: 'Annual Inter-House Sports Meet',
    category: 'Sports',
    date: 'June 15, 2026',
    description: 'Registrations are open for track and field events, basketball, cricket, and shuttle badminton.',
    isImportant: false
  },
  {
    id: 'notice-4',
    title: 'Bright Future Science & Innovation Fair',
    category: 'Event',
    date: 'June 28, 2026',
    description: 'Students are encouraged to submit working models and research posters. Cash awards for top entries.',
    isImportant: false
  },
  {
    id: 'notice-5',
    title: 'Summer Vacation & Advisory Notice',
    category: 'General',
    date: 'May 10, 2026',
    description: 'Holidays will commence on June 30. Directives for holiday homework and home study tracks have been uploaded.',
    isImportant: false
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'fac-1',
    title: 'Integrated Science Laboratories',
    description: 'State-of-the-art physics, chemistry, and biology labs stocked with professional apparatus to support experimental study.',
    iconName: 'Beaker',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fac-2',
    title: 'Knowledge & Digital Resource Library',
    description: 'Housing over 15,000 standard volumes, online research databases, quiet learning lounges, and collaborative reference stations.',
    iconName: 'Book',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fac-3',
    title: 'Sports Arena & Athletic Ground',
    description: 'Expansive football turf, a regulation basketball court, cricket practice nets, and dedicated pathways for track & field.',
    iconName: 'Trophy',
    image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fac-4',
    title: 'Advanced STEM & Coding Hub',
    description: 'Fitted with the latest computer systems, high-speed networks, and specialized labs focusing on algorithmic thinking & robotics.',
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fac-5',
    title: 'Creative Arts & Performing Studio',
    description: 'Spacious visual arts zones and professionally acoustic studios designed for choral rehearsals, classical dance, and instrumental training.',
    iconName: 'Palette',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fac-6',
    title: 'Fleet Navigation Transport',
    description: 'GPS-tracked modern school bus fleet with on-board speed limit controls and alert supervisors servicing routes across Hassan Nagar.',
    iconName: 'Bus',
    image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Active Learning Environments',
    category: 'Academics',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600',
    description: 'Students engaged in interactive group project work.'
  },
  {
    id: 'gal-2',
    title: 'Inter-School Sports Gala',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600',
    description: 'Relay squad securing the victory at regional tournament.'
  },
  {
    id: 'gal-3',
    title: 'Our Modern Digital Campus',
    category: 'Campus',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600',
    description: 'Bright Future School front facade and spacious entry grounds.'
  },
  {
    id: 'gal-4',
    title: 'STEM Lab Assembly Challenge',
    category: 'Academics',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=600',
    description: 'Designing electronic micro-circuits during secondary research module.'
  },
  {
    id: 'gal-5',
    title: 'Zonal Band Performance',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&q=80&w=600',
    description: 'School orchestra delivering their symphonic set piece.'
  },
  {
    id: 'gal-6',
    title: 'Annual Art & Sculpture Expo',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600',
    description: 'Showcasing canvas sketches and clay dynamics created by students.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Mrs. S. Parveen',
    role: 'Parent of Grade VIII Student',
    content: 'The balanced mix of rigorous scientific teaching and vibrant co-scholastic activities at Bright Future High School has truly fostered confidence in my daughter. Highly experienced staff and excellent infrastructure.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test-2',
    name: 'Dr. Ramesh Kumar',
    role: 'Parent of Grade IV & VII Students',
    content: 'Bright Future School represents education at its finest in Hassan Nagar. The values of self-discipline, curiosity, and civic empathy are visible in everything the kids practice. The campus is secure and incredibly supportive.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test-3',
    name: 'Zayn Siddiqui',
    role: 'Alumnus, Class of 2023',
    content: 'The project-based learning tracks and hands-on laboratory experiences at Bright Future provided me a solid launching pad. I am now pursuing my engineering degree effortlessly thanks to the core guidance here.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  }
];
