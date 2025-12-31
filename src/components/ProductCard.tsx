import React, { memo } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface Props {
  title: string;
  price: number;
  image: string;
  onPress?: () => void;
}

const ProductCard = ({ title, price, image, onPress }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.touchable}
      accessibilityRole="button"
    >
      <View style={styles.card}>
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="contain"
        />

        <Text numberOfLines={2} style={styles.title}>
          {title}
        </Text>

        <Text style={styles.price}>₹ {price}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default memo(ProductCard);


const styles = StyleSheet.create({
    touchable: {
      width: '48%',
      marginBottom: 12,
    },
    card: {
      backgroundColor: 'rgb(249,249,249)',
      borderRadius: 10,
      paddingVertical: 15,
      paddingHorizontal: 8,
    },
    image: {
      height: 120,
      width: '100%',
    },
    title: {
      fontSize: 14,
      marginTop: 6,
    },
    price: {
      fontSize: 14,
      fontWeight: '900',
      marginTop: 4,
    },
  });
  