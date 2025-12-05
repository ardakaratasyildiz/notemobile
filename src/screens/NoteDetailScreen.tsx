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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
            <Text style={styles.headerButtonIcon}>↗️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={handleDelete}>
            <Text style={styles.headerButtonIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        {note.isPinned && (
          <View style={styles.pinnedBadge}>
            <Text style={styles.pinnedIcon}>📌</Text>
            <Text style={styles.pinnedText}>Sabitlenmiş</Text>
          </View>
        )}

        {note.title && <Text style={styles.title}>{note.title}</Text>}

        <View style={styles.metadata}>
          <Text style={styles.date}>{formatDate(note.createdAt)}</Text>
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
              <Text style={styles.linkLabel}>Link</Text>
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
            <Text style={styles.sectionLabel}>Etiketler</Text>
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
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    paddingTop: Platform.OS === 'ios' ? 56 : 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 36,
    color: '#007AFF',
    fontWeight: '300',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  headerButtonIcon: {
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  pinnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  pinnedIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  pinnedText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 12,
    lineHeight: 36,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  date: {
    fontSize: 14,
    color: '#6C757D',
  },
  categoryBadge: {
    backgroundColor: '#E7F5FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#1971C2',
    fontWeight: '600',
  },
  linkCard: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  linkHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  linkIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  linkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  linkUrl: {
    fontSize: 15,
    color: '#007AFF',
    marginBottom: 8,
  },
  linkAction: {
    fontSize: 13,
    color: '#6C757D',
    fontWeight: '500',
  },
  contentSection: {
    marginBottom: 24,
  },
  contentText: {
    fontSize: 17,
    color: '#212529',
    lineHeight: 28,
  },
  tagsSection: {
    marginTop: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6C757D',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DEE2E6',
  },
  tagText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
});
