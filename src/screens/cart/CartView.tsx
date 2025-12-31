import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AppHeader from '../../components/AppHeader';
import CartItemCard from '../../components/CartItemCard';

import { selectCartItems, selectCartTotal, selectCartCount } from '../../feature/cart/cartSelectors';
import { increaseQty, decreaseQty, removeFromCart } from '../../feature/cart/cartSlice';


import { SCREENS } from '../../utils/enum';
import { OrderIcon } from '../../assets/svg/order';
import { CartIcon } from '../../assets/svg/cart';
import { placeOrder } from '../product-detail/ProductDetailController';
import { RootState } from '../../store';

const CartView = ({ navigation }: any) => {
    const dispatch = useDispatch();

    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const cartCount = useSelector(selectCartCount);
    const isAuthenticated = useSelector(
        (state: RootState) => state.auth.isAuthenticated
    );

    const handlePlaceOrder = useCallback(async () => {
        await placeOrder(items, total, dispatch);
        navigation.navigate(SCREENS.OrderHistoryView);
    }, [items, total, dispatch, navigation]);


    const renderItem = useCallback(
        ({ item }: any) => (
            <CartItemCard
                title={item.title}
                price={item.price}
                image={item.image}
                quantity={item.quantity}
                onIncrease={() => dispatch(increaseQty(item.id))}
                onDecrease={() => dispatch(decreaseQty(item.id))}
                onRemove={() => dispatch(removeFromCart(item.id))}
            />
        ),
        [dispatch]
    );

    return (
        <View style={styles.container}>
            <AppHeader
                showBack
                title="My Cart"
                rightActions={[
                    { icon: OrderIcon, onPress: () => navigation.navigate(SCREENS.OrderHistoryView) },
                    { icon: CartIcon, count: cartCount, onPress: () => navigation.navigate(SCREENS.CartView) },
                ]}
            />

            {!isAuthenticated ? (
                <View style={styles.emptyWrap}>
                    <Text style={styles.empty}>Please login to view your cart</Text>
                </View>
            ) : items.length === 0 ? (
                <View style={styles.emptyWrap}>
                    <Text style={styles.empty}>Your cart is empty</Text>
                </View>
            ) : (
                <>
                    <FlatList
                        data={items}
                        renderItem={renderItem}
                        keyExtractor={item => item.id.toString()}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.total}>Total: ₹ {total.toFixed(2)}</Text>

                        <TouchableOpacity
                            style={styles.orderBtn}
                            onPress={handlePlaceOrder}
                        >
                            <Text style={styles.orderText}>Place Order</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </View>
    );
};

export default memo(CartView);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    emptyWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    empty: {
        fontSize: 16,
        color: '#777'
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        borderTopWidth: 0.5,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    total: {
        fontSize: 16,
        fontWeight: '700'
    },
    orderBtn: {
        backgroundColor: '#000',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    orderText: { color: '#fff', fontWeight: '700' },
});
