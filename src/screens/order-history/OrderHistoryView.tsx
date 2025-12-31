import React, { memo, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import AppHeader from '../../components/AppHeader';

import { selectCartCount } from '../../feature/cart/cartSelectors';
import { SCREENS } from '../../utils/enum';
import { loadOrders } from '../../utils/storage';
import { OrderIcon } from '../../assets/svg/order';
import { CartIcon } from '../../assets/svg/cart';
import { RootState } from '../../store';

const OrderHistoryView = () => {

  const navigation = useNavigation<any>();

  const [orders, setOrders] = useState<any[]>([]);

  const cartCount = useSelector(selectCartCount);

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );
  useEffect(() => {
    (async () => {
      const data = await loadOrders();
      setOrders(data);
    })();
  }, []);

  return (
    <View style={styles.container}>

      <AppHeader
        showBack
        title="Order History"
        rightActions={[
          { icon: OrderIcon, onPress: () => {} },
          { icon: CartIcon, count: cartCount, onPress: () => navigation.navigate(SCREENS.CartView) },
        ]}
      />

      {!isAuthenticated ? (
  <View style={styles.emptyWrap}>
    <Text style={styles.empty}>Please login to view orders</Text>
  </View>):orders.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.empty}>No orders yet</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.date}>
                {new Date(item.date).toLocaleString()}
              </Text>

              <Text style={styles.total}>
                Total: ₹ {item.total?.toFixed(2)}
              </Text>

              <Text style={styles.count}>
                Items: {item.items?.length}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default memo(OrderHistoryView);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    fontSize: 16,
    color: '#777',
  },

  card: {
    backgroundColor: '#f9f9f9',
    margin: 12,
    padding: 14,
    borderRadius: 10,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  total: {
    fontSize: 16,
    fontWeight: '700',
  },
  count: {
    fontSize: 14,
    marginTop: 4,
  },
});
