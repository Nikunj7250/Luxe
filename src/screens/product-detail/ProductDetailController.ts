import { clearCart } from "../../feature/cart/cartSlice";
import { AppDispatch } from "../../store";
import { loadOrders, saveOrder } from "../../utils/storage";

export const placeOrder = async (cartItems: any[], total: number, dispatch: AppDispatch) => {
    if (!cartItems.length) return;
  
    const newOrder = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems,
      total,
    };
  
    const existing = await loadOrders();
    const updated = [newOrder, ...existing];  // latest first
    await saveOrder(updated);
  
    dispatch(clearCart());
  };