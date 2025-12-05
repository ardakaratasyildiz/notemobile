import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import {Note} from '../types';
import {formatDate, linkUtils} from '../utils/helpers';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onLongPress: () => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onPress,
  onLongPress,
}) => {
  const handleLinkPress = () => {
    if (note.url) {
      Linking.openURL(note.url);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, note.isPinned && styles.pinnedCard]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}>
      {note.isPinned && (
        <View style={styles.pinBadge}>
          <Text style={styles.pinIcon}>📌</Text>
        </View>
      )}

      {note.type === 'link' && note.linkPreview && (
        <View style={styles.linkPreview}>
          {note.linkPreview.image ? (
            <Image
              source={{uri: note.linkPreview.image}}
              style={styles.previewImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.previewImagePlaceholder}>
              <Text style={styles.previewImagePlaceholderText}>🔗</Text>
            </View>
          )}
          <View style={styles.linkInfo}>
            <Text style={styles.linkDomain} numberOfLines={1}>
              {linkUtils.getPlatformName(note.url || '') || note.linkPreview.domain}
            </Text>
            <Text style={styles.linkTitle} numberOfLines={2}>
              {note.linkPreview.title}
            </Text>
            {note.linkPreview.description ? (
              <Text style={styles.linkDescription} numberOfLines={2}>
                {note.linkPreview.description}
              </Text>
            ) : null}
          </View>
        </View>
      )}

      {note.title ? (
        <Text style={styles.title} numberOfLines={2}>
          {note.title}
        </Text>
      ) : null}

      {note.content ? (
        <Text style={styles.content} numberOfLines={note.type === 'link' ? 2 : 4}>
          {note.content}
        </Text>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.date}>{formatDate(note.createdAt)}</Text>
        {note.category && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{note.category}</Text>
          </View>
        )}
      </View>

      {note.tags && note.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {note.tags.slice(0, 3).map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
          {note.tags.length > 3 && (
            <Text style={styles.moreTagsText}>+{note.tags.length - 3}</Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  pinnedCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  pinBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
  },
  pinIcon: {
    fontSize: 16,
  },
  linkPreview: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F8F9FA',
  },
  previewImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#E9ECEF',
  },
  previewImagePlaceholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImagePlaceholderText: {
    fontSize: 48,
  },
  linkInfo: {
    padding: 12,
  },
  linkDomain: {
    fontSize: 12,
    color: '#6C757D',
    fontWeight: '600',
    marginBottom: 4,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  linkDescription: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  content: {
    fontSize: 15,
    color: '#495057',
    lineHeight: 22,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  date: {
    fontSize: 12,
    color: '#ADB5BD',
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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 6,
  },
  tag: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    color: '#495057',
    fontWeight: '500',
  },
  moreTagsText: {
    fontSize: 11,
    color: '#6C757D',
    paddingVertical: 4,
  },
});
