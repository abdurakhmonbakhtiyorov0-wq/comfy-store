import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product) =>
        set((state) => {
          const existItem = state.cart.find(
            (item) => item.id === product.id && item.color === product.color,
          );
          if (existItem) {
            return {
              cart: state.cart.map((item) => {
                if (item.id === product.id && item.color === product.color) {
                  const newAmount = item.amount + product.amount;
                  return {
                    ...item,
                    amount: newAmount > 20 ? 20 : newAmount,
                  };
                }
                return item;
              }),
            };
          }
          return { cart: [...state.cart, product] };
        }),
      removeCart: (id, color) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.id === id && item.color === color),
          ),
        })),
      updateCartAmount: (id, color, amount) => {
        set((state) => ({
          cart: state.cart.map((item) => {
            if (item?.id === id && item?.color === color) {
              return { ...item, amount: amount };
            }
            return item;
          }),
        }));
      },
      name: "shopping-cart",
    }),
    {
      name: "shopping-cart",
    },
  ),
);

export default useCartStore;
