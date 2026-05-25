import 'package:flutter/material.dart';
import '../models/staff_model.dart';
import 'package:url_launcher/url_launcher.dart';

class StaffDetailsScreen extends StatelessWidget {
  final StaffModel staff;

  const StaffDetailsScreen({super.key, required this.staff});

  void _callStaff() async {
    final Uri url = Uri.parse('tel:${staff.phone}');
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  void _emailStaff() async {
    final Uri url = Uri.parse('mailto:${staff.email}');
    if (await canLaunchUrl(url)) {
      await launchUrl(url);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(staff.name),
        backgroundColor: const Color(0xFF1E3A8A),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            const SizedBox(height: 16),
            CircleAvatar(
              radius: 50,
              backgroundColor: Colors.blueGrey[100],
              child: const Icon(Icons.person, size: 60, color: Colors.blueGrey),
            ),
            const SizedBox(height: 16),
            Text(
              staff.name,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            Text(
              staff.position,
              style: TextStyle(fontSize: 14, color: Colors.grey[600], fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              decoration: BoxDecoration(
                color: const Color(0xFF1E3A8A).withOpacity(0.08),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Text(
                staff.department,
                style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Color(0xFF1E3A8A)),
              ),
            ),
            const Divider(height: 32),
            _buildContactRow(Icons.email, 'Email Address', staff.email, _emailStaff),
            const Divider(),
            _buildContactRow(Icons.phone, 'Phone Number', staff.phone, _callStaff),
            const Divider(),
            _buildInfoRow(Icons.location_on, 'Office Location', staff.office),
            const Divider(),
            _buildInfoRow(Icons.access_time_filled, 'Office Hours', staff.officeHours),
            const SizedBox(height: 40),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                ElevatedButton.icon(
                  onPressed: _emailStaff,
                  icon: const Icon(Icons.email),
                  label: const Text('Email'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1E3A8A),
                    foregroundColor: Colors.white,
                  ),
                ),
                ElevatedButton.icon(
                  onPressed: _callStaff,
                  icon: const Icon(Icons.phone),
                  label: const Text('Call'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.indigo,
                    foregroundColor: Colors.white,
                  ),
                ),
              ],
            )
          ],
        ),
      ),
    );
  }

  Widget _buildContactRow(IconData icon, String label, String value, VoidCallback onTap) {
    return ListTile(
      dense: true,
      leading: Icon(icon, color: Colors.grey[600]),
      title: Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      subtitle: Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.black87)),
      trailing: const Icon(Icons.launch, size: 16, color: Colors.grey),
      onTap: onTap,
    );
  }

  Widget _buildInfoRow(IconData icon, String label, String value) {
    return ListTile(
      dense: true,
      leading: Icon(icon, color: Colors.grey[600]),
      title: Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      subtitle: Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.black87)),
    );
  }
}
