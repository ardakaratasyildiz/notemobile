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
      <View style={styles.searchSection}>
        <Text style={styles.headerTitle}>Ara</Text>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Not ara..."
            placeholderTextColor="#9AA4B2"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!searchQuery && recentNotes.length > 0 && (
        <View style={styles.resultInfo}>
          <Text style={styles.resultInfoText}>Son Notlar</Text>
        </View>
      )}

      {searchQuery && searchResults.length > 0 && (
        <View style={styles.resultInfo}>
          <Text style={styles.resultInfoText}>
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
          displayNotes.length === 0 ? {flex: 1} : styles.listContainer
        }
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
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
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 18,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  searchIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: '#1A1D1F',
    paddingVertical: 14,
    fontWeight: '500',
  },
  clearButton: {
    padding: 6,
  },
  clearIcon: {
    fontSize: 20,
    color: '#9AA4B2',
  },
  resultInfo: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F0F4FF',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D4DBFF',
  },
  resultInfoText: {
    fontSize: 15,
    color: '#4C6FFF',
    fontWeight: '700',
  },
  listContainer: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateIcon: {
    fontSize: 86,
    marginBottom: 24,
    opacity: 0.8,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6F767E',
    textAlign: 'center',
    lineHeight: 26,
  },
});
