import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/staff_model.dart';

class StaffState {
  final List<StaffModel> staffList;
  final bool isLoading;
  final String searchQuery;
  final String selectedCategory; // 'All', 'Professors', 'Admin', 'Support'
  final List<String> favoriteIds;

  StaffState({
    required this.staffList,
    this.isLoading = false,
    this.searchQuery = '',
    this.selectedCategory = 'All',
    required this.favoriteIds,
  });

  StaffState copyWith({
    List<StaffModel>? staffList,
    bool? isLoading,
    String? searchQuery,
    String? selectedCategory,
    List<String>? favoriteIds,
  }) {
    return StaffState(
      staffList: staffList ?? this.staffList,
      isLoading: isLoading ?? this.isLoading,
      searchQuery: searchQuery ?? this.searchQuery,
      selectedCategory: selectedCategory ?? this.selectedCategory,
      favoriteIds: favoriteIds ?? this.favoriteIds,
    );
  }
}

class StaffNotifier extends StateNotifier<StaffState> {
  final _firestore = FirebaseFirestore.instance;
  final _favoritesBox = Hive.box('favoritesBox');

  StaffNotifier() : super(StaffState(staffList: [], isLoading: true, favoriteIds: [])) {
    _loadFavorites();
    fetchStaff();
  }

  void _loadFavorites() {
    final list = _favoritesBox.get('staffIds', defaultValue: <String>[]);
    state = state.copyWith(favoriteIds: List<String>.from(list));
  }

  Future<void> fetchStaff() async {
    state = state.copyWith(isLoading: true);
    try {
      final snapshot = await _firestore.collection('staff').get();
      final list = snapshot.docs.map((doc) => StaffModel.fromMap(doc.data(), doc.id)).toList();
      state = state.copyWith(staffList: list, isLoading: false);
    } catch (e) {
      state = state.copyWith(isLoading: false);
    }
  }

  void updateSearch(String query) {
    state = state.copyWith(searchQuery: query);
  }

  void setCategory(String category) {
    state = state.copyWith(selectedCategory: category);
  }

  Future<void> toggleFavorite(String staffId) async {
    final currentFavorites = List<String>.from(state.favoriteIds);
    if (currentFavorites.contains(staffId)) {
      currentFavorites.remove(staffId);
    } else {
      currentFavorites.add(staffId);
    }
    await _favoritesBox.put('staffIds', currentFavorites);
    state = state.copyWith(favoriteIds: currentFavorites);
  }

  List<StaffModel> getFilteredStaff() {
    return state.staffList.where((member) {
      final matchesSearch = member.name.toLowerCase().contains(state.searchQuery.toLowerCase()) ||
                            member.department.toLowerCase().contains(state.searchQuery.toLowerCase()) ||
                            member.office.toLowerCase().contains(state.searchQuery.toLowerCase());
      
      final matchesCategory;
      if (state.selectedCategory == 'All') {
        matchesCategory = true;
      } else if (state.selectedCategory == 'Professors') {
        matchesCategory = member.position.toLowerCase().contains('prof') || member.position.toLowerCase().contains('lecturer');
      } else if (state.selectedCategory == 'Admin') {
        matchesCategory = member.position.toLowerCase().contains('admin') || member.position.toLowerCase().contains('dean') || member.position.toLowerCase().contains('registrar');
      } else {
        matchesCategory = member.position.toLowerCase().contains('support') || member.position.toLowerCase().contains('assistant') || member.position.toLowerCase().contains('tech');
      }

      return matchesSearch && matchesCategory;
    }).toList();
  }
}

final staffProvider = StateNotifierProvider<StaffNotifier, StaffState>((ref) {
  return StaffNotifier();
});
