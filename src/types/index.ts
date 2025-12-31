import { SCREENS } from "../utils/enum";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
    [SCREENS.ProductListView]: any;
    [SCREENS.ProductDetailView]: { productId: number }
    [SCREENS.CartView]:any
    [SCREENS.OrderHistoryView]:any
};






export type ProductListViewProps = NativeStackScreenProps<
    RootStackParamList,
    typeof SCREENS.ProductListView
>;
export type ProductDetailViewProps = NativeStackScreenProps<
    RootStackParamList,
    typeof SCREENS.ProductDetailView
>;
export type CartViewProps = NativeStackScreenProps<
    RootStackParamList,
    typeof SCREENS.CartView
>;
export type OrderHistoryViewProps = NativeStackScreenProps<
    RootStackParamList,
    typeof SCREENS.OrderHistoryView
>;