import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { meetings } from '../data/data';
import { Ionicons } from '@expo/vector-icons';

export default function MeetingListScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.dateBox}>
        <Text style={styles.meetingNumText}>Pertemuan</Text>
        <Text style={styles.meetingValText}>{item.meetingNumber}</Text>
      </View>
      <View style={styles.infoBox}>
        <View style={styles.coursePill}>
          <Text style={styles.courseName}>{item.courseName}</Text>
        </View>
        <Text style={styles.topic}>{item.topic}</Text>
        <View style={styles.dateRow}>
          <Ionicons name="calendar" size={14} color="#A0AEC0" />
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
      </View>
    </View>
  );

  const keyExtractor = (item) => item.id;

  const ItemSeparatorComponent = () => <View style={styles.separator} />;

  const ListHeaderComponent = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Agenda Pertemuan</Text>
      <View style={styles.headerBadge}>
        <Text style={styles.headerBadgeText}>{meetings.length} Total</Text>
      </View>
    </View>
  );

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="planet-outline" size={60} color="#E2E8F0" />
      <Text style={styles.emptyText}>Belum ada agenda pertemuan</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={meetings}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ItemSeparatorComponent={ItemSeparatorComponent}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#2D3748',
    letterSpacing: -1,
  },
  headerBadge: {
    backgroundColor: '#EDF2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  headerBadgeText: {
    color: '#4A5568',
    fontWeight: '800',
    fontSize: 12,
  },
  separator: {
    height: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    shadowColor: '#CBD5E0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  dateBox: {
    width: 75,
    backgroundColor: '#FF6B6B',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    marginRight: 16,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  meetingNumText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFE5E5',
    textTransform: 'uppercase',
    marginBottom: 2,
    textAlign: 'center',
  },
  meetingValText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  infoBox: {
    flex: 1,
    justifyContent: 'center',
  },
  coursePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDF2F7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  courseName: {
    fontSize: 12,
    fontWeight: '800',
    color: '#4A5568',
  },
  topic: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 10,
    lineHeight: 22,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#718096',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#A0AEC0',
    fontWeight: '700',
  }
});
