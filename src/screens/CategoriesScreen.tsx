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
  listContainer: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  uncategorizedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DEE2E6',
    borderStyle: 'dashed',
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 14,
    color: '#6C757D',
  },
  categoryArrow: {
    fontSize: 28,
    color: '#DEE2E6',
    fontWeight: '300',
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
