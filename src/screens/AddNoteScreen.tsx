import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList, Note} from '../types';
import {storageService} from '../utils/storage';
import {linkUtils, generateId} from '../utils/helpers';

type AddNoteNavigationProp = StackNavigationProp<RootStackParamList, 'AddNote'>;
type AddNoteRouteProp = RouteProp<RootStackParamList, 'AddNote'>;

export const AddNoteScreen: React.FC = () => {
  const navigation = useNavigation<AddNoteNavigationProp>();
  const route = useRoute<AddNoteRouteProp>();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [detectedUrl, setDetectedUrl] = useState<string | null>(null);
  const [linkPreview, setLinkPreview] = useState<any>(null);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    const url = linkUtils.extractUrl(content);
    setDetectedUrl(url);

    if (url && url !== detectedUrl) {
      fetchPreview(url);
    }
  }, [content]);

  const loadCategories = async () => {
    const cats = await storageService.getCategories();
    setCategories(cats);
  };

  const fetchPreview = async (url: string) => {
    setIsLoadingPreview(true);
    try {
      const preview = await linkUtils.fetchLinkPreview(url);
      setLinkPreview(preview);
      if (preview && !title) {
        setTitle(preview.title);
      }
    } catch (error) {
      console.error('Error fetching preview:', error);
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Hata', 'Lütfen en az başlık veya içerik girin');
      return;
    }

    const note: Note = {
      id: route.params?.noteId || generateId(),
      title: title.trim(),
      content: content.trim(),
      type: detectedUrl ? 'link' : 'text',
      url: detectedUrl || undefined,
      linkPreview: linkPreview || undefined,
      category: category.trim() || undefined,
      tags: tags
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0),
      createdAt: new Date(),
      updatedAt: new Date(),
      isPinned: false,
    };

    try {
      await storageService.saveNote(note);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Hata', 'Not kaydedilirken bir hata oluştu');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButton}>İptal</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Yeni Not</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveButton}>Kaydet</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
        {isLoadingPreview && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#007AFF" />
            <Text style={styles.loadingText}>Link önizleme yükleniyor...</Text>
          </View>
        )}

        {linkPreview && detectedUrl && (
          <View style={styles.linkPreviewCard}>
            {linkPreview.image ? (
              <Image
                source={{uri: linkPreview.image}}
                style={styles.previewImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.previewImagePlaceholder}>
                <Text style={styles.previewImagePlaceholderText}>🔗</Text>
              </View>
            )}
            <View style={styles.previewInfo}>
              <Text style={styles.previewDomain}>{linkPreview.domain}</Text>
              <Text style={styles.previewTitle} numberOfLines={2}>
                {linkPreview.title}
              </Text>
            </View>
          </View>
        )}

        <TextInput
          style={styles.titleInput}
          placeholder="Başlık"
          placeholderTextColor="#999"
          value={title}
          onChangeText={setTitle}
          multiline
        />

        <TextInput
          style={styles.contentInput}
          placeholder="Not veya link ekleyin...

YouTube, Instagram, Twitter linklerini buraya yapıştırabilirsiniz. Link otomatik olarak algılanacak ve önizleme gösterilecektir."
          placeholderTextColor="#999"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.divider} />

        <View style={styles.metadataSection}>
          <Text style={styles.sectionLabel}>Kategori</Text>
          <TextInput
            style={styles.metadataInput}
            placeholder="Örn: İş, Kişisel, Fikirler"
            placeholderTextColor="#999"
            value={category}
            onChangeText={setCategory}
          />

          {categories.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categorySuggestions}>
              {categories.map((cat, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.categorySuggestion}
                  onPress={() => setCategory(cat)}>
                  <Text style={styles.categorySuggestionText}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        <View style={styles.metadataSection}>
          <Text style={styles.sectionLabel}>Etiketler</Text>
          <TextInput
            style={styles.metadataInput}
            placeholder="Virgülle ayırın: video, önemli, izlenecek"
            placeholderTextColor="#999"
            value={tags}
            onChangeText={setTags}
          />
        </View>

        {detectedUrl && (
          <View style={styles.urlInfo}>
            <Text style={styles.urlInfoText}>✅ Link algılandı</Text>
            <Text style={styles.urlText} numberOfLines={1}>
              {detectedUrl}
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    paddingTop: Platform.OS === 'ios' ? 60 : 16,
  },
  cancelButton: {
    fontSize: 17,
    color: '#6F767E',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1A1D1F',
  },
  saveButton: {
    fontSize: 17,
    color: '#4C6FFF',
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    backgroundColor: '#F8FAFC',
    margin: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  loadingText: {
    marginLeft: 14,
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  linkPreviewCard: {
    margin: 20,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  previewImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E9ECEF',
  },
  previewImagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImagePlaceholderText: {
    fontSize: 64,
  },
  previewInfo: {
    padding: 12,
  },
  previewDomain: {
    fontSize: 12,
    color: '#6C757D',
    fontWeight: '600',
    marginBottom: 4,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  titleInput: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1D1F',
    paddingHorizontal: 20,
    paddingVertical: 20,
    minHeight: 70,
    lineHeight: 34,
  },
  contentInput: {
    fontSize: 17,
    color: '#272D37',
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 220,
    lineHeight: 28,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F4F8',
    marginHorizontal: 20,
    marginVertical: 20,
  },
  metadataSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  metadataInput: {
    fontSize: 16,
    color: '#1A1D1F',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  categorySuggestions: {
    marginTop: 12,
  },
  categorySuggestion: {
    backgroundColor: '#F0F4FF',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#D4DBFF',
  },
  categorySuggestionText: {
    fontSize: 14,
    color: '#4C6FFF',
    fontWeight: '700',
  },
  urlInfo: {
    backgroundColor: '#ECFDF5',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  urlInfoText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#059669',
    marginBottom: 6,
  },
  urlText: {
    fontSize: 13,
    color: '#047857',
    fontWeight: '500',
  },
});
