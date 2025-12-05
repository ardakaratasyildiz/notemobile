import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList, Note} from '../types';
import {storageService} from '../utils/storage';
import {NoteCard} from '../components/NoteCard';

type SearchNavigationProp = StackNavigationProp<RootStackParamList>;

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Note[]>([]);
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);

  useEffect(() => {
    loadRecentNotes();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const loadRecentNotes = async () => {
    const notes = await storageService.getNotes();
    setRecentNotes(notes.slice(0, 5));
  };

  const performSearch = async (query: string) => {
    const results = await storageService.searchNotes(query);
    setSearchResults(results);
  };

  const handleNotePress = (note: Note) => {
    navigation.navigate('NoteDetail', {note});
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      {searchQuery ? (
        <>
          <Text style={styles.emptyStateIcon}>🔍</Text>
          <Text style={styles.emptyStateTitle}>Sonuç bulunamadı</Text>
          <Text style={styles.emptyStateText}>
            "{searchQuery}" için eşleşen not bulunamadı
          </Text>
        </>
      ) : (
        <>
          <Text style={styles.emptyStateIcon}>🔎</Text>
          <Text style={styles.emptyStateTitle}>Notlarınızda arayın</Text>
          <Text style={styles.emptyStateText}>
            Başlık, içerik veya etiketlere göre arama yapın
          </Text>
        </>
      )}
    </View>
  );

  const displayNotes = searchQuery ? searchResults : recentNotes;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ara</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Not ara..."
            placeholderTextColor="#ADB5BD"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!searchQuery && recentNotes.length > 0 && (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Son Notlar</Text>
        </View>
      )}

      {searchQuery && searchResults.length > 0 && (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {searchResults.length} sonuç bulundu
          </Text>
        </View>
      )}

      <FlatList
        data={displayNotes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <NoteCard
            note={item}
            onPress={() => handleNotePress(item)}
            onLongPress={() => {}}
          />
        )}
        contentContainerStyle={
          displayNotes.length === 0 ? styles.emptyContainer : styles.listContainer
        }
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212529',
  },
  searchContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#212529',
    paddingVertical: 12,
  },
  clearIcon: {
    fontSize: 20,
    color: '#ADB5BD',
    paddingHorizontal: 8,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6C757D',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listContainer: {
    paddingVertical: 8,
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
    fontSize: 80,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 24,
  },
});
