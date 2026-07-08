import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { courses } from '../data/data';
import { Ionicons } from '@expo/vector-icons';

export default function CourseSummaryScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Mata Kuliah Anda</Text>
        <Text style={styles.subtitle}>Semester Ganjil 2025</Text>
      </View>
      
      <View style={styles.listContainer}>
        {courses.map((course, index) => {
          // Dynamic colors based on index for a more beautiful look
          const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#D4A5A5'];
          const accentColor = colors[index % colors.length];

          return (
            <View key={course.id} style={styles.card}>
              <View style={[styles.cardBorder, { backgroundColor: accentColor }]} />
              
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <View style={[styles.iconContainer, { backgroundColor: accentColor + '20' }]}>
                    <Ionicons name="journal" size={24} color={accentColor} />
                  </View>
                  <View style={styles.headerText}>
                    <Text style={styles.courseName}>{course.name}</Text>
                    <Text style={styles.courseId}>{course.id}</Text>
                  </View>
                  <View style={[styles.sksBadge, { backgroundColor: accentColor }]}>
                    <Text style={styles.sksText}>{course.sks} SKS</Text>
                  </View>
                </View>
                
                <View style={styles.cardFooter}>
                  <View style={styles.lecturerRow}>
                    <View style={[styles.lecturerAvatar, { backgroundColor: accentColor + '30' }]}>
                      <Ionicons name="person" size={12} color={accentColor} />
                    </View>
                    <Text style={styles.lecturer}>{course.lecturer}</Text>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
      {/* Extra padding for floating tab bar */}
      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 28,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#2D3748',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    fontWeight: '600',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  listContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    flexDirection: 'row',
    shadowColor: '#CBD5E0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
    overflow: 'hidden',
  },
  cardBorder: {
    width: 6,
    height: '100%',
  },
  cardContent: {
    flex: 1,
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  courseName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 4,
  },
  courseId: {
    fontSize: 14,
    color: '#A0AEC0',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  sksBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  sksText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  cardFooter: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginTop: 4,
  },
  lecturerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lecturerAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  lecturer: {
    fontSize: 14,
    color: '#4A5568',
    fontWeight: '700',
  }
});
