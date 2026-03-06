import { View, Text, Image, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import api from '../services/api';
import Loading from '../components/Loading';

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    loadProduct();
  }, []);

  async function loadProduct() {
    const response = await api.get(`/products/${id}`);
    setProduct(response.data);
  }

  if (!product) {
    return <Loading />;
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <Text style={styles.title}>{product.title}</Text>
      <Text>{product.description}</Text>

      <Text style={styles.price}>Preço: R$ {product.price}</Text>
      <Text>Desconto: {product.discountPercentage}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  image: {
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  price: {
    marginTop: 8,
    fontWeight: 'bold',
    color: '#1e90ff',
  },
});