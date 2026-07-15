import useApi from "../hooks/useApi";
import ENDPOINTS from "../api/endpoints";

const useCartService = () => {
  const api = useApi();

  // Get All Carts
  const getAllCarts = () =>
    api.get(ENDPOINTS.CARTS);

  // Get Single Cart
  const getCart = (id) =>
    api.get(`${ENDPOINTS.CARTS}/${id}`);

  // Get User Cart
  const getUserCart = (userId) =>
    api.get(`${ENDPOINTS.USER_CARTS}/${userId}`);

  // Add Cart
  const addCart = (payload) =>
    api.post(ENDPOINTS.ADD_CART, payload);

  // Update Cart
  const updateCart = (id, payload) =>
    api.put(`${ENDPOINTS.CARTS}/${id}`, payload);

  // Delete Cart
  const deleteCart = (id) =>
    api.delete(`${ENDPOINTS.CARTS}/${id}`);

  return {
    getAllCarts,
    getCart,
    getUserCart,
    addCart,
    updateCart,
    deleteCart,
  };
};

export default useCartService;