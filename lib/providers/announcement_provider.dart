import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/announcement_model.dart';

class AnnouncementState {
  final List<AnnouncementModel> items;
  final bool isLoading;
  final String? errorMessage;
  final String filterPriority;
  final String filterDepartment;
  final String searchQuery;

  AnnouncementState({
    required this.items,
    this.isLoading = false,
    this.errorMessage,
    this.filterPriority = 'All',
    this.filterDepartment = 'All',
    this.searchQuery = '',
  });

  AnnouncementState copyWith({
    List<AnnouncementModel>? items,
    bool? isLoading,
    String? errorMessage,
    String? filterPriority,
    String? filterDepartment,
    String? searchQuery,
  }) {
    return AnnouncementState(
      items: items ?? this.items,
      isLoading: isLoading ?? this.isLoading,
      errorMessage: errorMessage,
      filterPriority: filterPriority ?? this.filterPriority,
      filterDepartment: filterDepartment ?? this.filterDepartment,
      searchQuery: searchQuery ?? this.searchQuery,
    );
  }
}

class AnnouncementNotifier extends StateNotifier<AnnouncementState> {
  // FIRESTORE DISABLED TEMPORARILY FOR LOCAL TESTING
  // final _firestore = FirebaseFirestore.instance;

  AnnouncementNotifier() : super(AnnouncementState(items: [], isLoading: true)) {
    fetchAnnouncements();
  }

  Future<void> fetchAnnouncements() async {
    state = state.copyWith(isLoading: true);
    try {
      await Future.delayed(const Duration(milliseconds: 100));

      final List<AnnouncementModel> mockList = <AnnouncementModel>[
        AnnouncementModel(
          id: 'mock_ann_1',
          title: 'Welcome to CampusNexus',
          content: 'The application frontend is fully initialized and working in local offline mode!',
          priority: 'Normal',
          department: 'Computer Science',
          readBy: const [], 
          timestamp: DateTime.now(), // Fixed: Added required parameter
        ),
        AnnouncementModel(
          id: 'mock_ann_2',
          title: 'Urgent: Room Change for Networks Class',
          content: 'The Computer Networks lecture today has been moved to Block 4, Lab 3.',
          priority: 'Urgent',
          department: 'Computer Science',
          readBy: const [],
          timestamp: DateTime.now(), // Fixed: Added required parameter
        ),
      ];

      state = state.copyWith(items: mockList, isLoading: false);
    } catch (e) {
      state = state.copyWith(items: <AnnouncementModel>[], isLoading: false, errorMessage: e.toString());
    }
  }

  int getUnreadCount(String email) {
    return state.items.where((item) => !item.readBy.contains(email)).length;
  }

  void markAsRead(String id, String email) {
    // Fixed: Added explicit generic type mapping to prevent List<dynamic> assignment error
    final List<AnnouncementModel> updatedItems = state.items.map<AnnouncementModel>((item) {
      if (item.id == id && !item.readBy.contains(email)) {
        return AnnouncementModel(
          id: item.id,
          title: item.title,
          content: item.content,
          priority: item.priority,
          department: item.department,
          readBy: [...item.readBy, email],
          timestamp: item.timestamp, // Fixed: Forwarded the required parameter
        );
      }
      return item;
    }).toList();
    
    state = state.copyWith(items: updatedItems);
  }

  void updateSearch(String query) {
    state = state.copyWith(searchQuery: query);
  }

  void updatePriorityFilter(String priority) {
    state = state.copyWith(filterPriority: priority);
  }

  void updateDepartmentFilter(String dept) {
    state = state.copyWith(filterDepartment: dept);
  }

  List<AnnouncementModel> getFilteredAnnouncements() {
    return state.items.where((item) {
      final matchesSearch = item.title.toLowerCase().contains(state.searchQuery.toLowerCase()) ||
                            item.content.toLowerCase().contains(state.searchQuery.toLowerCase());
      
      final matchesPriority = state.filterPriority == 'All' || 
                              item.priority.toLowerCase() == state.filterPriority.toLowerCase();
      
      final matchesDept = state.filterDepartment == 'All' || 
                          item.department.toLowerCase() == state.filterDepartment.toLowerCase();

      return matchesSearch && matchesPriority && matchesDept;
    }).toList();
  }
}

final announcementProvider = StateNotifierProvider<AnnouncementNotifier, AnnouncementState>((ref) {
  return AnnouncementNotifier();
});