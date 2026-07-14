import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { productId } = route.params as { productId: number };
  const [product, setProduct] = useState<any | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const loadDetail = async () => {
      try {
        setStatus('loading');
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        const data = await response.json();
        setProduct(data);
        setStatus('success');
      } catch (error) {
        setStatus('error');
      }
    };
    loadDetail();
  }, [productId]);

  const { addToCart } = useCart();

  if (status === 'loading') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  if (status === 'error' || !product) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Unable to load product details.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <View style={styles.infoCard}>
        <Text style={styles.category}>{product.category.replace('-', ' ')}</Text>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>Rp {Math.round(product.price * 15000)}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <View style={styles.attributeRow}>
          <View style={styles.attributeBox}>
            <Text style={styles.attributeLabel}>Brand</Text>
            <Text style={styles.attributeValue}>{product.brand}</Text>
          </View>
          <View style={styles.attributeBox}>
            <Text style={styles.attributeLabel}>Stock</Text>
            <Text style={styles.attributeValue}>{product.stock}</Text>
          </View>
        </View>
      </View>
      <View style={{ padding: 16 }}>
        <TouchableOpacity style={{ backgroundColor: '#0f172a', padding: 14, borderRadius: 16, alignItems: 'center' }} onPress={() => addToCart({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail })}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Tambah ke Keranjang</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    color: '#0f172a',
    fontWeight: '600',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 28,
    backgroundColor: '#e2e8f0',
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 32,
    padding: 20,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 16 },
    elevation: 10,
  },
  category: {
    color: '#475569',
    marginBottom: 8,
    fontSize: 12,
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 16,
  },
  description: {
    color: '#64748b',
    lineHeight: 22,
    marginBottom: 20,
  },
  attributeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  attributeBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    padding: 16,
  },
  attributeLabel: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 6,
  },
  attributeValue: {
    color: '#0f172a',
    fontWeight: '700',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  errorText: {
    color: '#dc2626',
  },
});
