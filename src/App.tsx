import React, { useState, useEffect, useRef } from 'react';
import {
  School,
  Calendar,
  Megaphone,
  Map,
  User,
  RefreshCw,
  Search,
  Bell,
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Clock,
  Trash2,
  Lock,
  Compass,
  Smartphone,
  CloudOff,
  Database,
  Star,
  ChevronRight,
  Sparkles,
  Camera,
  Moon,
  Sun,
  ShieldAlert,
  Sliders,
  CheckCircle,
  Hash,
  Download,
  Check,
  ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SEED_STUDENTS,
  SEED_STAFF,
  SEED_ANNOUNCEMENTS,
  CS_WEEKLY_TIMETABLE,
  ENG_WEEKLY_TIMETABLE,
  BUS_WEEKLY_TIMETABLE,
  CAMPUS_BUILDINGS,
  DART_CODELIST,
  Student,
  Staff,
  Announcement,
  TimetableCourse,
  CampusBuilding
} from './data';

export default function App() {
  // Simulator State
  const [activeUser, setActiveUser] = useState<Student | Staff | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loadingScreen, setLoadingScreen] = useState<'splash' | 'login' | 'app'>('splash');
  const [currentTab, setCurrentTab] = useState<number>(0); // 0: Dash, 1: Timetable, 2: Announcements, 3: Map, 4: Profile
  
  // Custom states matching Flutter requests
  const [timetableDay, setTimetableDay] = useState<string>('Monday');
  const [timetableRotation, setTimetableRotation] = useState<'all' | 'odd' | 'even'>('all');
  const [announcements, setAnnouncements] = useState<Announcement[]>(SEED_ANNOUNCEMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'Urgent' | 'Normal'>('All');
  const [deptFilter, setDeptFilter] = useState<'All' | 'Computer Science' | 'Engineering' | 'Business Management'>('All');
  
  // Map Screen States
  const [selectedBuilding, setSelectedBuilding] = useState<CampusBuilding | null>(null);
  const [mapSearch, setMapSearch] = useState('');

  // Profile preferences
  const [isDeviceDark, setIsDeviceDark] = useState(false);
  const [fcmNotificationsEnabled, setFcmNotificationsEnabled] = useState(true);
  const [favoritesIds, setFavoritesIds] = useState<string[]>(['stf1', 'stf2']); // seeded favorites
  const [profilePic, setProfilePic] = useState<string | null>(null);

  // General controls
  const [isOffline, setIsOffline] = useState(false);
  const [selectedCodeFile, setSelectedCodeFile] = useState<string>('lib/screens/dashboard_screen.dart');
  
  // Login form inputs
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Push notification mock trigger
  const [pushNotification, setPushNotification] = useState<{ title: string; content: string } | null>(null);
  
  // Class Countdown Timer tick
  const [countdown, setCountdown] = useState({ hours: 1, minutes: 42, seconds: 26 });

  // Splash timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingScreen('login');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Class Countdown decrease timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 1, minutes: 45, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate pull-to-refresh
  const [isRefreshing, setIsRefreshing] = useState(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      // Randomly populate readBy on some announcements, simulating reload
      setPushNotification({
        title: "🔄 Mock Database Refreshed",
        content: "Data fetched from Cloud Firestore successfully."
      });
    }, 1000);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const trimmedEmail = loginEmail.trim().toLowerCase();
    
    // Check if password satisfies length
    if (loginPassword.length < 6) {
      setLoginError('Password must be at least 6 characters.');
      return;
    }

    // Try finding in Student seed list
    const foundStudent = SEED_STUDENTS.find(s => s.email.toLowerCase() === trimmedEmail);
    if (foundStudent) {
      setActiveUser(foundStudent);
      setIsGuest(false);
      setLoadingScreen('app');
      return;
    }

    // Try finding in Staff seed list
    const foundStaff = SEED_STAFF.find(st => st.email.toLowerCase() === trimmedEmail);
    if (foundStaff) {
      setActiveUser(foundStaff);
      setIsGuest(false);
      setLoadingScreen('app');
      return;
    }

    // Workaround fallback if user typed any demo login
    if (trimmedEmail.includes('@campus.edu') && loginPassword === 'password123') {
      const demoUser: Student = {
        email: trimmedEmail,
        name: trimmedEmail.split('@')[0].toUpperCase(),
        studentId: 'STU' + Math.floor(10000 + Math.random() * 90000),
        department: 'Computer Science',
        year: 'Year 3',
        role: 'student'
      };
      setActiveUser(demoUser);
      setIsGuest(false);
      setLoadingScreen('app');
    } else {
      setLoginError('Invalid academic email or password. Use demo details below.');
    }
  };

  // Enter as guest
  const enterAsGuest = () => {
    const guestUser: Student = {
      email: 'guest@campus.edu',
      name: 'Guest Visitor',
      studentId: 'GUEST',
      department: 'General Visitor',
      year: 'N/A',
      role: 'student'
    };
    setActiveUser(guestUser);
    setIsGuest(true);
    setLoadingScreen('app');
  };

  // Sign out
  const handleSignOut = () => {
    setActiveUser(null);
    setIsGuest(false);
    setLoadingScreen('login');
    setCurrentTab(0);
  };

  // Toggle Favorite Staff in Hive storage
  const toggleFavorite = (staffId: string) => {
    setFavoritesIds(prev => 
      prev.includes(staffId) ? prev.filter(id => id !== staffId) : [...prev, staffId]
    );
  };

  // Announcement details modal
  const [detailedAnnouncement, setDetailedAnnouncement] = useState<Announcement | null>(null);
  
  // Mark announcement as read (synced to stats unread badges)
  const markAsRead = (id: string) => {
    if (activeUser) {
      setAnnouncements(prev =>
        prev.map(ann => {
          if (ann.id === id && !ann.readBy.includes(activeUser.email)) {
            return { ...ann, readBy: [...ann.readBy, activeUser.email] };
          }
          return ann;
        })
      );
    }
  };

  // Trigger FCM Push notification simulated alert
  const triggerFCMPush = () => {
    const pushMsgList = [
      { title: "🚨 URGENT: CSE302 Class Rescheduled", content: "Advanced OS Lab is moved to Building B Auditorium due to projector technical damage." },
      { title: "📢 General: Career Registration Deadline Today", content: "Last call to register for JP Morgan internships interviews via recruitment board." },
      { title: "🔴 URGENT: Campus Health Safe Advisory", content: "The Health Suite has free boosters shots available block today till 4 PM." }
    ];
    const item = pushMsgList[Math.floor(Math.random() * pushMsgList.length)];
    setPushNotification(item);
  };

  // Calculate timetable based on logged user department
  const getSelectedTimetable = (): TimetableCourse[] => {
    if (!activeUser) return [];
    if (activeUser.department === 'Electrical Engineering') {
      return ENG_WEEKLY_TIMETABLE;
    } else if (activeUser.department === 'Business Management') {
      return BUS_WEEKLY_TIMETABLE;
    } else {
      return CS_WEEKLY_TIMETABLE; // computer science default student timetable
    }
  };

  const getFilteredTimetable = (): TimetableCourse[] => {
    const fullList = getSelectedTimetable();
    return fullList.filter(course => {
      // Filter by day
      if (course.day !== timetableDay) return false;
      // Filter by rotation 
      if (timetableRotation !== 'all' && course.rotation !== 'all') {
        if (course.rotation !== timetableRotation) return false;
      }
      return true;
    }).sort((a,b) => a.startTime.localeCompare(b.startTime));
  };

  // Get active courses for dashboard display
  const getTodayCourses = (): TimetableCourse[] => {
    const fullList = getSelectedTimetable();
    return fullList.filter(course => course.day === 'Monday'); // assume today is monday in simulation
  };

  // Get filtered announcements
  const getFilteredAnnouncements = (): Announcement[] => {
    return announcements.filter(ann => {
      const matchesSearch = ann.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            ann.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || ann.priority === priorityFilter;
      const matchesDept = deptFilter === 'All' || ann.department === deptFilter;
      return matchesSearch && matchesPriority && matchesDept;
    });
  };

  // Count unread announcements
  const getUnreadCount = (): number => {
    if (!activeUser) return 0;
    return announcements.filter(ann => !ann.readBy.includes(activeUser.email)).length;
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text flex flex-col font-sans">
      {/* Dynamic Header & Utility Bar */}
      <header className="bg-white border-b border-natural-clay px-6 py-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="bg-natural-accent text-white p-2.5 rounded-xl flex items-center justify-center shadow-sm">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight font-serif text-natural-text flex items-center space-x-2">
              <span>CampusNexus Code Studio</span>
              <span className="text-xs bg-natural-sand text-natural-accent px-2 py-0.5 rounded-md font-medium border border-[#E5E2D9] italic">
                Flutter Web Companion
              </span>
            </h1>
            <p className="text-xs text-[#5A5A40] opacity-70 italic">
              Interactive design Sandbox representing the CSE Final Project Platform Requirements
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={triggerFCMPush}
            className="flex items-center space-x-2 bg-natural-sand hover:bg-natural-clay/80 text-natural-accent transition px-3.5 py-1.5 rounded-lg text-xs font-bold border border-natural-clay shadow-xs cursor-pointer"
          >
            <Bell className="w-4 h-4 animate-bounce" />
            <span>Simulate Real-time FCM Notification</span>
          </button>

          <button
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center space-x-2 text-xs font-bold px-3.5 py-1.5 rounded-lg border transition shadow-xs cursor-pointer ${
              isOffline
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            {isOffline ? (
              <>
                <CloudOff className="w-4 h-4" />
                <span>Simulated Offline Mode (On)</span>
              </>
            ) : (
              <>
                <Database className="w-4 h-4" />
                <span>Cloud Synced Online</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Core View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: THE PREMIUM INTERACTIVE MOBILE SIMULATOR FRAME */}
        <section className="lg:col-span-5 flex flex-col items-center">
          <div className="text-center mb-4">
            <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold block mb-1">
              Interactive Simulator Frame
            </span>
            <div className="flex items-center space-x-2 justify-center">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm text-slate-700 font-bold">CampusNexus App Running (Port 3000)</span>
            </div>
          </div>

          {/* Smartphone mockup device wrapper */}
          <div className="relative w-[370px] h-[780px] bg-white rounded-[48px] p-3.5 shadow-[0_32px_64px_-16px_rgba(45,45,42,0.15)] border-[10px] border-[#2D2D2A] flex flex-col overflow-hidden">
            
            {/* Top Speaker and Notch bar */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-[#2D2D2A] rounded-b-2xl z-50 flex items-center justify-center space-x-1">
              <div className="w-12 h-1 bg-neutral-clay rounded-full"></div>
              <div className="w-2.5 h-2.5 bg-black rounded-full ring-1 ring-neutral-clay"></div>
            </div>

            {/* Smart Phone Device Screen */}
            <div className={`flex-1 rounded-[28px] overflow-hidden flex flex-col relative transition-colors duration-300 ${
              isDeviceDark ? 'bg-slate-900 text-white' : 'bg-white text-natural-text'
            }`}>
              
              {/* App Status Top bar (Time, battery indicators) */}
              <div className={`pt-7 px-6 pb-2 text-[11px] font-bold flex justify-between items-center z-40 transition-colors ${
                isDeviceDark ? 'text-slate-400 bg-slate-900/40' : 'text-natural-text/80 bg-natural-sand/35'
              }`}>
                <span>14:24 PM UTC</span>
                <div className="flex items-center space-x-1.5">
                  {isOffline && <CloudOff className="w-3 h-3 text-red-500" />}
                  <span>LTE</span>
                  <div className={`w-5 h-2.5 border rounded-sm p-0.5 flex items-center ${
                    isDeviceDark ? 'border-slate-500' : 'border-slate-400'
                  }`}>
                    <div className="h-full w-full bg-emerald-500 rounded-2xs"></div>
                  </div>
                </div>
              </div>

              {/* SIMULATED PUSH NOTIFICATION DRAPING ANIMATION BLOCK */}
              <AnimatePresence>
                {pushNotification && (
                  <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    className="absolute top-12 left-3 right-3 bg-natural-dark text-white p-3.5 rounded-2xl shadow-xl border border-natural-accent z-50 cursor-pointer"
                    onClick={() => {
                      setPushNotification(null);
                      // Route to announcements
                      setCurrentTab(2);
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="bg-natural-accent text-white p-1.5 rounded-lg flex items-center justify-center">
                        <Megaphone className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-natural-clay font-bold uppercase tracking-wider">CampusNexus Push Alert</span>
                          <span className="text-[9px] text-natural-clay">now</span>
                        </div>
                        <h4 className="text-xs font-bold text-[#E5E2D9] mt-0.5">{pushNotification.title}</h4>
                        <p className="text-[11px] text-natural-border mt-1 line-clamp-2 leading-snug">{pushNotification.content}</p>
                      </div>
                    </div>
                    <div className="flex justify-end mt-2">
                      <span className="text-[9px] text-natural-border font-semibold italic flex items-center space-x-1">
                        <span>Tap to view alert detail</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SMARTPHONE VIEW RENDERING */}
              <div className="flex-1 flex flex-col relative z-20 overflow-y-auto">
                
                {/* 1. SPLASH SCREEN FLOW */}
                {loadingScreen === 'splash' && (
                  <div className="absolute inset-0 bg-natural-accent flex flex-col items-center justify-center text-white z-50">
                    <div className="bg-white text-natural-accent p-5 rounded-3xl shadow-xl flex items-center justify-center mb-4">
                      <School className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold font-serif tracking-wide">CampusNexus</h2>
                    <p className="text-xs text-natural-border mt-1 font-semibold italic">Smart Campus Companion</p>
                    <div className="absolute bottom-16 flex flex-col items-center">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-[10px] text-natural-border font-bold mt-2 tracking-widest uppercase">Initializing HiveBoxes...</span>
                    </div>
                  </div>
                )}

                {/* 2. LOGIN SCREEN FLOW */}
                {loadingScreen === 'login' && (
                  <div className="flex-1 flex flex-col justify-between px-6 py-8 bg-[#FDFCF8] text-natural-text z-40">
                    <div className="flex flex-col items-center pt-8">
                      <div className="bg-[#E5E2D9] text-[#5A5A40] p-4 rounded-2xl flex items-center justify-center mb-3 border border-natural-clay shadow-xs">
                        <School className="w-10 h-10" />
                      </div>
                      <h2 className="text-2xl font-bold font-serif text-natural-text">CampusNexus</h2>
                      <p className="text-xs text-[#5A5A40] opacity-70 text-center font-medium mt-1.5 px-4 italic">
                        Secure Academic Portal for University Demographics
                      </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                      {loginError && (
                        <div className="bg-red-50 text-red-700 text-xs p-2.5 rounded-lg border border-red-200 font-medium">
                          {loginError}
                        </div>
                      )}

                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] block mb-1">
                          Academic Email
                        </label>
                        <input
                          type="email"
                          placeholder="student1@campus.edu"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="w-full text-natural-text border border-natural-clay p-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-natural-accent transition bg-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] block mb-1">
                          Passcode
                        </label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="w-full text-natural-text border border-natural-clay p-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-natural-accent transition bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#5A5A40] hover:bg-[#2D2D2A] text-white rounded-xl py-3 text-xs font-bold shadow-md transition-colors cursor-pointer"
                      >
                        Sign In
                      </button>

                      <div className="relative flex items-center justify-center py-1">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-natural-clay"></div>
                        </div>
                        <span className="relative bg-[#FDFCF8] px-3 text-[10px] tracking-wider text-[#5A5A40] font-bold uppercase">
                          or
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={enterAsGuest}
                        className="w-full border border-natural-accent text-natural-accent bg-transparent rounded-xl py-2.5 text-xs font-bold hover:bg-natural-sand transition cursor-pointer"
                      >
                        Explore as Visitor (Guest Mode)
                      </button>
                    </form>

                    {/* Pre-fill Helper Box */}
                    <div className="bg-natural-sand border border-natural-clay p-3 rounded-xl">
                      <div className="flex items-center space-x-1 text-[10px] text-natural-accent font-bold uppercase tracking-wider mb-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#5A5A40]" />
                        <span>Fast Seed Select Mock Profiles</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[9px] font-bold">
                        <button
                          type="button"
                          onClick={() => {
                            setLoginEmail('student1@campus.edu');
                            setLoginPassword('password123');
                          }}
                          className="bg-white hover:bg-[#E5E2D9]/45 text-natural-text p-2 rounded-lg border border-natural-clay text-left transition cursor-pointer"
                        >
                          CS Jane (L3)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLoginEmail('student2@campus.edu');
                            setLoginPassword('password123');
                          }}
                          className="bg-white hover:bg-[#E5E2D9]/45 text-natural-text p-2 rounded-lg border border-natural-clay text-left transition cursor-pointer"
                        >
                          ECE Alex (L2)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLoginEmail('staff1@campus.edu');
                            setLoginPassword('password123');
                          }}
                          className="bg-[#E5E2D9]/60 hover:bg-[#E5E2D9] text-[#5A5A40] p-2 rounded-lg border border-natural-clay text-left transition cursor-pointer"
                        >
                          Prof. Sarah Jenkins
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLoginEmail('registrar@campus.edu');
                            setLoginPassword('password123');
                          }}
                          className="bg-natural-clay/40 hover:bg-natural-clay/70 text-natural-text p-2 rounded-lg border border-natural-clay text-left transition cursor-pointer"
                        >
                          Staff Clara (Admin)
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. LOGGED-IN PLATFORM APPARATUS */}
                {loadingScreen === 'app' && activeUser && (
                  <div className="flex-1 flex flex-col relative">
                    
                    {/* Inner App Header panel */}
                    <div className="bg-white border-b border-natural-border pt-4 px-5 pb-3 flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-natural-text">
                        <School className="w-5 h-5 text-natural-accent" />
                        <span className="font-bold tracking-tight text-sm font-serif">CampusNexus</span>
                      </div>
                      
                      {/* Connection state */}
                      <div className="flex items-center space-x-1 bg-natural-sand px-2 py-0.5 rounded-full border border-natural-clay">
                        <span className={`w-1.5 h-1.5 rounded-full ${isOffline ? 'bg-red-500' : 'bg-emerald-500'}`}></span>
                        <span className="text-[8px] font-bold tracking-wider uppercase text-natural-accent">
                          {isOffline ? 'Offline' : 'Online'}
                        </span>
                      </div>
                    </div>

                    {/* RENDER ACTIVE SCREEN TAB */}
                    <div className="flex-1 overflow-y-auto px-4 py-4">
                      
                      {/* --- TAB 0: DASHBOARD SCREEN --- */}
                      {currentTab === 0 && (
                        <div className="space-y-4">
                          
                          {/* Welcome User Section */}
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="text-[10px] text-[#5A5A40] opacity-70 italic block">CS Senior • Year 4</span>
                              <h3 className="text-xl font-bold font-serif text-[#2D2D2A] flex items-center space-x-1.5 mt-0.5">
                                <span>Hello, {activeUser.name.split(' ')[0]}</span>
                                <span className="text-base">👋</span>
                              </h3>
                              <p className="text-[10px] text-slate-500 font-medium">
                                {activeUser.department} • {activeUser.studentId}
                              </p>
                            </div>
                            <div className="relative">
                              <div className="w-10 h-10 bg-[#E5E2D9] border-2 border-[#5A5A40] text-[#5A5A40] rounded-full flex items-center justify-center font-bold text-base shadow-sm">
                                {activeUser.name.charAt(0)}
                              </div>
                              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                            </div>
                          </div>

                          {/* Countdown display - Next Up */}
                          <div className="bg-[#5A5A40] text-white rounded-3xl p-5 shadow-lg border border-transparent">
                            <div className="flex justify-between items-center text-[10px] uppercase tracking-wider opacity-90 font-bold">
                              <span>Next Session</span>
                              <div className="flex items-center space-x-1 bg-white/20 px-2 py-0.5 rounded-full text-white text-[9px]">
                                <Clock className="w-3 h-3" />
                                <span>
                                  In {countdown.hours * 60 + countdown.minutes} mins
                                </span>
                              </div>
                            </div>

                            <div className="mt-3">
                              <h4 className="text-base font-bold">
                                {activeUser.department === 'Business Management' 
                                  ? 'BUS301: Entrepreneurial Ventures' 
                                  : activeUser.department === 'Electrical Engineering' 
                                    ? 'ENG210: Signal Systems' 
                                    : 'CSE 402: Software Architecture'
                                }
                              </h4>
                              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3">
                                <div className="flex items-center gap-1.5 text-xs opacity-90">
                                  <MapPin className="w-3.5 h-3.5 mr-0.5" /> Block C • Room 402
                                </div>
                                <div className="flex items-center gap-1.5 text-xs opacity-90">
                                  <Clock className="w-3.5 h-3.5 mr-0.5" /> 10:00 AM
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Quick Stats Grid */}
                          <div className="grid grid-cols-2 gap-3 pb-1">
                            <div className="bg-[#F5F5F0] p-4 rounded-2xl border border-transparent">
                              <p className="text-[10px] uppercase text-[#5A5A40] font-bold">Attendance</p>
                              <p className="text-2xl font-serif mt-1 text-[#2D2D2A]">88%</p>
                            </div>

                            <div className="bg-[#F5F5F0] p-4 rounded-2xl border border-transparent">
                              <p className="text-[10px] uppercase text-[#5A5A40] font-bold">Assignments</p>
                              <p className="text-2xl font-serif mt-1 text-[#2D2D2A]">03 <span className="text-sm italic opacity-50">due</span></p>
                            </div>
                          </div>

                          {/* Today Schedule List header with simulated refresh */}
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-[#2D2D2A] flex items-center space-x-1.5">
                              <Calendar className="w-4 h-4 text-natural-accent font-bold" />
                              <span>Monday Lectures Schedule</span>
                            </h4>
                            <button
                              onClick={handleRefresh}
                              className="text-xs text-natural-accent hover:opacity-85 font-extrabold flex items-center space-x-1 border border-natural-clay px-2 py-1 rounded-md bg-natural-sand cursor-pointer transition"
                            >
                              <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
                              <span>Swap Refresh</span>
                            </button>
                          </div>

                          {/* Render Monday timetable items */}
                          <div className="space-y-2.5">
                            {getTodayCourses().map((course, idx) => (
                              <div
                                key={idx}
                                className="bg-white border border-natural-clay rounded-xl p-3.5 shadow-none hover:border-natural-accent transition flex items-center justify-between"
                              >
                                <div className="flex items-start space-x-3">
                                  <div className={`w-1.5 h-11 rounded-full ${
                                    course.courseCode.startsWith('CS') ? 'bg-natural-accent' : course.courseCode.startsWith('ENG') ? 'bg-emerald-600' : 'bg-[#2D2D2A]'
                                  }`}></div>
                                  <div>
                                    <h5 className="text-xs font-extrabold text-natural-text">{course.courseName}</h5>
                                    <div className="flex items-center space-x-1 text-[10px] text-slate-500 font-semibold mt-1">
                                      <span>Code: {course.courseCode}</span>
                                      <span>•</span>
                                      <span className="text-natural-accent">Room {course.room}</span>
                                    </div>
                                    <span className="text-[9px] text-[#5A5A40] opacity-70 italic mt-0.5 block">Instructor: {course.instructor}</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <span className="text-xs font-bold text-natural-text block">{course.startTime}</span>
                                  <span className="text-[9px] text-slate-400 block">to {course.endTime}</span>
                                </div>
                              </div>
                            ))}
                          </div>

                        </div>
                      )}


                                         {/* --- TAB 1: WEEKLY TIMETABLE SCREEN --- */}
                      {currentTab === 1 && (
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] text-[#5A5A40] opacity-75 italic block">Timetable</span>
                            <h3 className="text-lg font-bold font-serif text-[#2D2D2A]">Academic Weekly Grid</h3>
                          </div>

                          {/* Quick details about rotation */}
                          <div className="bg-[#E5E2D9]/40 p-2.5 rounded-lg flex items-center justify-between text-xs font-semibold">
                            <span className="text-[#5A5A40]">Rotation Term:</span>
                            <div className="flex space-x-1">
                              {(['all', 'odd', 'even'] as const).map(rot => (
                                <button
                                  key={rot}
                                  onClick={() => setTimetableRotation(rot)}
                                  className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition ${
                                    timetableRotation === rot
                                      ? 'bg-[#5A5A40] text-white shadow-xs'
                                      : 'bg-white text-natural-text hover:bg-natural-sand border border-natural-clay'
                                  }`}
                                >
                                  {rot === 'all' ? 'All Weeks' : `${rot} week`}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Days switcher list MON - FRI */}
                          <div className="flex justify-between border-b border-natural-clay pb-1">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => {
                              const isSelected = timetableDay === day;
                              return (
                                <button
                                  key={day}
                                  onClick={() => setTimetableDay(day)}
                                  className={`flex-1 py-1.5 focus:outline-none transition-all border-b-2 text-[10px] font-bold uppercase cursor-pointer ${
                                    isSelected
                                      ? 'border-[#5A5A40] text-[#5A5A40] font-bold'
                                      : 'border-transparent text-[#2D2D2A]/60 hover:text-natural-text'
                                  }`}
                                >
                                  {day.substring(0, 3)}
                                </button>
                              );
                            })}
                          </div>

                          {/* Timetable grid lists */}
                          <div className="space-y-3">
                            {getFilteredTimetable().length === 0 ? (
                              <div className="bg-white border border-natural-clay p-8 rounded-xl text-center">
                                <LeafEmoji />
                                <h4 className="text-xs font-bold text-natural-text mt-2">Free Lecture Slot Block</h4>
                                <p className="text-[10px] text-slate-505">Enjoy your studies or collaborate in libraries.</p>
                              </div>
                            ) : (
                              getFilteredTimetable().map((course, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white border border-natural-clay rounded-xl p-3.5 shadow-none relative overflow-hidden"
                                >
                                  <div className="flex justify-between items-start">
                                    <span className="text-[9px] bg-natural-sand text-[#5A5A40] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                                      {course.courseCode}
                                    </span>
                                    <span className="text-[10px] text-natural-accent font-bold">
                                      {course.startTime} - {course.endTime}
                                    </span>
                                  </div>

                                  <h4 className="text-xs font-bold text-natural-text mt-2 font-serif">{course.courseName}</h4>
                                  
                                  <div className="mt-2 pt-2 border-t border-natural-clay flex justify-between items-center text-[10px] text-slate-500">
                                    <span className="flex items-center">
                                      <MapPin className="w-3 h-3 mr-1 text-[#5A5A40]" /> Room {course.room}
                                    </span>
                                    <span className="text-[#2D2D2A] font-bold">{course.instructor}</span>
                                  </div>

                                  {/* Odd/Even week rotation tag */}
                                  {course.rotation !== 'all' && (
                                    <div className="absolute top-2 right-2 flex space-x-1">
                                      <span className="text-[8px] bg-natural-sand border border-natural-clay text-[#5A5A40] font-bold px-1.5 py-0.2 rounded-sm uppercase tracking-wider">
                                        {course.rotation} week
                                      </span>
                                    </div>
                                  )}
                                </div>
                              ))
                            )}
                          </div>

                        </div>
                      )}


                      {/* --- TAB 2: ANNOUNCEMENTS SCREEN --- */}
                      {currentTab === 2 && (
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] text-[#5A5A40] opacity-75 italic block">Real-time Bulletins</span>
                            <h3 className="text-lg font-bold font-serif text-[#2D2D2A]">Broadcast Feed</h3>
                          </div>

                          {/* Interactive Search Controls */}
                          <div className="space-y-2">
                            <div className="relative">
                              <Search className="absolute left-3 top-3 w-4 h-4 text-[#5A5A40]" />
                              <input
                                type="text"
                                placeholder="Search bulletins..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full text-xs font-semibold pl-9 pr-4 py-2.5 border border-natural-clay rounded-xl focus:outline-none focus:ring-1 focus:ring-natural-accent bg-white"
                              />
                            </div>

                            {/* Dropdowns Filter buttons row */}
                            <div className="flex space-x-2 text-[10px] font-bold">
                              <div className="flex-1">
                                <label className="text-[8px] uppercase text-[#5A5A40] tracking-wider font-bold mb-1 block">Priority Filter</label>
                                <select
                                  value={priorityFilter}
                                  onChange={(e: any) => setPriorityFilter(e.target.value)}
                                  className="w-full bg-natural-sand border border-natural-clay p-1.5 rounded-lg font-bold text-natural-text"
                                >
                                  <option value="All">⚠️ All Alert Grades</option>
                                  <option value="Urgent">🔴 Urgent Priority Only</option>
                                  <option value="Normal">🟡 Normal Bulletins</option>
                                </select>
                              </div>

                              <div className="flex-1">
                                <label className="text-[8px] uppercase text-[#5A5A40] tracking-wider font-bold mb-1 block">Department</label>
                                <select
                                  value={deptFilter}
                                  onChange={(e: any) => setDeptFilter(e.target.value)}
                                  className="w-full bg-natural-sand border border-natural-clay p-1.5 rounded-lg font-bold text-natural-text"
                                >
                                  <option value="All">🏢 All Channels</option>
                                  <option value="Computer Science">Computer Science</option>
                                  <option value="Engineering">Engineering</option>
                                  <option value="Business Management">Business</option>
                                  <option value="Administrative">Administration</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          {/* List items with rich details */}
                          <div className="space-y-2.5">
                            {getFilteredAnnouncements().length === 0 ? (
                              <div className="bg-white border border-natural-clay p-8 rounded-xl text-center">
                                <h4 className="text-xs font-bold text-natural-text">No Bulletins Matched</h4>
                                <p className="text-[10px] text-slate-505">Reset your priority filters search guidelines.</p>
                              </div>
                            ) : (
                              getFilteredAnnouncements().map((ann) => {
                                const isRead = activeUser && ann.readBy.includes(activeUser.email);
                                const isUrgent = ann.priority === 'Urgent';
                                return (
                                  <div
                                    key={ann.id}
                                    onClick={() => {
                                      markAsRead(ann.id);
                                      setDetailedAnnouncement(ann);
                                    }}
                                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                                      isRead 
                                        ? 'bg-white border-natural-clay' 
                                        : 'bg-natural-sand border-[#5A5A40]/45 shadow-xs'
                                    }`}
                                  >
                                    <div className="flex justify-between items-center text-[9px] font-bold uppercase">
                                      <span className={`px-2 py-0.5 rounded-md ${
                                        isUrgent ? 'bg-rose-700 text-white' : 'bg-natural-clay text-natural-accent'
                                      }`}>
                                        {ann.priority}
                                      </span>
                                      <span className="text-[#5A5A40] opacity-75">
                                        {new Date(ann.timestamp).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                                      </span>
                                    </div>

                                    <h4 className={`text-xs mt-2 leading-snug font-serif ${
                                      isRead ? 'font-semibold text-natural-text/90' : 'font-extrabold text-natural-text'
                                    }`}>
                                      {ann.title}
                                    </h4>
                                    <p className="text-[11px] text-[#5A5A40] opacity-85 line-clamp-2 mt-1 leading-normal">
                                      {ann.content}
                                    </p>

                                    <div className="mt-3 pt-2 border-t border-natural-clay flex justify-between items-center text-[10px] text-slate-400">
                                      <span>Dept: {ann.department}</span>
                                      {!isRead && (
                                        <span className="text-natural-accent font-bold uppercase text-[8px] flex items-center space-x-1">
                                          <span className="h-1.5 w-1.5 bg-natural-accent rounded-full animate-pulse"></span>
                                          <span>New Alert</span>
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>

                        </div>
                      )}


                      {/* --- TAB 3: CAMPUS MAP & DIRECTORY SCREEN --- */}
                      {currentTab === 3 && (
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] text-[#5A5A40] opacity-75 italic block">Navigation Map</span>
                            <h3 className="text-lg font-bold font-serif text-[#2D2D2A]">Campus Map</h3>
                          </div>

                          {/* Map container mockup canvas */}
                          <div className="relative h-44 bg-natural-sand rounded-2xl overflow-hidden border border-natural-clay shadow-inner flex items-center justify-center">
                            
                            {/* Simple drawn grid lines on canvas */}
                            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#5A5A40_1.5px,transparent_1.5px)] [background-size:16px_16px]"></div>
                            
                            {/* Inter-walkways paths drawn dynamically */}
                            <svg className="absolute inset-0 w-full h-full text-natural-clay/60 stroke-2 fill-none" xmlns="http://www.w3.org/2000/svg">
                              <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="currentColor" strokeDasharray="4 4" />
                              <line x1="10%" y1="90%" x2="90%" y2="10%" stroke="currentColor" strokeDasharray="4 4" />
                              <circle cx="50%" cy="50%" r="40" stroke="currentColor" strokeWidth="1" />
                            </svg>

                            {/* Center quad text indicator */}
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[9px] text-[#5A5A40]/40 font-bold tracking-widest uppercase font-serif">
                              Campus Lawn Quad
                            </span>

                            {/* Dynamic clickable map point markers */}
                            {CAMPUS_BUILDINGS.map(building => {
                              const isSelected = selectedBuilding?.id === building.id;
                              return (
                                <button
                                  key={building.id}
                                  onClick={() => setSelectedBuilding(building)}
                                  className="absolute -translate-x-1/2 -translate-y-1/2 p-1 focus:outline-none transition-transform active:scale-95 group"
                                  style={{ left: `${building.x}%`, top: `${building.y}%` }}
                                >
                                  <div className={`p-1.5 rounded-full border shadow-md transition-colors ${
                                    isSelected 
                                      ? 'bg-rose-700 text-white border-white scale-125 ring-4 ring-rose-700/10' 
                                      : 'bg-natural-accent text-white border-white hover:bg-[#2D2D2A]'
                                  }`}>
                                    <MapPin className="w-3 h-3 group-hover:scale-110 transition-transform" />
                                  </div>
                                  <span className="absolute top-7 left-1/2 -translate-x-1/2 bg-[#2D2D2A] text-white text-[8px] font-bold px-1 py-0.2 rounded-xs whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                                    {building.name.split(' ')[0]}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Selected Building Details Sliding Up */}
                          {selectedBuilding ? (
                            <div className="bg-natural-sand border border-natural-clay rounded-2xl p-4 shadow-sm space-y-2">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="text-[9px] bg-natural-clay/65 text-natural-accent font-bold px-2 py-0.5 rounded-md uppercase tracking-wider block w-max">
                                    {selectedBuilding.type}
                                  </span>
                                  <h4 className="text-xs font-bold text-natural-text font-serif mt-1">{selectedBuilding.name}</h4>
                                </div>
                                <button
                                  onClick={() => setSelectedBuilding(null)}
                                  className="text-[10px] text-natural-accent font-bold hover:text-natural-text border border-natural-clay bg-white px-2 py-1 rounded-md cursor-pointer transition"
                                >
                                  Close
                                </button>
                              </div>

                              <p className="text-[11px] text-[#5A5A40] leading-normal">
                                {selectedBuilding.description}
                              </p>

                              {/* Offices located */}
                              <div className="border-t border-natural-clay/50 pt-2">
                                <span className="text-[10px] font-bold text-natural-accent uppercase tracking-wider">Situation Directory</span>
                                <div className="space-y-1 mt-1 text-[10px] text-natural-text">
                                  {selectedBuilding.offices.map((off, idx) => (
                                    <div key={idx} className="flex items-center space-x-1.5">
                                      <div className="h-1 w-1 bg-natural-accent rounded-full"></div>
                                      <span>{off}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Facilities */}
                              <div className="flex flex-wrap gap-1 mt-1 pt-1">
                                {selectedBuilding.facilities.slice(0,3).map((f, i) => (
                                  <span key={i} className="text-[8px] bg-white border border-natural-clay text-natural-accent font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider">
                                    {f}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="bg-white border border-dashed border-natural-clay p-4 rounded-xl text-center">
                              <span className="text-base text-natural-accent">📍</span>
                              <p className="text-[10px] text-[#5A5A40] font-semibold mt-1">
                                Tap map pin structures or browse directory list below
                              </p>
                            </div>
                          )}

                          {/* Office Directory Lists */}
                          <div>
                            <span className="text-[10px] text-[#5A5A40] font-bold uppercase tracking-wider block mb-1">Campus Index directory</span>
                            <div className="space-y-1.5 max-h-40 overflow-y-auto">
                              {CAMPUS_BUILDINGS.map(b => (
                                <div
                                  key={b.id}
                                  onClick={() => setSelectedBuilding(b)}
                                  className="bg-white border border-natural-clay hover:border-[#5A5A40] rounded-xl p-2.5 flex items-center justify-between cursor-pointer text-xs"
                                >
                                  <div className="flex items-center space-x-2">
                                    <School className="w-4 h-4 text-[#5A5A40]" />
                                    <span className="font-bold text-natural-text text-[11px] truncate w-40">{b.name}</span>
                                  </div>
                                  <span className="text-[9px] text-[#5A5A40] font-bold uppercase">{b.type}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      )}


                      {/* --- TAB 4: PROFILE SCREEN --- */}
                      {currentTab === 4 && (
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] text-[#5A5A40] opacity-75 italic block">My ID</span>
                            <h3 className="text-lg font-bold font-serif text-[#2D2D2A]">Settings & Profile</h3>
                          </div>

                          {/* Profile Upload block mockup */}
                          <div className="bg-white border border-natural-clay rounded-2xl p-4 text-center relative overflow-hidden">
                            <input
                              type="file"
                              accept="image/*"
                              id="avatar-upload"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setProfilePic(URL.createObjectURL(e.target.files[0]));
                                }
                              }}
                            />
                            
                            <label htmlFor="avatar-upload" className="cursor-pointer block">
                              <div className="relative w-16 h-16 mx-auto rounded-full bg-natural-sand flex items-center justify-center border-2 border-natural-clay shadow-xs">
                                {profilePic ? (
                                  <img src={profilePic} className="w-full h-full rounded-full object-cover" />
                                ) : (
                                  <User className="w-8 h-8 text-[#5A5A40]" />
                                )}
                                <div className="absolute bottom-0 right-0 bg-natural-accent text-white p-1 rounded-full border border-white">
                                  <Camera className="w-3 h-3" />
                                </div>
                              </div>
                            </label>

                            <h4 className="text-xs font-bold text-natural-text mt-2 font-serif">{activeUser.name}</h4>
                            <span className="text-[10px] text-[#5A5A40] block opacity-75 mt-0.5">{activeUser.email}</span>
                            
                            <div className="mt-3 grid grid-cols-2 gap-2 text-left text-[10px] bg-natural-sand p-2.5 rounded-xl border border-natural-clay">
                              <div>
                                <span className="text-[#5A5A40] opacity-75 block font-bold uppercase tracking-wider">ID Number</span>
                                <span className="font-bold text-natural-text">{activeUser.studentId}</span>
                              </div>
                              <div>
                                <span className="text-[#5A5A40] opacity-75 block font-bold uppercase tracking-wider">Enroll year</span>
                                <span className="font-bold text-natural-text">{activeUser.year}</span>
                              </div>
                            </div>
                          </div>

                          {/* System settings details toggles */}
                          <div className="bg-white border border-natural-clay rounded-2xl overflow-hidden shadow-xs">
                            
                            {/* Dark mode switcher */}
                            <div className="flex items-center justify-between p-3.5 border-b border-natural-clay">
                              <div className="flex items-center space-x-2">
                                <div className="bg-natural-sand p-1.5 rounded-lg text-natural-accent">
                                  {isDeviceDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                                </div>
                                <span className="text-xs font-bold text-natural-text">Dark Theme Layout</span>
                              </div>
                              <button
                                onClick={() => setIsDeviceDark(!isDeviceDark)}
                                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors focus:outline-none cursor-pointer ${
                                  isDeviceDark ? 'bg-[#5A5A40]' : 'bg-natural-clay'
                                }`}
                              >
                                <div className={`w-4.5 h-4.5 rounded-full bg-white shadow-xs transform transition-transform ${
                                  isDeviceDark ? 'translate-x-4.5' : 'translate-x-0'
                                }`}></div>
                              </button>
                            </div>

                            {/* FCM notification slider */}
                            <div className="flex items-center justify-between p-3.5 border-b border-natural-clay">
                              <div className="flex items-center space-x-2">
                                <div className="bg-natural-sand p-1.5 rounded-lg text-natural-accent">
                                  <Bell className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-natural-text">Push Notifications</span>
                              </div>
                              <button
                                onClick={() => setFcmNotificationsEnabled(!fcmNotificationsEnabled)}
                                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors focus:outline-none cursor-pointer ${
                                  fcmNotificationsEnabled ? 'bg-[#5A5A40]' : 'bg-natural-clay'
                                }`}
                              >
                                <div className={`w-4.5 h-4.5 rounded-full bg-white shadow-xs transform transition-transform ${
                                  fcmNotificationsEnabled ? 'translate-x-4.5' : 'translate-x-0'
                                }`}></div>
                              </button>
                            </div>

                            {/* Database storage check indicator */}
                            <div className="flex items-center justify-between p-3.5">
                              <div className="flex items-center space-x-2">
                                <div className="bg-natural-sand p-1.5 rounded-lg text-natural-accent">
                                  <Database className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-natural-text">Hive Database Status</span>
                              </div>
                              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold uppercase border border-emerald-150 px-2.5 py-0.5 rounded-full">
                                Enabled
                              </span>
                            </div>
                          </div>

                          {/* SAVED FAVORITE FACULTY MEMBERS FROM STAFF DIRECTORY */}
                          <div className="bg-white border border-natural-clay rounded-2xl p-4">
                            <span className="text-[10px] text-[#5A5A40] font-bold uppercase tracking-wider block mb-2">
                              ⭐ Persistent Saved Staff ({favoritesIds.length})
                            </span>
                            
                            {favoritesIds.length === 0 ? (
                              <p className="text-[10px] text-slate-400 text-center py-2 italic font-semibold">
                                No bookmarked staff. Add from staff directory in the Web panel.
                              </p>
                            ) : (
                              <div className="space-y-2">
                                {SEED_STAFF.filter(st => favoritesIds.includes(st.id)).map(st => (
                                  <div key={st.id} className="flex items-center justify-between bg-natural-sand/70 p-2.5 rounded-xl border border-natural-clay">
                                    <div>
                                      <h5 className="text-[11px] font-bold text-natural-text font-serif">{st.name}</h5>
                                      <span className="text-[9px] text-[#5A5A40] font-semibold">{st.position}</span>
                                    </div>
                                    <button
                                      onClick={() => toggleFavorite(st.id)}
                                      className="text-amber-600 p-1 focus:outline-none cursor-pointer"
                                    >
                                      <Star className="w-4 h-4 fill-amber-500" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Exit buttons */}
                          <button
                            onClick={handleSignOut}
                            className="w-full bg-rose-50 border border-rose-200 text-rose-800 hover:bg-rose-100 py-3 rounded-xl text-xs font-bold transition shadow-2xs cursor-pointer"
                          >
                            Disconnect Session (Log Out)
                          </button>
                        </div>
                      )}

                    </div>

                    {/* Bottom Nav Tap triggers */}
                    <nav className={`border-t flex justify-around py-2 px-1 text-[10px] font-bold z-40 transition-all ${
                      isDeviceDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-natural-border text-slate-500'
                    }`}>
                      <button
                        onClick={() => { if (!isRefreshing) setCurrentTab(0); }}
                        className={`flex-1 flex flex-col items-center py-1.5 rounded-xl transition cursor-pointer ${
                          currentTab === 0 ? (isDeviceDark ? 'text-natural-accent font-black' : 'text-[#5A5A40] font-bold') : 'text-[#C4C4B8] hover:text-[#5A5A40]'
                        }`}
                      >
                        <Compass className="w-5 h-5 mb-0.5" />
                        <span>Home</span>
                      </button>

                      <button
                        onClick={() => { setCurrentTab(1); }}
                        className={`flex-1 flex flex-col items-center py-1.5 rounded-xl transition cursor-pointer ${
                          currentTab === 1 ? (isDeviceDark ? 'text-natural-accent font-black' : 'text-[#5A5A40] font-bold') : 'text-[#C4C4B8] hover:text-[#5A5A40]'
                        }`}
                      >
                        <Calendar className="w-5 h-5 mb-0.5" />
                        <span>Schedule</span>
                      </button>

                      <button
                        onClick={() => { setCurrentTab(2); }}
                        className={`flex-1 flex flex-col items-center py-1.5 rounded-xl transition relative cursor-pointer ${
                          currentTab === 2 ? (isDeviceDark ? 'text-natural-accent font-black' : 'text-[#5A5A40] font-bold') : 'text-[#C4C4B8] hover:text-[#5A5A40]'
                        }`}
                      >
                        <Megaphone className="w-5 h-5 mb-0.5" />
                        <span>Alerts</span>
                        {getUnreadCount() > 0 && (
                          <span className="absolute top-0.5 right-4 bg-rose-700 text-white font-bold text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center border border-white">
                            {getUnreadCount()}
                          </span>
                        )}
                      </button>

                      <button
                        onClick={() => { setCurrentTab(3); }}
                        className={`flex-1 flex flex-col items-center py-1.5 rounded-xl transition cursor-pointer ${
                          currentTab === 3 ? (isDeviceDark ? 'text-natural-accent font-black' : 'text-[#5A5A40] font-bold') : 'text-[#C4C4B8] hover:text-[#5A5A40]'
                        }`}
                      >
                        <Map className="w-5 h-5 mb-0.5" />
                        <span>Map</span>
                      </button>

                      <button
                        onClick={() => { setCurrentTab(4); }}
                        className={`flex-1 flex flex-col items-center py-1.5 rounded-xl transition cursor-pointer ${
                          currentTab === 4 ? (isDeviceDark ? 'text-natural-accent font-black' : 'text-[#5A5A40] font-bold') : 'text-[#C4C4B8] hover:text-[#5A5A40]'
                        }`}
                      >
                        <User className="w-5 h-5 mb-0.5" />
                        <span>Profile</span>
                      </button>
                    </nav>

                  </div>
                )}

              </div>

              {/* Speaker Notch Bottom */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-40"></div>

            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: CODE HUB AND DEVELOPMENT DETAILS TAB PANEL */}
        <section className="lg:col-span-7 flex flex-col space-y-6">
          
          {/* Detailed assignment study scenario card */}
          <div className="bg-white border border-natural-clay rounded-2xl p-5 shadow-none">
            <div className="flex items-center space-x-2 text-natural-accent mb-3">
              <Sparkles className="w-5 h-5 text-natural-accent" />
              <h3 className="font-bold font-serif text-[#2D2D2A] text-base">CSE Multi-Platform Study & Formal Workflow Analysis</h3>
            </div>
            
            <p className="text-xs text-[#5A5A40] opacity-90 leading-normal mb-4">
              Our pre-development analysis focused on capturing actual student workflows, critical inconsistencies in official email channels, and offline accessibility for timetable rotators.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
              <div className="bg-natural-sand/70 border border-natural-clay p-3.5 rounded-xl">
                <span className="text-[10px] text-natural-accent font-bold uppercase tracking-wide block mb-1">
                  1. Study & Real-life Persona Scenarios
                </span>
                <p className="text-[11px] text-[#5A5A40] leading-relaxed">
                  <strong>CS Student (Jane)</strong> missed class locations rescheduling due to chaotic academic emails. CampusNexus implements immediate push alerts that route to detailed map profiles in 1 click.
                </p>
              </div>

              <div className="bg-natural-sand/70 border border-natural-clay p-3.5 rounded-xl">
                <span className="text-[10px] text-natural-accent font-bold uppercase tracking-wide block mb-1">
                  2. Edge Case & Rotation Mitigation
                </span>
                <p className="text-[11px] text-[#5A5A40] leading-relaxed">
                  Lectures which alternate on **Odd / Even Week rotations** usually trigger missed attendance. Local database persistence with Dart Hive stores calendar metadata on disk for quick checks offline.
                </p>
              </div>
            </div>
          </div>

          {/* FACULTY AND STAFF CONTACT DIRECTORY WITH ADD-SAVED ACTION CHIPS */}
          <div className="bg-white border border-natural-clay rounded-2xl p-5 shadow-none">
            <div className="flex flex-col space-y-1 mb-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-[#2D2D2A] font-serif text-sm flex items-center space-x-1.5">
                  <UserCheckIcon />
                  <span>University Staff contact details (Database Seeding)</span>
                </h4>
                <span className="text-xs text-[#5A5A40]/80 font-bold">15+ Seeding Entries</span>
              </div>
              <p className="text-xs text-[#5A5A40]">
                Tap star on faculty details to save persistently into mock Hive database.
              </p>
            </div>

            {/* Scrollable list of staff records */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {SEED_STAFF.map(st => {
                const isFav = favoritesIds.includes(st.id);
                return (
                  <div
                    key={st.id}
                    className="bg-natural-sand/50 border border-natural-clay rounded-xl p-3 flex items-center justify-between hover:border-natural-accent transition"
                  >
                    <div className="flex items-start space-x-2.5">
                      <div className="w-9 h-9 rounded-full bg-natural-clay text-[#5A5A40] flex items-center justify-center font-bold text-xs uppercase border border-natural-clay">
                        {st.name.charAt(0)}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-natural-text font-serif">{st.name}</h5>
                        <p className="text-[10px] text-[#5A5A40]">{st.position} • {st.department}</p>
                        <div className="flex space-x-3 text-[9px] text-[#5A5A40] opacity-85 font-semibold mt-1">
                          <span className="flex items-center text-natural-accent"><Mail className="w-3 h-3 mr-0.5 text-[#5A5A40]" /> {st.email}</span>
                          <span className="flex items-center"><Phone className="w-3 h-3 mr-0.5 text-[#5A5A40]" /> {st.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => toggleFavorite(st.id)}
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${
                          isFav 
                            ? 'bg-amber-50 border-amber-205 text-amber-600 fill-amber-600' 
                            : 'bg-white border-natural-clay text-slate-400 hover:text-amber-500'
                        }`}
                        title="Favorite"
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FLUTTER CODENEXUS SOURCE FILE CODE HUB */}
          <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 text-white flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="bg-indigo-950 p-2 rounded-lg text-indigo-400 flex items-center justify-center">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">Flutter Code Hub Directory</h4>
                  <span className="text-[10px] text-slate-400">Pure Flutter/Dart SDK template files at the root</span>
                </div>
              </div>
              <span className="text-[10px] bg-indigo-900/40 text-indigo-300 font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                Production Ready
              </span>
            </div>

            {/* List of tabs matching actual Dart codebase file names */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {Object.keys(DART_CODELIST).map(filename => (
                <button
                  key={filename}
                  onClick={() => setSelectedCodeFile(filename)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition ${
                    selectedCodeFile === filename
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {filename.split('/').pop()}
                </button>
              ))}
            </div>

            {/* Code text window */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-[11px] font-mono whitespace-pre overflow-x-auto max-h-52 text-slate-300 leading-relaxed scrollbar-thin">
              {DART_CODELIST[selectedCodeFile as keyof typeof DART_CODELIST]}
            </div>

            <div className="mt-3 flex justify-between items-center text-[10px] text-slate-400 font-semibold">
              <span>Path: /{selectedCodeFile}</span>
              <span className="text-indigo-400 flex items-center">
                <Check className="w-3.5 h-3.5 mr-1" /> Flutter Project Root verified
              </span>
            </div>
          </div>

        </section>

      </main>

      {/* DETAILED DIALOG MODAL FOR BULLETINS DETAIL IN CELLPHONE FRAME */}
      <AnimatePresence>
        {detailedAnnouncement && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 text-slate-900"
            >
              <div className="flex justify-between items-center text-[9px] font-extrabold uppercase mb-2">
                <span className={`px-2 py-0.5 rounded-md ${
                  detailedAnnouncement.priority === 'Urgent' ? 'bg-red-500 text-white' : 'bg-amber-400 text-slate-900'
                }`}>
                  {detailedAnnouncement.priority} priority
                </span>
                <span className="text-slate-400">
                  {new Date(detailedAnnouncement.timestamp).toLocaleDateString(undefined, {month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'})}
                </span>
              </div>

              <h3 className="text-sm font-extrabold text-blue-950 leading-snug">{detailedAnnouncement.title}</h3>
              <span className="text-[10px] text-indigo-700 font-bold block mt-1">Department: {detailedAnnouncement.department}</span>
              
              <div className="mt-4 pt-4 border-t border-slate-100 text-[12px] text-slate-600 leading-normal max-h-40 overflow-y-auto">
                {detailedAnnouncement.content}
              </div>

              <button
                onClick={() => setDetailedAnnouncement(null)}
                className="w-full bg-blue-900 hover:bg-blue-950 text-white font-extrabold text-xs py-3 rounded-xl mt-4 shadow-sm transition"
              >
                Close Alert detail
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-white border-t border-slate-200.5 py-6 px-4 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 CampusNexus final project framework. Build compiled successfully globally.</p>
          <div className="flex space-x-4">
            <span className="font-bold text-slate-400">CSE Department</span>
            <span className="text-slate-300">|</span>
            <span className="font-bold text-slate-400">Flutter Mobile Application</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Helper little component helpers
function LeafEmoji() {
  return <div className="text-3xl">🍃</div>;
}

function UserCheckIcon() {
  return <User className="w-4.5 h-4.5 text-indigo-700 font-bold" />;
}
