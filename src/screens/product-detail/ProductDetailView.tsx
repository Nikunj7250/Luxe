import React, { FC, memo, useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';

import AppHeader from '../../components/AppHeader';
import LoginModal from '../../components/LoginModal';
import { useProductDetail } from './useProductDetail';

import { RootState } from '../../store';
import { addToCart } from '../../feature/cart/cartSlice';
import { selectCartCount } from '../../feature/cart/cartSelectors';


import { SCREENS } from '../../utils/enum';
import { OrderIcon } from '../../assets/svg/order';
import { CartIcon } from '../../assets/svg/cart';
import { ProductDetailViewProps } from '../../types';

const ProductDetailView: FC<ProductDetailViewProps> = ({navigation}) => {
    const route = useRoute<any>();
    const { productId } = route.params;

    const dispatch = useDispatch();

    const { isAuthenticated } = useSelector((state: RootState) => state.auth);

    const cartCount = useSelector(selectCartCount);

    const { product, loading, error } = useProductDetail(productId);

    const [showLogin, setShowLogin] = useState(false);

    const handleAddToCart = useCallback(() => {
        if (!isAuthenticated) {
            setShowLogin(true);
            return;
        }

        if (product) {
            dispatch(addToCart(product));
            setShowLogin(false);

        }
        setShowLogin(false);

    }, [dispatch, isAuthenticated, product,showLogin]);


    if (loading) return <ActivityIndicator style={styles.center} />;

    if (error || !product)
        return <Text style={styles.center}>{error || 'Product not found'}</Text>;

    return (
        <View style={styles.container}>

            <AppHeader
                // showAppIcon
                title='Product Detail'
                showBack
                rightActions={[
                    { icon: OrderIcon, onPress: () => navigation.navigate(SCREENS.OrderHistoryView) },
                    { icon: CartIcon, count: cartCount, onPress: () => navigation.navigate(SCREENS.CartView) },
                ]}
            />

            <ScrollView contentContainerStyle={styles.content}>
                <Image source={{ uri: product.image }} style={styles.image} />

                <Text style={styles.title}>{product.title}</Text>

                <Text style={styles.price}>₹ {product.price}</Text>

                <Text style={styles.description}>{product?.description||''}</Text>
            </ScrollView>

            <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                <Text style={styles.addText}>Add to Cart</Text>
            </TouchableOpacity>

            <LoginModal
                visible={showLogin}
                onClose={() => setShowLogin(false)}
                onSuccess={handleAddToCart}   // retry after login
            />
        </View>
    );
};

export default memo(ProductDetailView);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    center: { marginTop: 40, textAlign: 'center', alignSelf: 'center' },
    content: { padding: 16, paddingBottom: 100 },
    image: { width: '100%', height: 250, resizeMode: 'contain', marginBottom: 16 },
    title: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
    price: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
    description: { fontSize: 14, lineHeight: 20, color: '#555' },
    addButton: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        backgroundColor: '#000',
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
    },
    addText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
