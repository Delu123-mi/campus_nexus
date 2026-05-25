class UserModel {
  final String uid;
  final String name;
  final String email;
  final String role; // 'student' or 'staff' or 'guest'
  final String studentOrStaffId;
  final String department;
  final String? year; // e.g. 'Year 3' or null for staff
  final String? photoUrl;

  UserModel({
    required this.uid,
    required this.name,
    required this.email,
    required this.role,
    required this.studentOrStaffId,
    required this.department,
    this.year,
    this.photoUrl,
  });

  factory UserModel.fromMap(Map<String, dynamic> map, String uid) {
    return UserModel(
      uid: uid,
      name: map['name'] ?? 'User',
      email: map['email'] ?? '',
      role: map['role'] ?? 'student',
      studentOrStaffId: map['studentOrStaffId'] ?? map['studentId'] ?? map['staffId'] ?? '',
      department: map['department'] ?? 'General',
      year: map['year'],
      photoUrl: map['photoUrl'],
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'name': name,
      'email': email,
      'role': role,
      'studentOrStaffId': studentOrStaffId,
      'department': department,
      'year': year,
      'photoUrl': photoUrl,
    };
  }
}
