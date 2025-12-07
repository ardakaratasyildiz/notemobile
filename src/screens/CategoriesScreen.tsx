import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList, Note} from '../types';
import {storageService} from '../utils/storage';

type CategoriesNavigationProp = StackNavigationProp<RootStackParamList>;

interface CategoryItem {
  name: string;
  count: number;
  icon: string;
}

export const CategoriesScreen: React.FC = () => {
  const navigation = useNavigation<CategoriesNavigationProp>();
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [uncategorizedCount, setUncategorizedCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      loadCategories();
    }, []),
  );

  const loadCategories = async () => {
    const allNotes = await storageService.getNotes();
    const cats = await storageService.getCategories();

    const categoryItems: CategoryItem[] = cats.map(cat => ({
      name: cat,
      count: allNotes.filter(note => note.category === cat).length,
      icon: getCategoryIcon(cat),
    }));

    const uncategorized = allNotes.filter(note => !note.category).length;

    setCategories(categoryItems.sort((a, b) => b.count - a.count));
    setUncategorizedCount(uncategorized);
  };

  const getCategoryIcon = (category: string): string => {
    const lower = category.toLowerCase();
    if (lower.includes('iş') || lower.includes('work')) return '💼';
    if (lower.includes('kişisel') || lower.includes('personal')) return '👤';
    if (lower.includes('fikir') || lower.includes('idea')) return '💡';
    if (lower.includes('önemli') || lower.includes('important')) return '⭐';
    if (lower.includes('video')) return '🎬';
    if (lower.includes('okuma') || lower.includes('read')) return '📚';
    if (lower.includes('alışveriş') || lower.includes('shopping')) return '🛒';
    if (lower.includes('seyahat') || lower.includes('travel')) return '✈️';
    if (lower.includes('yemek') || lower.includes('food')) return '🍽️';
    return '📁';
  };

  const handleCategoryPress = async (categoryName: string) => {
    // Navigate to filtered view (implement this later)
    const notes = await storageService.getNotesByCategory(categoryName);
    // For now, just navigate to home
    navigation.navigate('MainTabs');
  };

  const renderCategoryCard = ({item}: {item: CategoryItem}) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(item.name)}
      activeOpacity={0.7}>
      <View style={styles.categoryIconContainer}>
        <Text style={styles.categoryIcon}>{item.icon}</Text>
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.count} not</Text>
      </View>
      <Text style={styles.categoryArrow}>›</Text>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>📂</Text>
      <Text style={styles.emptyStateTitle}>Henüz kategori yok</Text>
      <Text style={styles.emptyStateText}>
        Notlarınızı kategorilere ayırarak düzenli tutun
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kategoriler</Text>
      </View>

      {uncategorizedCount > 0 && (
        <TouchableOpacity
          style={styles.uncategorizedCard}
          onPress={() => navigation.navigate('MainTabs')}
          activeOpacity={0.7}>
          <View style={styles.categoryIconContainer}>
            <Text style={styles.categoryIcon}>📝</Text>
          </View>
          <View style={styles.categoryInfo}>
            <Text style={styles.categoryName}>Kategorisiz</Text>
            <Text style={styles.categoryCount}>{uncategorizedCount} not</Text>
          </View>
          <Text style={styles.categoryArrow}>›</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={categories}
        keyExtractor={item => item.name}
        renderItem={renderCategoryCard}
        contentContainerStyle={
          categories.length === 0 ? styles.emptyContainer : styles.listContainer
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
  listContainer: {
    paddingVertical: 16,
  },
  uncategorizedCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#FF6B9D',
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F4F8',
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  categoryIcon: {
    fontSize: 28,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1A1D1F',
    marginBottom: 6,
  },
  categoryCount: {
    fontSize: 14,
    color: '#6F767E',
    fontWeight: '600',
  },
  categoryArrow: {
    fontSize: 28,
    color: '#9AA4B2',
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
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
});
