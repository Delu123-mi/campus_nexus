import 'package:flutter/material.dart';
import '../models/location_model.dart';
import 'staff_details_screen.dart';

class CampusMapScreen extends StatefulWidget {
  const CampusMapScreen({super.key});

  @override
  State<CampusMapScreen> createState() => _CampusMapScreenState();
}

class _CampusMapScreenState extends State<CampusMapScreen> {
  LocationModel? _selectedBuilding;
  final String _searchQuery = "";

  // Highly contextual, detailed campus locations data matching 5+ buildings requirement
  final List<LocationModel> buildings = [
    LocationModel(
      name: 'Nexus Engineering Block (Block A)',
      type: 'Academic',
      latitude: 51.5,
      longitude: -0.09,
      description: 'Primary facility for Computer Science, software Engineering laboratories, and Department Dean offices.',
      offices: ['A-101: Dean\'s Office (Dr. Sarah Jenkins)', 'A-204: Robotics & AI lab', 'A-302: Prof. Alan Turing Office'],
      facilities: ['Dean\'s Boardroom', 'Advanced GPU Cluster Laboratory', 'Student Lounge', 'Vending Machines'],
    ),
    LocationModel(
      name: 'Adron Administrative Center',
      type: 'Administrative',
      latitude: 51.505,
      longitude: -0.08,
      description: 'The administrative heart of the campus handling Admissions, Financial aid, and Human resources.',
      offices: ['Room 12: Admissions Office', 'Room 15: Registrar & Records (Clara Oswald)', 'Room 22: Student FinanceDesk'],
      facilities: ['Helpdesk Terminal', 'Self-service Academic kiosks', 'ATM Machine'],
    ),
    LocationModel(
      name: 'Centennial Library & Study Commons',
      type: 'Library',
      latitude: 51.51,
      longitude: -0.1,
      description: 'Six floors of learning resources, 24/7 study spaces, computers, and general academic support desks.',
      offices: ['Floor 2: IT Service Desk', 'Floor 1: Academic Writing & Math Hub', 'Floor 4: Archives Depository'],
      facilities: ['Silent Reading Halls', 'Group Study Booths', 'Nexus campus coffee block', 'Printing/Scanning Labs'],
    ),
    LocationModel(
      name: 'Quad Dining Hall & Student Hub',
      type: 'Dining',
      latitude: 51.498,
      longitude: -0.095,
      description: 'A vibrant social space combining food courts, campus bookstore, and the student union association workspace.',
      offices: ['Suite 201: Student Council (SGA)', 'Suite 204: Campus Newspaper office', 'Room A: Career Services Council'],
      facilities: ['Main cafeteria & buffet', 'Campus book store', 'Post Office & Parcel lockers'],
    ),
    LocationModel(
      name: 'Sports Dome & Innovation Arena',
      type: 'Recreational',
      latitude: 51.502,
      longitude: -0.11,
      description: 'Athletic complex equipped with Olympic pool, basketball court, indoor runners tracks, and fitness studios.',
      offices: ['D-102: Athletic Director Office', 'D-203: Campus Health & Medicine clinic'],
      facilities: ['Physiotherapy unit', 'Locker Rooms & showers', 'Juice Bar'],
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text(
          'Campus Map & Directory',
          style: TextStyle(fontWeight: FontWeight.bold, color: Colors.white),
        ),
        backgroundColor: const Color(0xFF1E3A8A),
      ),
      body: LayoutBuilder(
        builder: (context, constraints) {
          final isTablet = constraints.maxWidth > 600;
          
          Widget mapCanvas = _buildInteractiveMapMockup(constraints.maxWidth);
          Widget directoryPanel = _buildDirectoryPanel();

          if (isTablet) {
            // Horizontal Split layout on tablets
            return Row(
              children: [
                Expanded(flex: 3, child: mapCanvas),
                VerticalDivider(width: 1, color: Colors.grey[200]),
                Expanded(flex: 2, child: directoryPanel),
              ],
            );
          } else {
            // Stack-based bottomsheet layout on mobile phones
            return Column(
              children: [
                Expanded(child: mapCanvas),
                _selectedBuilding != null 
                  ? _buildSelectedBuildingDrawer()
                  : Container(
                      height: 140,
                      decoration: BoxDecoration(
                        color: Colors.white,
                        boxShadow: [
                          BoxShadow(color: Colors.black12, blurRadius: 4, offset: Offset(0, -2))
                        ]
                      ),
                      child: directoryPanel,
                    ),
              ],
            );
          }
        }
      ),
    );
  }

  // A visually rich Vector style map with tap-detection points
  Widget _buildInteractiveMapMockup(double width) {
    return Container(
      color: const Color(0xFFF1F5F9), // Safe slate gray backdrop
      child: Stack(
        children: [
          // Simulated Grid/Layout pathways of a beautiful university campus
          Positioned.fill(
            child: CustomPaint(
              painter: CampusGridPainter(),
            ),
          ),

          // Interconnecting Pathway details text overlay
          const Positioned(
            left: 20,
            top: 20,
            child: Text(
              "📍 Nexus Campus Quad Zone Main Layout",
              style: TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.blueGrey),
            ),
          ),

          // Building 1: Engineering (Top Left)
          _buildMapMarker(buildings[0], Icons.computer, Colors.indigo, 40, 100),

          // Building 2: Admin (Top Right)
         _buildMapMarker(buildings[1], Icons.admin_panel_settings, Colors.green, 240, 70),

          // Building 3: Library (Center Left)
          _buildMapMarker(buildings[2], Icons.menu_book, Colors.amber[800]!, 60, 260),

          // Building 4: Dining & Hub (Center Right)
          _buildMapMarker(buildings[3], Icons.restaurant, Colors.orange[700]!, 280, 220),

          // Building 5: Sports Dome (Bottom Center)
          _buildMapMarker(buildings[4], Icons.sports_basketball, Colors.purple, 170, 360),
        ],
      ),
    );
  }

  Widget _buildMapMarker(LocationModel building, IconData icon, Color color, double x, double y) {
    bool isSelected = _selectedBuilding?.name == building.name;

    return Positioned(
      left: x,
      top: y,
      child: GestureDetector(
        onTap: () {
          setState(() {
            _selectedBuilding = building;
          });
        },
        child: Column(
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: isSelected ? Colors.red : color,
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white, width: 2.5),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withOpacity(0.25),
                    blurRadius: 8,
                    offset: const Offset(0, 4),
                  )
                ],
              ),
              child: Icon(icon, color: Colors.white, size: 24),
            ),
            const SizedBox(height: 4),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(4),
                border: Border.all(color: Colors.grey[200]!),
              ),
              child: Text(
                building.name.split(' ')[0], // short name
                style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.black87),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDirectoryPanel() {
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                'Campus Directory',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
              if (_selectedBuilding != null)
                TextButton(
                  onPressed: () {
                    setState(() {
                      _selectedBuilding = null;
                    });
                  },
                  child: const Text('Reset Map'),
                ),
            ],
          ),
          const SizedBox(height: 8),
          Expanded(
            child: ListView.builder(
              itemCount: buildings.length,
              itemBuilder: (context, index) {
                final b = buildings[index];
                return ListTile(
                  dense: true,
                  leading: Icon(
                    b.type == 'Academic' ? Icons.school :
                    b.type == 'Administrative' ? Icons.badge :
                    b.type == 'Library' ? Icons.menu_book : Icons.store,
                    color: const Color(0xFF1E3A8A),
                  ),
                  title: Text(b.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                  subtitle: Text(b.type, style: const TextStyle(fontSize: 11)),
                  trailing: const Icon(Icons.arrow_forward_ios, size: 12),
                  onTap: () {
                    setState(() {
                      _selectedBuilding = b;
                    });
                  },
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSelectedBuildingDrawer() {
    final b = _selectedBuilding!;
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 10,
            offset: const Offset(0, -4),
          )
        ],
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      b.name,
                      style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                    ),
                    Text(
                      'Type: ${b.type}',
                      style: TextStyle(fontSize: 12, color: Colors.grey[600], fontWeight: FontWeight.w500),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: const Icon(Icons.close_rounded),
                onPressed: () {
                  setState(() {
                    _selectedBuilding = null;
                  });
                },
              )
            ],
          ),
          const SizedBox(height: 8),
          Text(b.description, style: const TextStyle(fontSize: 13, color: Colors.black87)),
          const Divider(height: 20),
          const Text(
            'Offices situated inside:',
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.blueGrey),
          ),
          const SizedBox(height: 4),
          ...b.offices.map((office) => Padding(
            padding: const EdgeInsets.symmetric(vertical: 2.0),
            child: Row(
              children: [
                const Icon(Icons.room_outlined, size: 14, color: Colors.grey),
                const SizedBox(width: 6),
                Text(office, style: const TextStyle(fontSize: 12)),
              ],
            ),
          )),
          const SizedBox(height: 12),
          const Text(
            'Facilities:',
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Colors.blueGrey),
          ),
          const SizedBox(height: 4),
          Wrap(
            spacing: 6,
            runSpacing: 4,
            children: b.facilities.map((fac) => Chip(
              label: Text(fac, style: const TextStyle(fontSize: 10)),
              backgroundColor: Colors.blueGrey[50],
              padding: EdgeInsets.zero,
              visualDensity: VisualDensity.compact,
            )).toList(),
          ),
        ],
      ),
    );
  }
}

// Custom campus map visual background painter (paths, walkways, lawns)
class CampusGridPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paintGrass = Paint()..color = const Color(0xFFE2E8F0); // Light walkway path grids
    final paintPaths = Paint()
      ..color = Colors.white
      ..strokeWidth = 12.0
      ..style = PaintingStyle.stroke;

    // Draw grid paths represent academic square
    canvas.drawRect(Rect.fromLTWH(0, 0, size.width, size.height), paintGrass);

    // Grid path lines
    canvas.drawLine(const Offset(30, 150), Offset(size.width - 30, 150), paintPaths);
    canvas.drawLine(const Offset(30, 300), Offset(size.width - 30, 300), paintPaths);
    canvas.drawLine(Offset(100, 30), Offset(100, size.height - 30), paintPaths);
    canvas.drawLine(Offset(250, 30), Offset(250, size.height - 30), paintPaths);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
