import React, { memo } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
    title: string;
    price: number;
    image: string;
    quantity: number;
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
}

const CartItemCard = ({
    title,
    price,
    image,
    quantity,
    onIncrease,
    onDecrease,
    onRemove,
}: Props) => {
    return (
        <View style={styles.card}>
            <Image source={{ uri: image }} style={styles.image} />

            <View style={styles.info}>
                <Text numberOfLines={2} style={styles.title}>{title}</Text>
                <Text style={styles.price}>₹ {price}</Text>

                <View style={styles.row}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={onDecrease}>
                        <Text style={styles.qtyText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.qty}>{quantity}</Text>

                    <TouchableOpacity style={styles.qtyBtn} onPress={onIncrease}>
                        <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.remove} onPress={onRemove}>
                        <Text style={{ color: 'red' }}>Remove</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default memo(CartItemCard);

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        padding: 12,
        borderBottomWidth: 0.5,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    image: { width: 80, height: 80, resizeMode: 'contain', marginRight: 12 },
    info: { flex: 1 },
    title: { fontSize: 14, fontWeight: '500' },
    price: { marginTop: 6, fontSize: 14, fontWeight: '700' },
    row: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },

    qtyBtn: {
        width: 32,
        height: 32,
        borderWidth: 1,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#999',
        backgroundColor: '#f5f5f5',
    },

    qtyText: {
        fontSize: 18,
        fontWeight: '700',
    },

    qty: {
        fontSize: 16,
        fontWeight: '600',
        marginHorizontal: 12,
        minWidth: 20,
        textAlign: 'center',
    },

    remove: {
        marginLeft: 'auto',
    },

});
