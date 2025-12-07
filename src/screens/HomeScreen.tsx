import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  Platform,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList, Note} from '../types';
import {storageService} from '../utils/storage';
import {NoteCard} from '../components/NoteCard';

type HomeNavigationProp = StackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  const [notes, setNotes] = useState<Note[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, []),
  );

  const loadNotes = async () => {
    try {
      const loadedNotes = await storageService.getNotes();
      const sortedNotes = loadedNotes.sort((a, b) => {
        if (a.isPinned !== b.isPinned) {
          return a.isPinned ? -1 : 1;
        }
        return b.createdAt.getTime() - a.createdAt.getTime();
      });
      setNotes(sortedNotes);
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  };

  const handleNotePress = (note: Note) => {
    navigation.navigate('NoteDetail', {note});
  };

  const handleNoteLongPress = (note: Note) => {
    Alert.alert('Not İşlemleri', 'Ne yapmak istersiniz?', [
      {
        text: note.isPinned ? 'Sabitlemeyi Kaldır' : 'Sabitle',
        onPress: async () => {
          await storageService.togglePin(note.id);
          loadNotes();
        },
      },
      {
        text: 'Sil',
        onPress: () => {
          Alert.alert(
            'Notu Sil',
            'Bu notu silmek istediğinizden emin misiniz?',
            [
              {text: 'İptal', style: 'cancel'},
              {
                text: 'Sil',
                style: 'destructive',
                onPress: async () => {
                  await storageService.deleteNote(note.id);
                  loadNotes();
                },
              },
            ],
          );
        },
        style: 'destructive',
      },
      {text: 'İptal', style: 'cancel'},
    ]);
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📝</Text>
      <Text style={styles.emptyStateTitle}>Henüz not yok</Text>
      <Text style={styles.emptyStateText}>
        Hızlıca not almak veya link kaydetmek için + butonuna basın
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notlarım</Text>
        <View style={styles.headerStats}>
          <Text style={styles.headerStatsText}>{notes.length} not</Text>
        </View>
      </View>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <NoteCard
            note={item}
            onPress={() => handleNotePress(item)}
            onLongPress={() => handleNoteLongPress(item)}
          />
        )}
        contentContainerStyle={
          notes.length === 0 ? styles.emptyContainer : styles.listContainer
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyState}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddNote', {})}
        activeOpacity={0.8}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 24,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1D1F',
    letterSpacing: -0.5,
  },
  headerStats: {
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  headerStatsText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4C6FFF',
  },
  listContainer: {
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    fontSize: 96,
    marginBottom: 24,
    opacity: 0.8,
  },
  emptyStateTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6F767E',
    textAlign: 'center',
    lineHeight: 26,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4C6FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4C6FFF',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  fabIcon: {
    fontSize: 36,
    color: '#FFFFFF',
    fontWeight: '400',
  },
});
