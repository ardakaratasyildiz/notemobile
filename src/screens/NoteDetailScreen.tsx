import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
  Share,
} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../types';
import {formatDate} from '../utils/helpers';
import {storageService} from '../utils/storage';

type NoteDetailNavigationProp = StackNavigationProp<
  RootStackParamList,
  'NoteDetail'
>;
type NoteDetailRouteProp = RouteProp<RootStackParamList, 'NoteDetail'>;

export const NoteDetailScreen: React.FC = () => {
  const navigation = useNavigation<NoteDetailNavigationProp>();
  const route = useRoute<NoteDetailRouteProp>();
  const {note} = route.params;

  const handleDelete = () => {
    Alert.alert('Notu Sil', 'Bu notu silmek istediğinizden emin misiniz?', [
      {text: 'İptal', style: 'cancel'},
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          await storageService.deleteNote(note.id);
          navigation.goBack();
        },
      },
    ]);
  };

  const handleShare = async () => {
    try {
      let message = note.title ? `${note.title}\n\n` : '';
      message += note.content;
      if (note.url) {
        message += `\n\n${note.url}`;
      }

      await Share.share({
        message: message,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleOpenLink = () => {
    if (note.url) {
      Linking.openURL(note.url);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleShare}>
            <Text style={styles.headerIcon}>↗️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete}>
            <Text style={styles.headerIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollContent}>
        {note.isPinned && (
          <View style={styles.pinnedBadge}>
            <Text style={styles.pinnedIcon}>📌</Text>
            <Text style={styles.pinnedText}>Sabitlenmiş</Text>
          </View>
        )}

        {note.title && <Text style={styles.title}>{note.title}</Text>}

        <View style={styles.metadata}>
          <Text style={styles.dateText}>{formatDate(note.createdAt)}</Text>
          {note.category && (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{note.category}</Text>
            </View>
          )}
        </View>

        {note.type === 'link' && note.url && (
          <TouchableOpacity
            style={styles.linkCard}
            onPress={handleOpenLink}
            activeOpacity={0.7}>
            <View style={styles.linkHeader}>
              <Text style={styles.linkIcon}>🔗</Text>
              <Text style={styles.linkLabel}>LINK</Text>
            </View>
            <Text style={styles.linkUrl} numberOfLines={2}>
              {note.url}
            </Text>
            <Text style={styles.linkAction}>Açmak için tıklayın ›</Text>
          </TouchableOpacity>
        )}

        {note.content && (
          <View style={styles.contentSection}>
            <Text style={styles.contentText}>{note.content}</Text>
          </View>
        )}

        {note.tags && note.tags.length > 0 && (
          <View style={styles.tagsSection}>
            <Text style={styles.sectionLabel}>ETİKETLER</Text>
            <View style={styles.tagsContainer}>
              {note.tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 24,
    paddingBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  backButton: {
    fontSize: 32,
    color: '#6F767E',
    fontWeight: '300',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 20,
  },
  headerIcon: {
    fontSize: 24,
    color: '#1A1D1F',
  },
  scrollContent: {
    flex: 1,
    padding: 20,
  },
  pinnedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0F5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  pinnedIcon: {
    fontSize: 18,
  },
  pinnedText: {
    fontSize: 14,
    color: '#FF6B9D',
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1D1F',
    marginBottom: 16,
    lineHeight: 36,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F0F4F8',
    marginBottom: 20,
  },
  dateText: {
    fontSize: 14,
    color: '#6F767E',
    fontWeight: '500',
  },
  categoryBadge: {
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginLeft: 'auto',
  },
  categoryText: {
    fontSize: 14,
    color: '#4C6FFF',
    fontWeight: '700',
  },
  linkCard: {
    backgroundColor: '#F8FAFC',
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  linkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  linkIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  linkLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1A1D1F',
    letterSpacing: 1,
  },
  linkUrl: {
    fontSize: 15,
    color: '#4C6FFF',
    marginBottom: 10,
    fontWeight: '600',
  },
  linkAction: {
    fontSize: 14,
    color: '#6F767E',
    fontWeight: '600',
  },
  contentSection: {
    marginBottom: 20,
  },
  contentText: {
    fontSize: 17,
    color: '#272D37',
    lineHeight: 28,
  },
  tagsSection: {
    marginTop: 16,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1A1D1F',
    marginBottom: 12,
    letterSpacing: 1,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tagText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '600',
  },
});
