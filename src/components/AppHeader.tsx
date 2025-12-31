import React, { memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HeaderAction from './HeaderAction';
import { SvgXml } from 'react-native-svg';
import { Back } from '../assets/svg/back';

interface HeaderActionItem {
    icon: string;
    count?: number;
    onPress: () => void;
}

interface Props {
    title?: string;
    showBack?: boolean;
    onBackPress?: () => void;
    showAppIcon?: boolean;
    rightActions?: HeaderActionItem[];
    containerStyle?: ViewStyle;
}

const AppHeader = ({
    title,
    showBack = false,
    onBackPress,
    showAppIcon = false,
    rightActions,
    containerStyle,
}: Props) => {
    const navigation = useNavigation();

    const handleBack = () => {
        onBackPress ? onBackPress() : navigation.goBack();
    };

    return (
        <View style={[styles.container, containerStyle]}>
            {/* LEFT */}
            <View style={styles.left}>
                {showBack && (
                    <TouchableOpacity style={{ alignItems: 'center', justifyContent: 'center', marginEnd: 10 }} onPress={handleBack} hitSlop={10}>
                        <SvgXml xml={Back} height={23} width={20} />
                    </TouchableOpacity>
                )}

                {showAppIcon && <Text style={styles.logo}>🛍</Text>}

                {!!title && <Text style={styles.title}>{title}</Text>}
            </View>

            {/* RIGHT */}
            <View style={styles.right}>
                {rightActions?.map((item, index) => (
                    <HeaderAction
                        key={index}
                        icon={item.icon}
                        count={item.count}
                        onPress={item.onPress}
                    />
                ))}
            </View>
        </View>
    );
};

export default memo(AppHeader);

const styles = StyleSheet.create({
    container: {
        width: '100%',              // 👈 Ensures full width
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',   // 👈 spreads left & right
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        elevation: 4,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    back: {
        fontSize: 30,
        marginRight: 8,
        includeFontPadding: false
    },
    logo: {
        fontSize: 22,
        marginRight: 6,
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
    },
});
