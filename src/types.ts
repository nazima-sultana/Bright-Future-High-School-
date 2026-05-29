export interface Notice {
  id: string;
  title: string;
  category: 'Academic' | 'Admission' | 'Sports' | 'Event' | 'General';
  date: string;
  description: string;
  isImportant?: boolean;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string; // to map to lucide icons
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Academics' | 'Sports' | 'Events';
  image: string;
  description: string;
}

export interface InquiryFormState {
  fullName: string;
  parentName: string;
  email: string;
  phone: string;
  gradeOfInterest: string;
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. Parent, Student, Alumnus
  content: string;
  avatar: string;
}
