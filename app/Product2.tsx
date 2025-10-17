import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: number | string;
}

const ProductScreen: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyProducts = [
      {
        id: 1,
        name: 'Laptop Gaming',
        price: 15000000,
        description: 'High-end gaming laptop with RTX 3080',
        image: require('../assets/laptop gaming.jpeg'),
      },
      {
        id: 2,
        name: 'Smartphone',
        price: 8000000,
        description: 'Latest smartphone with 5G capability',
        image: require('../assets/smartphone.jpeg'),
      },
      {
        id: 3,
        name: 'Wireless Earbuds',
        price: 2000000,
        description: 'Premium wireless earbuds with noise cancellation',
        image: require('../assets/wireless earbuds.jpeg'),
      },
    ];

    setTimeout(() => {
      setProducts(dummyProducts);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Our Products</Text>
      {products.map((item) => (
        <TouchableOpacity key={item.id} style={styles.card}>
          <Image
            source={typeof item.image === 'string' ? { uri: item.image } : item.image}
            style={styles.productImage}
          />
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.cardText}>
            💰 Rp {item.price.toLocaleString()}
          </Text>
          <Text style={styles.cardText}>{item.description}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
});

export default ProductScreen;