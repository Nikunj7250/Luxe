import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = 'AUTH_SESSION';
const ORDER_KEY = 'APP_ORDERS';
const CART_KEY = 'APP_CART';


export interface StoredAuth {
  token: string;
  user: {
    email: string;
  };
}

export const saveAuthSession = async (data: StoredAuth) => {
  try {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Save auth failed', error);
  }
};

export const getAuthSession = async (): Promise<StoredAuth | null> => {
  try {
    const value = await AsyncStorage.getItem(AUTH_KEY);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.warn('Get auth failed', error);
    return null;
  }
};

export const clearAuthSession = async () => {
  try {
    await AsyncStorage.removeItem(AUTH_KEY);
  } catch (error) {
    console.warn('Clear auth failed', error);
  }
};

export const saveOrder = async (orders: any[]) => {
    await AsyncStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  };
  
  export const loadOrders = async () => {
    const json = await AsyncStorage.getItem(ORDER_KEY);
    return json ? JSON.parse(json) : [];
  };

  export const clearCartStorage = async () => {
    await AsyncStorage.removeItem(CART_KEY);
  };