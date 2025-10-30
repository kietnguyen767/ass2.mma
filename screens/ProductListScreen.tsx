import { router } from 'expo-router';
import React from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { CartBadge } from '../components/cart/CartBadge';
import { EmptyView } from '../components/common/EmptyView';
import { ErrorView } from '../components/common/ErrorView';
import { Loader } from '../components/common/Loader';
import { SearchBar } from '../components/common/SearchBar';
import { ProductCard } from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import { useSearch } from '../hooks/useSearch';
import { Product } from '../services/api';
import { CATEGORIES, COLORS, FONT_SIZES, SPACING } from '../utils/constants';

export const ProductListScreen: React.FC = () => {
  const { products, loading, error, hasMore, loadMore, refresh } = useProducts();
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, filteredProducts } =
    useSearch(products);

  const { addToCart, getCartCount } = useCart();

  const handleProductPress = (product: Product) => {
    router.push({
      pathname: '/product-detail',
      params: { product: JSON.stringify(product) },
    });
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    Alert.alert('🛒 Success', `${product.title} added to cart!`);
  };

  const renderFooter = () => {
    if (!hasMore) return null;
    return (
      <View style={styles.footerLoader}>
        <Loader size="small" message="" />
      </View>
    );
  };

  if (loading && products.length === 0) {
    return <Loader message="Loading products..." />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={refresh} />;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ Shop</Text>

        <TouchableOpacity style={styles.cartButton} onPress={() => router.push('/cart')}>
          <Text style={styles.cartIcon}>🛒</Text>
          <CartBadge count={getCartCount()} />
        </TouchableOpacity>
      </View>

      {/* SearchBar */}
      <View style={styles.searchWrapper}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSearch={setSearchQuery}
          placeholder="Search products..."
        />
      </View>

      {/* Categories - Gọn gàng hơn */}
      <View style={styles.categoriesSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category && styles.categoryChipTextActive,
                ]}
              >
                {category === 'all' ? 'All' : category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product List - Vertical với spacing đều */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productItemWrapper}>
            <ProductCard
              product={item}
              onPress={() => handleProductPress(item)}
              onAddToCart={() => handleAddToCart(item)}
            />
          </View>
        )}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <EmptyView message="No products found" emoji="🔍" />
          </View>
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshing={loading}
        onRefresh={refresh}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

/* 🎨 Styles - Cải thiện layout */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  cartButton: {
    padding: SPACING.sm,
    position: 'relative',
  },
  cartIcon: {
    fontSize: 28,
  },

  searchWrapper: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
  },

  // Categories - Thiết kế mới gọn gàng hơn
  categoriesSection: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  categoriesContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    marginRight: SPACING.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    minWidth: 70,
    alignItems: 'center',
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: COLORS.white,
    fontWeight: '700',
  },

  // Product List - Layout dọc gọn gàng
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
  },
  productItemWrapper: {
    marginBottom: SPACING.md,
    width: '100%',
  },
  emptyContainer: {
    marginTop: SPACING.xl,
  },
  footerLoader: {
    paddingVertical: SPACING.xl,
    alignItems: 'center',
  },
});