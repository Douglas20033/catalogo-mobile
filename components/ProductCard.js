import { View, Text, Image, StyleSheet } from 'react-native';
import { useState } from 'react';

const fallback =
  'https://via.placeholder.com/400x300.png?text=Produto';

export default function ProductCard({ name, price, image }) {
  const [img, setImg] = useState(image);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: img }}
        style={styles.image}
        resizeMode="cover"
        onError={() => setImg(fallback)}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>R$ {price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    marginTop: 6,
    color: '#1e90ff',
    fontWeight: '600',
  },
});