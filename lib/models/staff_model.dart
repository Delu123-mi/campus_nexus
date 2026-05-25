class StaffModel {
  final String id;
  final String name;
  final String position; // 'Professor', 'Admin', 'Support'
  final String department;
  final String email;
  final String phone;
  final String office;
  final String officeHours;
  final String? photoUrl;

  StaffModel({
    required this.id,
    required this.name,
    required this.position,
    required this.department,
    required this.email,
    required this.phone,
    required this.office,
    required this.officeHours,
    this.photoUrl,
  });

  factory StaffModel.fromMap(Map<String, dynamic> map, String id) {
    return StaffModel(
      id: id,
      name: map['name'] ?? '',
      position: map['position'] ?? 'Professor',
      department: map['department'] ?? '',
      email: map['email'] ?? '',
      phone: map['phone'] ?? '',
      office: map['office'] ?? '',
      officeHours: map['officeHours'] ?? '',
      photoUrl: map['photoUrl'],
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'name': name,
      'position': position,
      'department': department,
      'email': email,
      'phone': phone,
      'office': office,
      'officeHours': officeHours,
      'photoUrl': photoUrl,
    };
  }
}
