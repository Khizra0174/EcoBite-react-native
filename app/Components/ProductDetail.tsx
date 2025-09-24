import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import imageMap from '../utils/imageMap';

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);
  const [showRatings, setShowRatings] = useState(false);

  const defaultData = {
    name: 'Organic Cheddar Cheese',
    qty: '250g',
    price: 'Rs. 550',
    imageKey: 'cheesee.jpg',
  };

  const name = params.name || defaultData.name;
  const qty = params.qty || defaultData.qty;
  const price = params.price || defaultData.price;
  const imageKey = (params.imageKey as string) || defaultData.imageKey;
  const imageSource = imageMap[imageKey] || imageMap['cheesee.jpg'];

  const increment = () => setQuantity((q) => q + 1);
  const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    const message = `${name} has been added to cart!`;
    Platform.OS === 'web' ? alert(message) : Alert.alert('Success', message);
  };

  const sampleRatings = [
    { user: 'Samwise', rating: 5, comment: 'Best cheese in the shire!' },
    { user: 'Frodo', rating: 4, comment: 'Tastes amazing with lembas.' },
    { user: 'Gollum', rating: 3, comment: 'Not precious, but fine.' },
    { user: 'Harry', rating: 3, comment: 'It’s brilliant!' },
    { user: 'Hermione', rating: 3, comment: 'Could be better.' },
    { user: 'Ron', rating: 2, comment: 'Mum made it better.' },
  ];

  return (
    <>
    
    <Stack.Screen options={{ title: 'Product Detail' }} />
    <LinearGradient
      colors={['#fbe6c2', '#ffffff', '#d0f5d8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.bg}
    >
      <BlurView intensity={50} tint="light" style={styles.blurOverlay}>
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
          <Image source={imageSource} style={styles.image} />
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.subtitle}>{qty}</Text>

          <View style={styles.rowBetween}>
            <Text style={styles.price}>{price}</Text>
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={decrement}>
                <Text style={styles.qtyBtn}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity onPress={increment}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.separator} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {name} is made from farm-fresh ingredients and offers a rich, creamy flavor.
          </Text>

          <View style={styles.separator} />

          <TouchableOpacity onPress={() => setShowRatings(!showRatings)}>
            <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>Rating and Reviews</Text>
              <Text style={styles.rating}>
                <Icon name="star" size={16} color="#FFD700" /> 4.5 (120 reviews)
                <Icon
                  name={showRatings ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#999"
                  style={{ marginLeft: 5 }}
                />
              </Text>
            </View>
          </TouchableOpacity>

          {showRatings && (
            <View style={{ marginTop: 10 }}>
              {sampleRatings.map((r, index) => (
                <View key={index} style={{ marginBottom: 10 }}>
                  <Text style={{ fontWeight: 'bold' }}>{r.user}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 2 }}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Icon key={i} name="star" size={16} color="#FFD700" style={{ marginRight: 2 }} />
                    ))}
                  </View>
                  <Text>{r.comment}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>

        <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
          <Text style={styles.cartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </BlurView>
    </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  blurOverlay: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  container: {},
  image: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  qtyBtn: {
    fontSize: 20,
    paddingHorizontal: 10,
    color: 'green',
  },
  qtyText: {
    fontSize: 18,
    paddingHorizontal: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
  },
  rating: {
    fontSize: 16,
    color: '#222',
  },
  cartButton: {
    position: 'absolute',
    bottom: 10,
    left: 20,
    right: 20,
    backgroundColor: 'green',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  cartButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});