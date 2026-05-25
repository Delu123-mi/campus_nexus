import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'screens/dashboard_screen.dart'; // Imported the dashboard directly
import 'providers/theme_provider.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize Hive safely
  await Hive.initFlutter();
  await Hive.openBox('timetableBox');
  await Hive.openBox('favoritesBox');
  await Hive.openBox('prefsBox');

  // COMPLETELY DISABLED FIREBASE FOR THIS TEST RUN
  /*
  try {
    await Firebase.initializeApp(
      options: DefaultFirebaseOptions.currentPlatform,
    );
  } catch (e) {
    debugPrint("Firebase error: $e");
  }
  */

  runApp(
    const ProviderScope(
      child: CampusNexusApp(),
    ),
  );
}

class CampusNexusApp extends ConsumerWidget {
  const CampusNexusApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final isDarkMode = ref.watch(darkModeProvider);

    return MaterialApp(
      title: 'CampusNexus',
      debugShowCheckedModeBanner: false,
      themeMode: isDarkMode ? ThemeMode.dark : ThemeMode.light,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1E3A8A), // Campus Indigo
          brightness: Brightness.light,
        ),
        fontFamily: 'Inter',
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1E3A8A), // Campus Indigo
          brightness: Brightness.dark,
        ),
        fontFamily: 'Inter',
      ),
      home: const DashboardScreen(), // Bypassed SplashScreen to avoid the crash loop
    );
  }
}