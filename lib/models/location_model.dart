class LocationModel {
  final String name;
  final String type; // e.g., 'Academic', 'Administrative', 'Library', 'Dining'
  final double latitude;
  final double longitude;
  final String description;
  final List<String> offices;
  final List<String> facilities;

  LocationModel({
    required this.name,
    required this.type,
    required this.latitude,
    required this.longitude,
    required this.description,
    required this.offices,
    required this.facilities,
  });

  factory LocationModel.fromMap(Map<String, dynamic> map) {
    return LocationModel(
      name: map['name'] ?? '',
      type: map['type'] ?? 'Academic',
      latitude: (map['latitude'] as num?)?.toDouble() ?? 0.0,
      longitude: (map['longitude'] as num?)?.toDouble() ?? 0.0,
      description: map['description'] ?? '',
      offices: List<String>.from(map['offices'] ?? []),
      facilities: List<String>.from(map['facilities'] ?? []),
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'name': name,
      'type': type,
      'latitude': latitude,
      'longitude': longitude,
      'description': description,
      'offices': offices,
      'facilities': facilities,
    };
  }
}
