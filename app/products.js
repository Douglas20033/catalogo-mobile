import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const produtosMasculinos = [
  {
    id: '1',
    name: 'Camisa Masculina',
    price: '79,90',
    image:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '2',
    name: 'Calça Jeans Masculina',
    price: '129,90',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '3',
    name: 'Tênis Masculino',
    price: '199,90',
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=60',
  },
];

const produtosFemininos = [
  {
    id: '4',
    name: 'Blusa Feminina',
    price: '69,90',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=60',
  },
  
  {
    id: '6',
    name: 'Tênis Feminino',
    price: '189,90',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60',
  },
];

export default function Products() {
  const [aba, setAba] = useState('masculino');

  const produtos =
    aba === 'masculino' ? produtosMasculinos : produtosFemininos;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catálogo de Produtos</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, aba === 'masculino' && styles.activeTab]}
          onPress={() => setAba('masculino')}
        >
          <Text
            style={[
              styles.tabText,
              aba === 'masculino' && styles.activeTabText,
            ]}
          >
            Masculino
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, aba === 'feminino' && styles.activeTab]}
          onPress={() => setAba('feminino')}
        >
          <Text
            style={[
              styles.tabText,
              aba === 'feminino' && styles.activeTabText,
            ]}
          >
            Feminino
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            name={item.name}
            price={item.price}
            image={item.image}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tab: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#1e90ff',
  },
  tabText: {
    fontWeight: 'bold',
    color: '#333',
  },
  activeTabText: {
    color: '#fff',
  },
});