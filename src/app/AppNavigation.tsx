import React, { memo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREENS } from '../utils/enum';
import ProductListView from '../screens/product-list/ProductListView';
import { RootStackParamList } from '../types';
import ProductDetailView from '../screens/product-detail/ProductDetailView';

import CartView from '../screens/cart/CartView';
import OrderHistoryView from '../screens/order-history/OrderHistoryView';
// import OrderHistoryView from '../screens/order-history/OrderHistoryView';



const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name={SCREENS.ProductListView}
        component={ProductListView}
      />
      <Stack.Screen
        name={SCREENS.ProductDetailView}
        component={ProductDetailView}
      />
      
      <Stack.Screen
        name={SCREENS.CartView}
        component={CartView}
      />
          <Stack.Screen
        name={SCREENS.OrderHistoryView}
        component={OrderHistoryView}
      />
   
    </Stack.Navigator>
  );
};

export default memo(AppNavigation);
