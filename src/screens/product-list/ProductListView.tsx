import React, { FC, memo, useCallback } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
    ListRenderItem,
    Alert,
} from 'react-native';

import AppHeader from '../../components/AppHeader';
import ProductCard from '../../components/ProductCard';
import { useProducts } from './useProducts';
import { Product } from '../../services/api-manager/api-services/ApiServices';
import { SCREENS } from '../../utils/enum';
import { ProductListViewProps } from '../../types';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartCount } from '../../feature/cart/cartSelectors';
import { OrderIcon } from '../../assets/svg/order';
import { CartIcon } from '../../assets/svg/cart';
import { AppDispatch, RootState } from '../../store';
import { logoutUser } from '../../utils/logoutUser';
import { LogoutIcon } from '../../assets/svg/logout';
import { useHeaderActions } from './useHeaderActions';



const ProductListView: FC<ProductListViewProps> = ({ navigation }) => {
    const { products, loading, error } = useProducts();

    const cartCount = useSelector(selectCartCount);

    const handleProductPress = useCallback(
        (id: number) => {
            navigation.navigate(SCREENS.ProductDetailView, { productId: id });
        },
        [navigation]
    );
    const rightActions = useHeaderActions();


    const renderItem: ListRenderItem<Product> = useCallback(
        ({ item }) => (
            <ProductCard
                title={item.title}
                price={item.price}
                image={item.image}
                onPress={() => handleProductPress(item.id)}
            />
        ),
        [handleProductPress]
    );

    if (loading) return <ActivityIndicator style={styles.center} />;

    if (error) return <Text style={styles.center}>{error}</Text>;

    return (
        <View style={styles.container}>
            <AppHeader
                showAppIcon
                rightActions={rightActions}
            />

            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={!products.length && styles.center}
                removeClippedSubviews
                initialNumToRender={6}
                maxToRenderPerBatch={6}
                windowSize={5}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={<Text>No products found</Text>}
            />
        </View>
    );
};

export default memo(ProductListView);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        marginTop: 40,
        textAlign: 'center',
        alignSelf: 'center',
    },
    row: {
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
});
