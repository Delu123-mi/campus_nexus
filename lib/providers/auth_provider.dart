import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/user_model.dart';

class AuthState {
  final UserModel? user;
  final bool isLoading;
  final String? errorMessage;
  final bool isGuest;

  AuthState({
    this.user,
    this.isLoading = false,
    this.errorMessage,
    this.isGuest = false,
  });

  AuthState copyWith({
    UserModel? user,
    bool? isLoading,
    String? errorMessage,
    bool? isGuest,
  }) {
    return AuthState(
      user: user ?? this.user,
      isLoading: isLoading ?? this.isLoading,
      errorMessage: errorMessage, 
      isGuest: isGuest ?? this.isGuest,
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  // FIREBASE DISABLED TEMPORARILY FOR LOCAL TESTING
  // final FirebaseAuth _auth = FirebaseAuth.instance;
  // final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  AuthNotifier() : super(AuthState(isLoading: true)) {
    _checkCurrentUser();
  }

  void _checkCurrentUser() async {
    try {
      // Simulate a brief network delay so the app transitions smoothly
      await Future.delayed(const Duration(milliseconds: 100));

      // Mocking a logged-in Third-Year Computer Science Student
      final mockStudent = UserModel(
        uid: 'mock_student_123',
        name: 'CSE Student',
        email: 'student@campus.edu',
        role: 'student',
        studentOrStaffId: 'STU10823',
        department: 'Computer Science',
        year: 'Year 3',
      );

      // Force state to be logged in with the mock data
      state = AuthState(user: mockStudent);
    } catch (e) {
      state = AuthState(errorMessage: e.toString());
    }
  }

  Future<void> loginWithEmail(String email, String password) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      await Future.delayed(const Duration(milliseconds: 500));
      
      final isStaff = email.contains('staff');
      final userModel = UserModel(
        uid: 'mock_user_999',
        name: email.split('@')[0].toUpperCase(),
        email: email,
        role: isStaff ? 'staff' : 'student',
        studentOrStaffId: isStaff ? 'STF4029' : 'STU20482',
        department: 'Computer Science',
        year: isStaff ? null : 'Year 3',
      );
      
      state = AuthState(user: userModel);
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: "An error occurred: $e");
    }
  }

  void loginAsGuest() {
    state = AuthState(
      user: UserModel(
        uid: 'guest_uid',
        name: 'Guest User',
        email: 'guest@campus.edu',
        role: 'guest',
        studentOrStaffId: 'GUEST',
        department: 'Visitor',
      ),
      isGuest: true,
    );
  }

  Future<void> logout() async {
    state = state.copyWith(isLoading: true);
    await Future.delayed(const Duration(milliseconds: 300));
    state = AuthState(); // Logs user out back to empty state
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier();
});