import { AppDispatch } from '../store';
import { logout } from '../feature/auth/authSlice';
import { clearCart } from '../feature/cart/cartSlice';
import { clearAuthSession, clearCartStorage } from './storage';


export const logoutUser = async (dispatch: AppDispatch) => {
  try {

    await clearAuthSession();   // remove AUTH_SESSION
    await clearCartStorage();   // remove APP_CART

    dispatch(clearCart());      // clear redux cart
    dispatch(logout());         // clear redux auth

  } catch (error) {
    console.warn('Logout failed', error);
  }
};
