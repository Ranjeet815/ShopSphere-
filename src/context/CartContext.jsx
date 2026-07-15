import { createContext, useContext, useEffect, useState } from "react";
import useCartService from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const {
    getUserCart,
    addCart,
    updateCart,
    deleteCart,
  } = useCartService();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load User Cart
  useEffect(() => {
    if (user?.id) {
      fetchCart(user.id);
    }
  }, [user]);

  const fetchCart = async (userId) => {
    try {
      setLoading(true);

      const { data } = await getUserCart(userId);

      // DummyJSON returns carts array
      if (data.carts.length > 0) {
        setCart(data.carts[0]);
      } else {
        setCart({
          id: null,
          userId,
          products: [],
          total: 0,
          totalProducts: 0,
          totalQuantity: 0,
        });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Add Product
  const addToCart = async (product) => {
    try {
      const payload = {
        userId: user.id,
        products: [
          {
            id: product.id,
            quantity: 1,
          },
        ],
      };

      const { data } = await addCart(payload);

      setCart(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Update Quantity
  const updateQuantity = async (productId, quantity) => {
    if (!cart?.id) return;

    try {
      const payload = {
        merge: true,
        products: [
          {
            id: productId,
            quantity,
          },
        ],
      };

      const { data } = await updateCart(
        cart.id,
        payload
      );

      setCart(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Cart
  const removeCart = async () => {
    if (!cart?.id) return;

    try {
      await deleteCart(cart.id);

      setCart(null);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartContext;