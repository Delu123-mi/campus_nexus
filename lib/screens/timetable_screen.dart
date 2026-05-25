import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/timetable_provider.dart';

class TimetableScreen extends ConsumerWidget {
  const TimetableScreen({super.key});

  final List<String> weekdays = const ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  Color _getDeptColor(String courseCode) {
    if (courseCode.startsWith('CS') || courseCode.startsWith('SWE')) {
      return Colors.blue[600]!;
    } else if (courseCode.startsWith('ENG') || courseCode.startsWith('ECE')) {
      return Colors.green[600]!;
    } else if (courseCode.startsWith('BUS') || courseCode.startsWith('MGT')) {
      // Management/Business
      return Colors.purple[600]!;
    } else {
      return Colors.indigo[600]!;
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(timetableProvider);
    final notifier = ref.read(timetableProvider.notifier);
    final filteredCourses = notifier.getFilteredCourses();

    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        title: const Text(
          'Weekly Timetable',
          style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white),
        ),
        backgroundColor: const Color(0xFF1E3A8A),
        actions: [
          if (state.isOffline)
            const Padding(
              padding: EdgeInsets.only(right: 16.0),
              child: Row(
                children: [
                  Icon(Icons.cloud_off, color: Colors.white70, size: 16),
                  SizedBox(width: 4),
                  Text('Offline Mode', style: TextStyle(color: Colors.white70, fontSize: 12)),
                ],
              ),
            ),
        ],
      ),
      body: Column(
        children: [
          // Odd / Even Rotations Filter
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            color: Colors.grey[50],
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text(
                  'Week Rotation:',
                  style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13),
                ),
                Row(
                  children: [
                    _buildRotationChip(ref, 'All', state.activeRotation),
                    const SizedBox(width: 6),
                    _buildRotationChip(ref, 'Odd', state.activeRotation),
                    const SizedBox(width: 6),
                    _buildRotationChip(ref, 'Even', state.activeRotation),
                  ],
                ),
              ],
            ),
          ),

          // Days Tab bar (Monday - Friday)
          Container(
            height: 60,
            decoration: BoxDecoration(
              border: Border(bottom: BorderSide(color: Colors.grey[200]!)),
            ),
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              itemCount: weekdays.length,
              itemBuilder: (context, index) {
                final day = weekdays[index];
                final isSelected = day == state.selectedDay;
                return GestureDetector(
                  onTap: () => notifier.selectDay(day),
                  child: Container(
                    width: MediaQuery.of(context).size.width / 5,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      border: isSelected
                          ? const Border(
                              bottom: BorderSide(color: Color(0xFF1E3A8A), width: 3),
                            )
                          : null,
                    ),
                    child: Text(
                      day.substring(0, 3).toUpperCase(),
                      style: TextStyle(
                        fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                        color: isSelected ? const Color(0xFF1E3A8A) : Colors.grey[600],
                        fontSize: 14,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),

          // Class Slots List
          Expanded(
            child: state.isLoading
                ? const Center(child: CircularProgressIndicator())
                : filteredCourses.isEmpty
                    ? _buildEmptyState()
                    : ListView.builder(
                        padding: const EdgeInsets.all(16),
                        itemCount: filteredCourses.length,
                        itemBuilder: (context, index) {
                          final course = filteredCourses[index];
                          final blockColor = _getDeptColor(course.courseCode);
                          return Container(
                            margin: const EdgeInsets.only(bottom: 12),
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: Colors.grey[200]!),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withOpacity(0.01),
                                  blurRadius: 5,
                                  offset: const Offset(0, 2),
                                )
                              ],
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                // Time block
                                Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      course.startTime,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.bold,
                                        fontSize: 15,
                                        color: Colors.black87,
                                      ),
                                    ),
                                    const SizedBox(height: 15),
                                    Text(
                                      course.endTime,
                                      style: TextStyle(
                                        fontSize: 12,
                                        color: Colors.grey[500],
                                      ),
                                    ),
                                  ],
                                ),
                                const SizedBox(width: 16),
                                // Color Line
                                Container(
                                  width: 4,
                                  height: 54,
                                  decoration: BoxDecoration(
                                    color: blockColor,
                                    borderRadius: BorderRadius.circular(4),
                                  ),
                                ),
                                const SizedBox(width: 16),
                                // Course Details
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        course.courseName,
                                        style: const TextStyle(
                                          fontWeight: FontWeight.bold,
                                          fontSize: 16,
                                          color: Colors.black,
                                        ),
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        'Code: ${course.courseCode} | Room: ${course.room}',
                                        style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        'Instructor: ${course.instructor}',
                                        style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                                      ),
                                    ],
                                  ),
                                ),
                                if (course.rotation != 'all')
                                  Chip(
                                    label: Text(
                                      '${course.rotation.toUpperCase()} WEEK',
                                      style: const TextStyle(fontSize: 9, color: Colors.white),
                                    ),
                                    backgroundColor: Colors.blueGrey,
                                    padding: EdgeInsets.zero,
                                    visualDensity: VisualDensity.compact,
                                  ),
                              ],
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
    );
  }

  Widget _buildRotationChip(WidgetRef ref, String label, String active) {
    final isSelected = active.toLowerCase() == label.toLowerCase();
    return ChoiceChip(
      label: Text(label),
      selected: isSelected,
      onSelected: (val) {
        if (val) {
          ref.read(timetableProvider.notifier).setRotation(label.toLowerCase());
        }
      },
      selectedColor: const Color(0xFF1E3A8A),
      labelStyle: TextStyle(color: isSelected ? Colors.white : Colors.black87),
    );
  }

  Widget _buildEmptyState() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.calendar_today, size: 60, color: Colors.grey[300]),
          const SizedBox(height: 16),
          const Text(
            'No Lecture / Lab sessions',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 4),
          Text(
            'Enjoy your break!',
            style: TextStyle(color: Colors.grey[500]),
          ),
        ],
      ),
    );
  }
}
extension on ChoiceChip {
  Color? get textColor => null; // simple mock workaround
}
