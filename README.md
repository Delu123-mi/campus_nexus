# CampusNexus - Smart Campus Companion (Flutter Mobile App)

CampusNexus is a complete, real-world, cross-platform mobile application developed in Flutter designed to bridge the communication gaps between university students and faculties. It offers direct and clean workflows for accessing academic timetables, urgent real-time alerts/announcements, offline maps, staff contact lists, and dark mode configuration.

---

## 📱 Core Architecture & Platforms
*   **Framework**: Flutter (Pure Dart implementation)
*   **Platforms Enabled**: Android (Kotlin/Material 3 Layouts) and iOS (Swift/Cupertino)
*   **State Management**: `flutter_riverpod` (Riverpod 2.x Architecture)
*   **Offline Cache Storage**: `hive` (Fast local key-value databases for timetables and personal bookmarks)
*   **Real-time & Cloud Services**: Firebase Core, Firestore Database, FCM (Cloud Messaging push notifications)

---

## 🚀 Step-by-Step Setup Instructions

### Prerequisite Checklist
1.  **Flutter SDK**: Ensure you have Flutter version `3.19.x` or later installed. Verify using:
    ```bash
    flutter doctor
    ```
2.  **Java & Android SDK**: Android Studio & Gradle are required to compile for Android devices.
3.  **CocoaPods (iOS only)**: Required for cocoapod native dependencies management on macOS devices.

---

### Phase 1: Firebase Project Integration
CampusNexus relies on Firebase for Authentication, FireStore, and Messaging. To set it up:

#### 1. Command-line Configuration (Recommended)
Configure Firebase with the Flutter Fire CLI. Run the following commands in the project root:
```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Activate Flutterfire CLI
dart pub global activate flutterfire_cli

# Configure applications configurations dynamically
flutterfire configure
```
This automatically provisions Google Services JSONs and generates `lib/firebase_options.dart`.

#### 2. Local Emulator Setup (Alternative)
For testing locally without paying cloud usage, configure Firebase Emulators in the source code:
```dart
// Inside main.dart or after Firebase.initializeApp():
if (kDebugMode) {
  FirebaseFirestore.instance.useFirestoreEmulator('localhost', 8080);
  FirebaseAuth.instance.useEmulator('http://localhost:9099');
}
```

---

### Phase 2: Seeding Initial Sample Data
Create the following collection structures in Cloud Firestore for complete test compatibility:

#### 📂 Collection: `users`
*   **Document ID**: [Authenticated User UID]
*   **Fields**:
    ```json
    {
      "name": "Jane Doe",
      "email": "student1@campus.edu",
      "role": "student",
      "studentOrStaffId": "STU10823",
      "department": "Computer Science",
      "year": "Year 3",
      "photoUrl": null
    }
    ```

#### 📂 Collection: `announcements`
*   **Document ID**: [Generated UID]
*   **Fields**:
    ```json
    {
      "title": "Faculty of CS Research Symposium Rescheduled",
      "content": "The annual software engineering and AI summit has been moved to June 15th due to scheduling conflicts.",
      "priority": "Urgent",
      "department": "Computer Science",
      "timestamp": "2026-05-24T12:00:00Z",
      "readBy": ["student1@campus.edu"]
    }
    ```

#### 📂 Collection: `timetable`
*   **Document ID**: [Generated UID]
*   **Fields**:
    ```json
    {
      "courseCode": "CS302",
      "courseName": "Advanced Operating Systems Networks",
      "instructor": "Dr. Sarah Jenkins",
      "room": "Block A-204",
      "day": "Monday",
      "startTime": "09:00",
      "endTime": "11:00",
      "rotation": "all"
    }
    ```

#### 📂 Collection: `staff`
*   **Document ID**: [Generated UID]
*   **Fields**:
    ```json
    {
      "name": "Prof. Alan Turing",
      "position": "Research Professor",
      "department": "Computer Science",
      "email": "turing@campus.edu",
      "phone": "+15550186",
      "office": "Room A-302",
      "officeHours": "Mon/Wed 2 PM - 4 PM"
    }
    ```

---

### Phase 3: Launching the App
Run these commands in the workspace terminal:

1.  **Retrieve Dependencies**:
    ```bash
    flutter pub get
    ```
2.  **Generate Local Data Generators Code** (Required for Hive boxes):
    ```bash
    flutter pub run build_runner build --delete-conflicting-outputs
    ```
3.  **Run Dev Build**:
    ```bash
    # Run on default connected emulator or device
    flutter run
    ```

---

## 🛠️ Testing Core Workflows & Scenarios
1.  **Authentication Mode Check**: Enter `student1@campus.edu` (student role) or `staff1@campus.edu` (staff role) to preview customized dash metrics. Switch to Guest Mode from bottom link to browse maps/directories as a visitor.
2.  **Offline State Check**: Toggle Airplane Mode on your emulator/device. Navigate to the **Timetable** tab—it dynamically serves cached schedules seamlessly using Hive.
3.  **Real-Time Map Search**: Navigate to the **Campus Map** tab. Tap any building marker (like Centennial Library) to slide up detailed information drawer, offices list, and facility chips.
