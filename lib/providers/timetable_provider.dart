import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import '../models/timetable_model.dart';

class TimetableState {
  final List<TimetableModel> courses;
  final bool isLoading;
  final bool isOffline;
  final String activeRotation; // 'odd', 'even', or 'all'
  final String selectedDay; // 'Monday', 'Tuesday', ...

  TimetableState({
    required this.courses,
    this.isLoading = false,
    this.isOffline = false,
    this.activeRotation = 'all',
    this.selectedDay = 'Monday',
  });

  TimetableState copyWith({
    List<TimetableModel>? courses,
    bool? isLoading,
    bool? isOffline,
    String? activeRotation,
    String? selectedDay,
  }) {
    return TimetableState(
      courses: courses ?? this.courses,
      isLoading: isLoading ?? this.isLoading,
      isOffline: isOffline ?? this.isOffline,
      activeRotation: activeRotation ?? this.activeRotation,
      selectedDay: selectedDay ?? this.selectedDay,
    );
  }
}

class TimetableNotifier extends StateNotifier<TimetableState> {
  // FIRESTORE DISABLED TEMPORARILY FOR LOCAL TESTING
  // final _firestore = FirebaseFirestore.instance;
  final Box _hiveBox = Hive.box('timetableBox');

  TimetableNotifier() : super(TimetableState(courses: [], isLoading: true)) {
    loadTimetable();
  }

  Future<void> loadTimetable() async {
    state = state.copyWith(isLoading: true);
    
    // First, load from Hive (immediate offline display)
    final savedData = _hiveBox.get('cachedCourses');
    List<TimetableModel> cachedList = [];
    if (savedData != null) {
      final List<dynamic> list = savedData;
      cachedList = list.map((item) {
        final Map<String, dynamic> convertedItem = Map<String, dynamic>.from(item);
        return TimetableModel.fromMap(convertedItem);
      }).toList();
      state = state.copyWith(courses: cachedList, isOffline: true, isLoading: false);
    } else {
      // If Hive is empty, provide a mock dummy class list without the 'id' parameter
      cachedList = [
        TimetableModel(
          courseCode: 'CSE-3111',
          courseName: 'Computer Architecture',
          instructor: 'Dr. Abera',
          room: 'Block 4, Lab 2',
          day: 'Monday',
          startTime: '08:30',
          endTime: '10:00',
          rotation: 'all',
        ),
        TimetableModel(
          courseCode: 'CSE-3142',
          courseName: 'Computer Networks',
          instructor: 'Ato Kemal',
          room: 'Room 204',
          day: 'Monday',
          startTime: '10:30',
          endTime: '12:00',
          rotation: 'all',
        ),
      ];
      state = state.copyWith(courses: cachedList, isOffline: true, isLoading: false);
    }
    // Completely skip live Firestore network fetches to avoid compilation/runtime crashes
    /*
    try {
      final snapshot = await _firestore.collection('timetable').get();
      ...
    } catch (e) { ... }
    */
  }

  void selectDay(String day) {
    state = state.copyWith(selectedDay: day);
  }

  void setRotation(String rot) {
    state = state.copyWith(activeRotation: rot);
  }

  // Get courses filtered by selected day and rotation (odd/even)
  List<TimetableModel> getFilteredCourses() {
    return state.courses.where((course) {
      final dayMatches = course.day.toLowerCase() == state.selectedDay.toLowerCase();
      final rotationMatches = course.rotation == 'all' || 
                             state.activeRotation == 'all' || 
                             course.rotation == state.activeRotation;
      return dayMatches && rotationMatches;
    }).toList()
      ..sort((a, b) => a.startTime.compareTo(b.startTime));
  }
}

final timetableProvider = StateNotifierProvider<TimetableNotifier, TimetableState>((ref) {
  return TimetableNotifier();
});