// Simulated data for CampusNexus Web Companion & Simulator

export interface Student {
  email: string;
  name: string;
  studentId: string;
  department: string;
  year: string;
  role: 'student';
}

export interface Staff {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  office: string;
  officeHours: string;
  role: 'staff';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: 'Urgent' | 'Normal';
  department: string;
  timestamp: string; // ISO String within 2 months span
  readBy: string[];
}

export interface TimetableCourse {
  courseCode: string;
  courseName: string;
  instructor: string;
  room: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  startTime: string;
  endTime: string;
  rotation: 'all' | 'odd' | 'even';
}

export interface CampusBuilding {
  id: string;
  name: string;
  type: 'Academic' | 'Administrative' | 'Library' | 'Dining' | 'Recreational';
  x: number; // Percent positioning for map layout
  y: number;
  description: string;
  offices: string[];
  facilities: string[];
}

// 1. DATASETS (10+ students, 15+ staff, 20+ announcements, 5 buildings, weekly timetable)
export const SEED_STUDENTS: Student[] = [
  { email: 'student1@campus.edu', name: 'Jane Doe', studentId: 'STU10823', department: 'Computer Science', year: 'Year 3', role: 'student' },
  { email: 'student2@campus.edu', name: 'Alex Patel', studentId: 'STU10425', department: 'Electrical Engineering', year: 'Year 2', role: 'student' },
  { email: 'student3@campus.edu', name: 'Michael Chang', studentId: 'STU10912', department: 'Business Management', year: 'Year 4', role: 'student' },
  { email: 'student4@campus.edu', name: 'Sophia Martinez', studentId: 'STU10382', department: 'Computer Science', year: 'Year 1', role: 'student' },
  { email: 'student5@campus.edu', name: 'William Fletcher', studentId: 'STU10542', department: 'Mechanical Engineering', year: 'Year 3', role: 'student' },
  { email: 'student6@campus.edu', name: 'Chloe Dubois', studentId: 'STU10219', department: 'Civil Engineering', year: 'Year 2', role: 'student' },
  { email: 'student7@campus.edu', name: 'Daniel Kim', studentId: 'STU10744', department: 'Business Management', year: 'Year 2', role: 'student' },
  { email: 'student8@campus.edu', name: 'Olivia Thorne', studentId: 'STU10433', department: 'Computer Science', year: 'Year 3', role: 'student' },
  { email: 'student9@campus.edu', name: 'James Morrison', studentId: 'STU10129', department: 'Electrical Engineering', year: 'Year 4', role: 'student' },
  { email: 'student10@campus.edu', name: 'Isabella Rossi', studentId: 'STU10801', department: 'Business Management', year: 'Year 1', role: 'student' },
];

export const SEED_STAFF: Staff[] = [
  { id: 'stf1', name: 'Dr. Sarah Jenkins', position: 'Professor & CS Dept Head', department: 'Computer Science', email: 's.jenkins@campus.edu', phone: '+1 (555) 0192', office: 'Block A, Room 101', officeHours: 'Mon/Wed 2 PM - 4 PM', role: 'staff' },
  { id: 'stf2', name: 'Prof. Alan Turing', position: 'Research Professor', department: 'Computer Science', email: 'turing@campus.edu', phone: '+1 (555) 0186', office: 'Block A, Room 302', officeHours: 'Tue/Thu 11 AM - 1 PM', role: 'staff' },
  { id: 'stf3', name: 'Clara Oswald', position: 'Academic Registrar Manager', department: 'Administrative', email: 'registrar@campus.edu', phone: '+1 (555) 0115', office: 'Adron Center, Room 15', officeHours: 'Mon-Fri 9 AM - 5 PM', role: 'staff' },
  { id: 'stf4', name: 'Dr. David Tennant', position: 'Physics Lecturer', department: 'Natural Sciences', email: 'd.tennant@campus.edu', phone: '+1 (555) 0142', office: 'Block C, Room 205', officeHours: 'Wednesday 10 AM - 12 PM', role: 'staff' },
  { id: 'stf5', name: 'Dean Grace Hopper', position: 'Dean of Engineering', department: 'Engineering', email: 'g.hopper@campus.edu', phone: '+1 (555) 0100', office: 'Block B, Room 400', officeHours: 'Thursday 3 PM - 5 PM', role: 'staff' },
  { id: 'stf6', name: 'Robert Oppenheimer', position: 'Senior Lab Coordinator', department: 'Physics & Engineering', email: 'oppenheimer@campus.edu', phone: '+1 (555) 0109', office: 'Block C, Room 12', officeHours: 'Mon/Thu 9 AM - 10 AM', role: 'staff' },
  { id: 'stf7', name: 'Ada Lovelace', position: 'Mathematics Instructor', department: 'Mathematics', email: 'lovelace@campus.edu', phone: '+1 (555) 0177', office: 'Block B, Room 211', officeHours: 'Friday 1 PM - 3 PM', role: 'staff' },
  { id: 'stf8', name: 'Marcus Aurelius', position: 'Student Wellness Director', department: 'Support', email: 'm.aurelius@campus.edu', phone: '+1 (555) 0133', office: 'Student Hub, Suite 305', officeHours: 'Daily 11 AM - 4 PM', role: 'staff' },
  { id: 'stf9', name: 'Richard Feynman', position: 'Quantum Physics Prof', department: 'Natural Sciences', email: 'feynman@campus.edu', phone: '+1 (555) 0155', office: 'Block C, Room 310', officeHours: 'Tue 2 PM - 5 PM', role: 'staff' },
  { id: 'stf10', name: 'Sherlock Holmes', position: 'Campus Security Chief', department: 'Support', email: 'security@campus.edu', phone: '+1 (555) 0911', office: 'Adron Entrance, Room 10', officeHours: '24/7 Security Hotline', role: 'staff' },
  { id: 'stf11', name: 'Linus Torvalds', position: 'Systems Architecture Lecturer', department: 'Computer Science', email: 'linus@campus.edu', phone: '+1 (555) 0212', office: 'Block A, Room 202', officeHours: 'Mon/Wed 10 AM - 11:30 AM', role: 'staff' },
  { id: 'stf12', name: 'Dr. Elizabeth Blackwell', position: 'Campus Lead Physician', department: 'Support', email: 'health.clinic@campus.edu', phone: '+1 (555) 0203', office: 'Sports Dome, Room 203', officeHours: 'Mon-Fri 8 AM - 4 PM', role: 'staff' },
  { id: 'stf13', name: 'Warren Buffett', position: 'Finance Professor', department: 'Business Management', email: 'buffett@campus.edu', phone: '+1 (555) 0255', office: 'Block B, Suite 105', officeHours: 'Friday 9 AM - 12 PM', role: 'staff' },
  { id: 'stf14', name: 'Katherine Johnson', position: 'Orbital Mathematics Professor', department: 'Mathematics', email: 'k.johnson@campus.edu', phone: '+1 (555) 0199', office: 'Block C, Room 405', officeHours: 'Wednesday 2 PM - 4 PM', role: 'staff' },
  { id: 'stf15', name: 'Marie Curie', position: 'Chemistry Lab Coordinator', department: 'Natural Sciences', email: 'curie@campus.edu', phone: '+1 (555) 0103', office: 'Block A, Room 309', officeHours: 'Thursday 10 AM - 1 PM', role: 'staff' },
];

export const SEED_ANNOUNCEMENTS: Announcement[] = [
  { id: 'ann1', title: '🚨 URGENT: Campus Network Outage Scheduled', content: 'The university central network core switches will undergo emergency security patch maintenance today from 11:00 PM to 2:00 AM. WiFi, Moodle system logs, and campus card payment terminals will be completely offline during this frame.', priority: 'Urgent', department: 'Administrative', timestamp: '2026-05-24T10:15:00Z', readBy: [] },
  { id: 'ann2', title: '💡 Faculty Research Symposium Submissions Open', content: 'Students are invited to submit abstracts for the Academic Research Symposium scheduled on June 15th. High honors or cash prizes are awarded to top Computer Science and Engineering projects. Submit on workspace portal.', priority: 'Normal', department: 'Computer Science', timestamp: '2026-05-23T09:00:00Z', readBy: [] },
  { id: 'ann3', title: '🎓 Graduation Cap and Gown Measurements', content: 'Final year graduating candidates must report to Centennial Library Floor 1 to finalize state sizing measurements for graduation gowns. Please bring academic photo ID.', priority: 'Normal', department: 'Administrative', timestamp: '2026-05-21T14:30:00Z', readBy: [] },
  { id: 'ann4', title: '🚨 URGENT: Block A Building Evacuation Practice', content: 'A mandatory fire drill and emergency building evacuation exercise will occur tomorrow morning at 10:15 AM. Please follow emergency warden signs immediately.', priority: 'Urgent', department: 'Support', timestamp: '2026-05-20T08:00:00Z', readBy: ['student1@campus.edu'] },
  { id: 'ann5', title: '🏀 Intramural Basketball Registrations Open', content: 'Sign up your engineering or business classes teams for the Summer Campus League at the Sports Dome. Matches are starting next Monday evening.', priority: 'Normal', department: 'Support', timestamp: '2026-05-18T13:00:00Z', readBy: [] },
  { id: 'ann6', title: '💻 Free GitHub Copilot Academic Keys Available', content: 'Dean of Engineering has secured educational enterprise coverage. Head to Block A lounge terminal to claim your structural academic copilot keys for 12 months.', priority: 'Normal', department: 'Computer Science', timestamp: '2026-05-16T10:00:00Z', readBy: [] },
  { id: 'ann7', title: '📚 Extended Finals Silent Study Hours at Centennial', content: 'Centennial Library is accommodating students preparations by keeping floors 1-3 open 24/7 for the rest of this month. Free tea and student desk chargers are provided.', priority: 'Normal', department: 'Library', timestamp: '2026-05-14T09:00:00Z', readBy: [] },
  { id: 'ann8', title: '🍔 Campus Food Court Holiday Timings', content: 'Vanderbilt student dining court will operate on half schedules during upcoming bank holidays. Detailed times: Buffet open 10am-4pm, Starbucks closed.', priority: 'Normal', department: 'Administrative', timestamp: '2026-05-12T07:30:00Z', readBy: [] },
  { id: 'ann9', title: '🚨 URGENT: Health Center Meningitis Vaccination Program', content: 'Healthcare services reports mandatory booster shots requirements for residential students. Free walk-in clinics are hosted in the Sports Dome Health Suite daily.', priority: 'Urgent', department: 'Support', timestamp: '2026-05-10T12:00:00Z', readBy: [] },
  { id: 'ann10', title: '💼 Career Placement Workshop: JP Morgan Placement', content: 'Join campus career cell in Dining Hub suite 201 for corporate finance role prep and resume reviews directly administered by recruit leads.', priority: 'Normal', department: 'Business Management', timestamp: '2026-05-08T15:00:00Z', readBy: [] },
  { id: 'ann11', title: '🤖 AI Research Hackathon Winner Declared!', content: 'Congratulations to Student Union CS Team "Nexcess" for winning the 1st prize in the GPT fine-tuning category for grading helper tools.', priority: 'Normal', department: 'Computer Science', timestamp: '2026-05-05T14:00:00Z', readBy: [] },
  { id: 'ann12', title: '🔧 Electrical Labs Scheduled Generator Swaps', content: 'Power grid operations will perform generator updates in Block B. Expect brief 10 second desktop power cuts on Floor 2 laboratories.', priority: 'Normal', department: 'Engineering', timestamp: '2026-05-02T11:00:00Z', readBy: [] },
  { id: 'ann13', title: '📌 Student Bus Route Updates (No. 40)', content: 'Due to roadworks on Lincoln Avenue, bus 40 will bypass the south gate and stop exclusively at campus admin gate until further updates.', priority: 'Normal', department: 'Support', timestamp: '2026-04-28T08:30:00Z', readBy: [] },
  { id: 'ann14', title: '💡 Startup Funding Grant Panel Open', content: 'Academic ventures cell invites student entrepreneur circles to pitch draft designs. Direct prototyping grants of up to $15K available.', priority: 'Normal', department: 'Business Management', timestamp: '2026-04-25T10:00:00Z', readBy: [] },
  { id: 'ann15', title: '🎟️ Alumni Networking Guest Cards Distribution', content: 'Graduates can pick up their entry tickets at the registrar desk for the formal cocktail networking event happening on Friday.', priority: 'Normal', department: 'Administrative', timestamp: '2026-04-20T16:00:00Z', readBy: [] },
  { id: 'ann16', title: '📚 New Academic Books Stocked in Science Wing', content: 'Over 200 new reference books for Robotics, VLSI Design, and Quantum Mechanics have been delivered to floor 3 of Centennial Library.', priority: 'Normal', department: 'Library', timestamp: '2026-04-15T09:00:00Z', readBy: [] },
  { id: 'ann17', title: '🏈 Varsity Rugby Finals Match vs City College', content: 'Cheer for Nexus Lions this Friday evening at Vanderbilt Stadium. Free supporter merchandise is distributed to first 100 students.', priority: 'Normal', department: 'Support', timestamp: '2026-04-10T12:00:00Z', readBy: [] },
  { id: 'ann18', title: '🎨 Campus Mural Decoration Student Volunteers', content: 'The arts committee is designing a canvas representation on the Sports Dome corridor wall. T-shirts and snacks provided to volunteers.', priority: 'Normal', department: 'Support', timestamp: '2026-04-05T14:30:00Z', readBy: [] },
  { id: 'ann19', title: '💡 Python for Data Science Seminar Hosted', content: 'CS department lab assistants lead hands-on pandas & sci-kit tutorials this Saturday at Block A. No prior coding skills are requested.', priority: 'Normal', department: 'Computer Science', timestamp: '2026-04-01T15:00:00Z', readBy: [] },
  { id: 'ann20', title: '🌱 Environmental Society Recycling Drive', content: 'Place your old desktop electronics, cords and phones at the green lockers situated in Vanderbilt Hall to support clean recycling metrics.', priority: 'Normal', department: 'Administrative', timestamp: '2026-03-27T09:00:00Z', readBy: [] },
];

export const CS_WEEKLY_TIMETABLE: TimetableCourse[] = [
  { courseCode: 'CS302', courseName: 'Advanced Operating Systems', instructor: 'Dr. Sarah Jenkins', room: 'Block A-204', day: 'Monday', startTime: '09:00', endTime: '11:00', rotation: 'all' },
  { courseCode: 'CS315', courseName: 'Computer Architecture Lab', instructor: 'Prof. Alan Turing', room: 'Block A-204', day: 'Monday', startTime: '13:00', endTime: '15:00', rotation: 'even' },
  { courseCode: 'ENG210', courseName: 'Signal Systems Engineering', instructor: 'Dean Grace Hopper', room: 'Block B-400', day: 'Tuesday', startTime: '10:00', endTime: '12:00', rotation: 'all' },
  { courseCode: 'MATH150', courseName: 'Discrete Mathematics Analytics', instructor: 'Ada Lovelace', room: 'Block B-211', day: 'Wednesday', startTime: '11:00', endTime: '13:00', rotation: 'all' },
  { courseCode: 'CS342', courseName: 'Database Management Systems', instructor: 'Linus Torvalds', room: 'Block A-202', day: 'Thursday', startTime: '08:30', endTime: '10:30', rotation: 'all' },
  { courseCode: 'PHYS204', courseName: 'Quantum Mechanics Lab', instructor: 'Richard Feynman', room: 'Block C-310', day: 'Thursday', startTime: '14:00', endTime: '16:00', rotation: 'odd' },
  { courseCode: 'BUS301', courseName: 'Entrepreneurial Ventures', instructor: 'Warren Buffett', room: 'Block B-Suite 105', day: 'Friday', startTime: '09:30', endTime: '11:30', rotation: 'all' },
  { courseCode: 'CS499', courseName: 'Final Capstone Project', instructor: 'Dr. Sarah Jenkins', room: 'Block A-101', day: 'Friday', startTime: '14:00', endTime: '16:00', rotation: 'all' },
];

export const ENG_WEEKLY_TIMETABLE: TimetableCourse[] = [
  { courseCode: 'ENG210', courseName: 'Signal Systems Engineering', instructor: 'Dean Grace Hopper', room: 'Block B-400', day: 'Monday', startTime: '10:00', endTime: '12:00', rotation: 'all' },
  { courseCode: 'ENG332', courseName: 'Robotics Assembly Coordination', instructor: 'Robert Oppenheimer', room: 'Block C-12', day: 'Tuesday', startTime: '09:00', endTime: '11:00', rotation: 'all' },
  { courseCode: 'PHYS204', courseName: 'Quantum Mechanics Lab', instructor: 'Richard Feynman', room: 'Block C-310', day: 'Wednesday', startTime: '14:00', endTime: '16:00', rotation: 'all' },
  { courseCode: 'MATH150', courseName: 'Discrete Mathematics Analytics', instructor: 'Ada Lovelace', room: 'Block B-211', day: 'Thursday', startTime: '11:00', endTime: '13:00', rotation: 'all' },
  { courseCode: 'ENG400', courseName: 'Thermodynamics & Turbine Design', instructor: 'Dean Grace Hopper', room: 'Block B-400', day: 'Friday', startTime: '08:00', endTime: '10:00', rotation: 'all' },
];

export const BUS_WEEKLY_TIMETABLE: TimetableCourse[] = [
  { courseCode: 'BUS301', courseName: 'Entrepreneurial Ventures', instructor: 'Warren Buffett', room: 'Block B-Suite 105', day: 'Monday', startTime: '09:30', endTime: '11:30', rotation: 'all' },
  { courseCode: 'MGT210', courseName: 'Organizational Leadership', instructor: 'Dean Grace Hopper', room: 'Block B-400', day: 'Tuesday', startTime: '14:00', endTime: '16:00', rotation: 'all' },
  { courseCode: 'BUS402', courseName: 'Micro-Economics & Derivatives', instructor: 'Warren Buffett', room: 'Block B-Suite 105', day: 'Wednesday', startTime: '10:00', endTime: '12:00', rotation: 'all' },
  { courseCode: 'MATH150', courseName: 'Discrete Mathematics Analytics', instructor: 'Ada Lovelace', room: 'Block B-211', day: 'Thursday', startTime: '11:00', endTime: '13:00', rotation: 'all' },
  { courseCode: 'MGT305', courseName: 'Corporate Audit Management', instructor: 'Clara Oswald', room: 'Adron Center-Room 15', day: 'Friday', startTime: '13:00', endTime: '15:00', rotation: 'all' },
];

export const CAMPUS_BUILDINGS: CampusBuilding[] = [
  {
    id: 'b1',
    name: 'Nexus Engineering Block (Block A)',
    type: 'Academic',
    x: 23,
    y: 28,
    description: 'Advanced facilities housing Computer Science labs, Artificial Intelligence servers clusters, and general Dean research halls.',
    offices: ['A-101: Head of Computer Science (Jenkins)', 'A-202: Systems Operations Office', 'A-302: Prof. Alan Turing Room'],
    facilities: ['Advanced GPU Computing Lab', 'Soft Robotics Terminal', 'CS Department Lecture Room', 'Vending Machines Block'],
  },
  {
    id: 'b2',
    name: 'Adron Administrative Center',
    type: 'Administrative',
    x: 75,
    y: 22,
    description: 'Gateway block for university management including financial support services, academic registrar, and wellness programs.',
    offices: ['Room 10: Security HQ (Holmes)', 'Room 12: Financial Aid Desk', 'Room 15: Registrar Hub (Oswald)'],
    facilities: ['Intercampus Telecom Terminal', 'Registry counters', 'Automated tuition service desk', '24/7 lobby'],
  },
  {
    id: 'b3',
    name: 'Centennial Library & Study Commons',
    type: 'Library',
    x: 28,
    y: 65,
    description: 'Vast six-tier research wing with over 50,000 physical volumes, interactive computer desks, study cabins and extended hours support.',
    offices: ['Floor 1: Academic Math Desk (Lovelace)', 'Floor 2: Help Center IT Support', 'Floor 4: Historical Archives'],
    facilities: ['Group discussion rooms (A to F)', 'Silent study floors (3 & 5)', 'Printing centers', 'Campus Coffee block Bar'],
  },
  {
    id: 'b4',
    name: 'Quad Dining Hall & Student Hub',
    type: 'Dining',
    x: 74,
    y: 58,
    description: 'Central social and recreational meeting floor, housing cooperative food stalls, bookstore, and student unions panels.',
    offices: ['Suite 201: Placement & Careers Unit', 'Suite 205: Student Union (SGA) Boardroom'],
    facilities: ['Food Court & Cafeteria', 'Campus Book Store', 'Subpost Office', 'Indoor student lounge'],
  },
  {
    id: 'b5',
    name: 'Sports Dome & Innovation Arena',
    type: 'Recreational',
    x: 48,
    y: 84,
    description: 'State of the art athletic track and campus health support block.',
    offices: ['D-102: Athletic Coordinator Boardroom', 'D-203: Health & Wellness Medical clinic'],
    facilities: ['Olympic swimming pool', 'Fitness cardio desk', 'Physiotherapy ward', 'Energy booster bar'],
  },
];

// 2. DART CODE STRINGS (so user can check them inside code visualizer tabs in sandbox!)
export const DART_CODELIST = {
  'pubspec.yaml': `name: campus_nexus
description: CampusNexus - A Smart Campus Companion for University Students & Staff.
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  firebase_core: ^3.1.0
  firebase_auth: ^5.1.1
  cloud_firestore: ^5.0.2
  firebase_messaging: ^15.0.2
  flutter_riverpod: ^2.5.1
  hive: ^2.2.3
  hive_flutter: ^1.1.0
  shared_preferences: ^2.2.3
  flutter_map: ^6.1.0
  google_fonts: ^6.2.1
  badges: ^3.1.2`,

  'lib/main.dart': `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:firebase_core/firebase_core.dart';
import 'screens/splash_screen.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  await Hive.openBox('timetableBox');
  await Hive.openBox('favoritesBox');
  await Firebase.initializeApp();

  runApp(const ProviderScope(child: CampusNexusApp()));
}`,

  'lib/providers/auth_provider.dart': `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/user_model.dart';

class AuthState {
  final UserModel? user;
  final bool isLoading;
  final String? errorMessage;
  AuthState({this.user, this.isLoading = false, this.errorMessage});
}

class AuthNotifier extends StateNotifier<AuthState> {
  AuthNotifier() : super(AuthState(isLoading: true));
  
  Future<void> loginWithEmail(String email, String password) async {
    state = AuthState(isLoading: true);
    // Authenticates against Firebase Auth and seeds custom user metadata
  }
}`,

  'lib/providers/timetable_provider.dart': `import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive/hive.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/timetable_model.dart';

class TimetableNotifier extends StateNotifier<TimetableState> {
  final Box _hiveBox = Hive.box('timetableBox');
  
  Future<void> loadTimetable() async {
    // 1. Instantly loads Hive cached data offline
    // 2. Safely syncs Firestore data to Hive cache when online
  }
}`,

  'lib/screens/dashboard_screen.dart': `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/auth_provider.dart';

class DashboardScreen extends ConsumerWidget {
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).user;
    return Scaffold(
      body: RefreshIndicator(
        onRefresh: () async => ref.refresh(timetableProvider),
        child: Column(
          children: [
            WelcomeHeader(user: user),
            CountdownWidget(),
            TodayClassesExpander()
          ]
        )
      )
    );
  }
}`
};
