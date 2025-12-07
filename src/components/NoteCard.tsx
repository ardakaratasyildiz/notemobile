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
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F4F8',
  },
  pinnedCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#FF6B9D',
    backgroundColor: '#FFFBFE',
  },
  pinBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 1,
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 6,
  },
  pinIcon: {
    fontSize: 18,
  },
  linkPreview: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  previewImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E2E8F0',
  },
  previewImagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImagePlaceholderText: {
    fontSize: 56,
  },
  linkInfo: {
    padding: 16,
  },
  linkDomain: {
    fontSize: 13,
    color: '#4C6FFF',
    fontWeight: '700',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  linkTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 6,
    lineHeight: 24,
  },
  linkDescription: {
    fontSize: 14,
    color: '#6F767E',
    lineHeight: 22,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 10,
    lineHeight: 26,
  },
  content: {
    fontSize: 15,
    color: '#272D37',
    lineHeight: 24,
    marginBottom: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F4F8',
  },
  date: {
    fontSize: 13,
    color: '#9AA4B2',
    fontWeight: '500',
  },
  categoryBadge: {
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 13,
    color: '#4C6FFF',
    fontWeight: '700',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  tag: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tagText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  moreTagsText: {
    fontSize: 12,
    color: '#9AA4B2',
    paddingVertical: 6,
    fontWeight: '600',
  },
});
