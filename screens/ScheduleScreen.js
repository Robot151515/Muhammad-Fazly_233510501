import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { schedules } from '../data/data';
import { Ionicons } from '@expo/vector-icons';

export default function ScheduleScreen() {
  const renderItem = ({ item, index, section }) => {
    const isLast = index === section.data.length - 1;
    return (
      <View style={styles.card}>
        <View style={styles.timeColumn}>
          <Text style={styles.timeStart}>{item.time.split(' - ')[0]}</Text>
          <View style={[styles.timeLine, isLast && styles.timeLineHidden]} />
          {!isLast && <View style={styles.timeDot} />}
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.courseName}>{item.courseName}</Text>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Ionicons name="time-outline" size={14} color="#718096" />
              <Text style={styles.detailText}>{item.time}</Text>
            </View>
            <View style={styles.detailDivider} />
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={14} color="#718096" />
              <Text style={styles.detailText}>{item.room}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeaderContainer}>
      <View style={styles.sectionHeaderPill}>
        <Text style={styles.sectionHeaderTitle}>{title}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={schedules}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100, // Space for floating tab bar
  },
  sectionHeaderContainer: {
    backgroundColor: '#FAFAFA',
    paddingVertical: 12,
    alignItems: 'flex-start',
  },
  sectionHeaderPill: {
    backgroundColor: '#2D3748',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#2D3748',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timeColumn: {
    width: 60,
    alignItems: 'center',
    marginRight: 12,
  },
  timeStart: {
    fontSize: 14,
    fontWeight: '900',
    color: '#4A5568',
    backgroundColor: '#EDF2F7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  timeLine: {
    flex: 1,
    width: 2,
    backgroundColor: '#E2E8F0',
    marginVertical: 4,
  },
  timeLineHidden: {
    backgroundColor: 'transparent',
  },
  timeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E0',
    position: 'absolute',
    bottom: -8,
  },
  cardContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#CBD5E0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 3,
  },
  courseName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 10,
    borderRadius: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#718096',
    fontWeight: '700',
  },
  detailDivider: {
    width: 1,
    height: 12,
    backgroundColor: '#CBD5E0',
    marginHorizontal: 12,
  }
});
