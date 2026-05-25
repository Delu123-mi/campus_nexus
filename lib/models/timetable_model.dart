class TimetableModel {
  final String courseCode;
  final String courseName;
  final String instructor;
  final String room;
  final String day; // 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
  final String startTime; // e.g. "09:00"
  final String endTime; // e.g. "11:00"
  final String rotation; // 'odd', 'even', or 'all'

  TimetableModel({
    required this.courseCode,
    required this.courseName,
    required this.instructor,
    required this.room,
    required this.day,
    required this.startTime,
    required this.endTime,
    required this.rotation,
  });

  factory TimetableModel.fromMap(Map<String, dynamic> map) {
    return TimetableModel(
      courseCode: map['courseCode'] ?? '',
      courseName: map['courseName'] ?? '',
      instructor: map['instructor'] ?? '',
      room: map['room'] ?? '',
      day: map['day'] ?? 'Monday',
      startTime: map['startTime'] ?? '08:00',
      endTime: map['endTime'] ?? '09:00',
      rotation: map['rotation'] ?? 'all',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'courseCode': courseCode,
      'courseName': courseName,
      'instructor': instructor,
      'room': room,
      'day': day,
      'startTime': startTime,
      'endTime': endTime,
      'rotation': rotation,
    };
  }
}
