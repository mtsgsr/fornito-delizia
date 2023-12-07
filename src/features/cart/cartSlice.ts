import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Cart } from "../../types/Cart";
import { RootState } from "../../store";

type CartState = {
  cart: Cart[];
};

const initialState: CartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Cart>) => {
      state.cart.push(action.payload);
    },
    deleteItem: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },
    increaseItemQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find(item => item.id === action.payload);
      if (item) {
        item.quantity++;
        item.total = item.unit_price * item.quantity;
      }
    },
    decreaseItemQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find(item => item.id === action.payload);
      if (item) {
        item.quantity--;
        item.total = item.unit_price * item.quantity;
        if (item.quantity === 0) {
          cartSlice.caseReducers.deleteItem(state, action);
        }
      }
    },
    clearCart: state => {
      state.cart = [];
    },
  },
});

export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (state: RootState) => state.cart.cart;

export const getCartQuantity = (state: RootState) =>
  state.cart.cart.reduce((sum, item) => sum + item.quantity, 0);

export const getCartPrice = (state: RootState) =>
  state.cart.cart.reduce((sum, item) => sum + item.total, 0);

export const getCurrentQuantityById = (id: number) => (state: RootState) => {
  const item = state.cart.cart.find(item => item.id === id);
  return item ? item.quantity : 0;
};
