import { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { Alert } from 'react-native';
import { logoutUser } from '../../utils/logoutUser';
import { OrderIcon } from '../../assets/svg/order';
import { SCREENS } from '../../utils/enum';
import { CartIcon } from '../../assets/svg/cart';
import { LogoutIcon } from '../../assets/svg/logout';



export const useHeaderActions = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<AppDispatch>();

  const cartCount = useSelector(
    (state: RootState) =>
      state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => logoutUser(dispatch),
        },
      ]
    );
  };

  return useMemo(() => {
    const actions: any[] = [
      {
        icon: OrderIcon,
        onPress: () => navigation.navigate(SCREENS.OrderHistoryView),
      },
      {
        icon: CartIcon,
        count: cartCount,
        onPress: () => navigation.navigate(SCREENS.CartView),
      },
    ];

    if (isAuthenticated) {
      actions.push({
        icon: LogoutIcon,
        onPress: handleLogout,
      });
    }

    return actions;
  }, [navigation, cartCount, isAuthenticated]);
};
