import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/announcement_provider.dart';
import '../providers/auth_provider.dart';
import 'package:intl/intl.dart';

class AnnouncementsScreen extends ConsumerWidget {
  const AnnouncementsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(announcementProvider);
    final notifier = ref.read(announcementProvider.notifier);
    final user = ref.watch(authProvider).user;
    
    final announcements = notifier.getFilteredAnnouncements();

    return Scaffold(
      backgroundColor: Colors.grey[50],
      appBar: AppBar(
        title: const Text(
          'Announcements',
          style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white),
        ),
        backgroundColor: const Color(0xFF1E3A8A),
      ),
      body: Column(
        children: [
          // Search & Filters panel
          Container(
            padding: const EdgeInsets.all(12),
            color: Colors.white,
            child: Column(
              children: [
                // Search field
                TextField(
                  onChanged: notifier.updateSearch,
                  decoration: InputDecoration(
                    hintText: 'Search title or content...',
                    prefixIcon: const Icon(Icons.search),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(8),
                      borderSide: BorderSide(color: Colors.grey[300]!),
                    ),
                    contentPadding: const EdgeInsets.symmetric(vertical: 0),
                  ),
                ),
                const SizedBox(height: 10),
                // Filter chips for Department & Priority
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      _buildFilterChip(ref, 'Priority', 'All', state.filterPriority, (val) => notifier.updatePriorityFilter(val)),
                      const SizedBox(width: 6),
                      _buildFilterChip(ref, 'Priority', 'Urgent', state.filterPriority, (val) => notifier.updatePriorityFilter(val)),
                      const SizedBox(width: 6),
                      _buildFilterChip(ref, 'Priority', 'Normal', state.filterPriority, (val) => notifier.updatePriorityFilter(val)),
                      const SizedBox(width: 12),
                      const VerticalDivider(width: 2, thickness: 1),
                      const SizedBox(width: 12),
                      _buildFilterChip(ref, 'Dept', 'All', state.filterDepartment, (val) => notifier.updateDepartmentFilter(val)),
                      const SizedBox(width: 6),
                      _buildFilterChip(ref, 'Dept', 'Computer Science', state.filterDepartment, (val) => notifier.updateDepartmentFilter(val)),
                      const SizedBox(width: 6),
                      _buildFilterChip(ref, 'Dept', 'Engineering', state.filterDepartment, (val) => notifier.updateDepartmentFilter(val)),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Message items list
          Expanded(
            child: state.isLoading
                ? const Center(child: CircularProgressIndicator())
                : announcements.isEmpty
                    ? _buildEmptyState()
                    : ListView.builder(
                        padding: const EdgeInsets.only(top: 8, bottom: 24),
                        itemCount: announcements.length,
                        itemBuilder: (context, index) {
                          final item = announcements[index];
                          final isRead = user != null && item.readBy.contains(user.email);
                          final isUrgent = item.priority.toLowerCase() == 'urgent';

                          return Card(
                            margin: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                            color: isRead ? Colors.white : const Color(0xFFF0F7FF),
                            elevation: isRead ? 0 : 2,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                              side: BorderSide(color: isRead ? Colors.grey[200]! : Colors.blue[100]!),
                            ),
                            child: InkWell(
                              onTap: () {
                                if (user != null) {
                                  notifier.markAsRead(item.id, user.email);
                                }
                                _showAnnouncementDetails(context, item);
                              },
                              borderRadius: BorderRadius.circular(10),
                              child: Padding(
                                padding: const EdgeInsets.all(14.0),
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    // Header: Dept & Priority Indicator & Timestamp
                                    Row(
                                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                      children: [
                                        Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                          decoration: BoxDecoration(
                                            color: isUrgent ? Colors.red[50] : Colors.amber[50],
                                            borderRadius: BorderRadius.circular(4),
                                          ),
                                          child: Text(
                                            isUrgent ? '🔴 URGENT' : '🟡 NORMAL',
                                            style: TextStyle(
                                              fontSize: 10,
                                              fontWeight: FontWeight.bold,
                                              color: isUrgent ? Colors.red[700] : Colors.amber[800],
                                            ),
                                          ),
                                        ),
                                        Text(
                                          DateFormat('MMM dd, hh:mm a').format(item.timestamp),
                                          style: TextStyle(fontSize: 11, color: Colors.grey[500]),
                                        ),
                                      ],
                                    ),
                                    const SizedBox(height: 8),

                                    // Title
                                    Text(
                                      item.title,
                                      style: TextStyle(
                                        fontSize: 15,
                                        fontWeight: isRead ? FontWeight.w500 : FontWeight.bold,
                                        color: isRead ? Colors.grey[800] : const Color(0xFF0F172A),
                                      ),
                                    ),
                                    const SizedBox(height: 4),

                                    // Snippet (content preview)
                                    Text(
                                      item.content,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: TextStyle(
                                        fontSize: 13,
                                        color: Colors.grey[600],
                                        height: 1.3,
                                      ),
                                    ),
                                    const SizedBox(height: 8),

                                    // Footer
                                    Row(
                                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                      children: [
                                        Text(
                                          'Dept: ${item.department}',
                                          style: const TextStyle(fontSize: 11, color: Colors.blueGrey),
                                        ),
                                        if (!isRead)
                                          const Row(
                                            children: [
                                              Icon(Icons.mark_email_unread_outlined, size: 14, color: Colors.blue),
                                              SizedBox(width: 4),
                                              Text(
                                                'New',
                                                style: TextStyle(fontSize: 11, color: Colors.blue, fontWeight: FontWeight.bold),
                                              ),
                                            ],
                                          )
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
    );
  }

  Widget _buildFilterChip(WidgetRef ref, String category, String label, String activeValue, Function(String) onSelected) {
    final isSelected = activeValue.toLowerCase() == label.toLowerCase();
    return InputChip(
      label: Text(label),
      selected: isSelected,
      onSelected: (val) => onSelected(label),
      selectedColor: const Color(0xFF1E3A8A).withOpacity(0.15),
      labelStyle: TextStyle(
        fontSize: 11,
        fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
        color: isSelected ? const Color(0xFF1E3A8A) : Colors.black87,
      ),
    );
  }

  Widget _buildEmptyState() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.notifications_off_outlined, size: 60, color: Colors.grey[300]),
          const SizedBox(height: 16),
          const Text(
            'All caught up!',
            style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 4),
          Text(
            'No announcements match your filter details',
            style: TextStyle(color: Colors.grey[500]),
          ),
        ],
      ),
    );
  }

  void _showAnnouncementDetails(BuildContext context, dynamic item) {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) {
        final isUrgent = item.priority.toLowerCase() == 'urgent';
        return Container(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Chip(
                    label: Text(item.priority.toUpperCase()),
                    backgroundColor: isUrgent ? Colors.red[50] : Colors.amber[50],
                    labelStyle: TextStyle(
                      color: isUrgent ? Colors.red[700] : Colors.amber[800],
                      fontWeight: FontWeight.bold,
                      fontSize: 11,
                    ),
                  ),
                  Text(
                    DateFormat('MMM dd, hh:mm a').format(item.timestamp),
                    style: const TextStyle(fontSize: 12, color: Colors.grey),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              Text(
                item.title,
                style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 6),
              Text(
                'Department: ${item.department}',
                style: const TextStyle(fontSize: 12, color: Colors.blueGrey, fontWeight: FontWeight.w500),
              ),
              const Divider(height: 24),
              Expanded(
                child: SingleChildScrollView(
                  child: Text(
                    item.content,
                    style: const TextStyle(fontSize: 14, height: 1.5, color: Colors.black87),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: () => Navigator.pop(context),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1E3A8A),
                    foregroundColor: Colors.white,
                  ),
                  child: const Text('Close'),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
