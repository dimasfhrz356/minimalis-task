import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { items, removeFromCart, clearCart } = useCart();
  const total = items.reduce((s, it) => s + it.price * (it.quantity ?? 1), 0);

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Keranjang kosong</Text>
        <Text style={styles.subtitle}>Tambahkan produk dari katalog untuk memulai belanja.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f8fafc' }}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.thumbnail }} style={{ width: 80, height: 80, resizeMode: 'contain' }} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontWeight: '700' }}>{item.title}</Text>
              <Text style={{ color: '#64748b' }}>Jumlah: {item.quantity}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: '700' }}>Rp {Math.round(item.price * 15000)}</Text>
              <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                <Text style={{ color: '#ef4444', marginTop: 8 }}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <Text style={{ fontWeight: '700' }}>Total</Text>
          <Text style={{ fontWeight: '700' }}>Rp {Math.round(total * 15000)}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity style={{ flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' }} onPress={clearCart}>
            <Text>Kosongkan</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#0f172a', alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '700' }}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  subtitle: {
    color: '#64748b',
    textAlign: 'center',
  },
});
