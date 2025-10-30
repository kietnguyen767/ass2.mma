// screens/ProductDetailScreen.tsx
import { ProductImage } from '@/components/product/ProductImage';
import { useCart } from '@/context/CartContext';
import { Product } from '@/services/api';
import { COLORS, FONT_SIZES, SPACING } from '@/utils/constants';
import { formatPrice, formatRating } from '@/utils/formatPrice';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export function ProductDetailScreen() {
  // ✅ Lấy dữ liệu product từ params (expo-router)
  const params = useLocalSearchParams();
  const product: Product | null = params.product
    ? JSON.parse(params.product as string)
    : null;

  const { addToCart, isInCart } = useCart();

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    Alert.alert('✅ Added to cart', `${product.title} has been added!`, [
      { text: 'Continue Shopping', style: 'cancel' },
      { text: 'View Cart', onPress: () => router.push('/cart') },
    ]);
  };

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Product not found 😢</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ProductImage uri={product.image} style={styles.image} />

        <View style={styles.content}>
          {/* Category + trạng thái trong giỏ */}
          <View style={styles.categoryContainer}>
            <Text style={styles.category}>{product.category}</Text>
            {isInCart(product.id) && (
              <View style={styles.inCartBadge}>
                <Text style={styles.inCartText}>In Cart ✓</Text>
              </View>
            )}
          </View>

          {/* Tiêu đề */}
          <Text style={styles.title}>{product.title}</Text>

          {/* ⭐ Rating (kiểm tra null tránh lỗi “rate of undefined”) */}
          {product.rating && (
            <View style={styles.ratingContainer}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.rating}>
                {formatRating(product.rating.rate)}
              </Text>
              <Text style={styles.ratingCount}>
                ({product.rating.count} reviews)
              </Text>
            </View>
          )}

          {/* Giá */}
          <Text style={styles.price}>{formatPrice(product.price)}</Text>

          <View style={styles.divider} />

          {/* Mô tả */}
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Footer thêm vào giỏ */}
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.footerPrice}>{formatPrice(product.price)}</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToCart}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>
            {isInCart(product.id) ? 'Add More' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollView: { flex: 1 },
  image: { width: '100%', height: 400 },
  content: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: SPACING.lg,
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  category: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  inCartBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  inCartText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  star: { fontSize: 20, marginRight: SPACING.xs },
  rating: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SPACING.xs,
  },
  ratingCount: { fontSize: FONT_SIZES.md, color: COLORS.textLight },
  price: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.lg,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    lineHeight: 24,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  priceContainer: { flex: 1 },
  priceLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  footerPrice: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    marginLeft: SPACING.md,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  errorText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  backText: { color: COLORS.primary, fontSize: FONT_SIZES.md },
});
