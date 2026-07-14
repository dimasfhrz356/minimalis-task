import { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
};

const ProductCard = ({ product }: { product: Product }) => {
  const navigation = useNavigation();
  const { addToCart } = useCart();

  return (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProductDetail' as never, { productId: product.id } as never)}>
      <Image source={{ uri: product.thumbnail }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.cardCategory}>{product.category.replace('-', ' ')}</Text>
        <Text style={styles.cardPrice}>Rp {Math.round(product.price * 15000)}</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => addToCart(product as any)}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Tambah</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setStatus('loading');
        const response = await fetch('https://dummyjson.com/products?limit=100');
        const data = await response.json();
        setProducts(data.products);
        const categoriesData = Array.from(new Set(data.products.map((item: Product) => item.category)));
        setCategories(categoriesData);
        setStatus('success');
      } catch (error) {
        setStatus('error');
      }
    };
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, selectedCategory]);

  if (status === 'loading') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0f172a" />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Failed to load products. Try again later.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Discover</Text>
        <Text style={styles.subtitle}>Find the best products tailored for you.</Text>
      </View>
      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.categoryList}>
        <TouchableOpacity style={[styles.categoryButton, selectedCategory === null && styles.categoryButtonActive]} onPress={() => setSelectedCategory(null)}>
          <Text style={[styles.categoryText, selectedCategory === null && styles.categoryTextActive]}>All</Text>
        </TouchableOpacity>
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[styles.categoryButton, selectedCategory === category && styles.categoryButtonActive]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>{category.replace('-', ' ')}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    color: '#64748b',
    marginTop: 6,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 12,
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryButton: {
    backgroundColor: 'white',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 8,
  },
  categoryButtonActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  categoryText: {
    color: '#475569',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: 'white',
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    width: '48%',
    borderRadius: 24,
    backgroundColor: 'white',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  cardImage: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    backgroundColor: '#f8fafc',
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  cardCategory: {
    color: '#64748b',
    fontSize: 12,
    marginBottom: 8,
  },
  cardPrice: {
    color: '#0f172a',
    fontWeight: '700',
  },
  addButton: {
    marginTop: 8,
    backgroundColor: '#0f172a',
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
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
