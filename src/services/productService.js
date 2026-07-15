import useApi from "../hooks/useApi";
import ENDPOINTS from "../api/endpoints";

const useProductService = () => {
  const api = useApi();

  const getProducts = () =>
    api.get(ENDPOINTS.PRODUCTS);

  const getCategories = () =>
    api.get(ENDPOINTS.CATEGORIES);

  const getProductsByCategory = (category) =>
    api.get(`/products/category/${category}`);

  const searchProducts = (search) =>
    api.get(`/products/search?q=${search}`);

  const getProductDetails = (id) =>
    api.get(`/products/${id}`);

  return {
    getProducts,
    getCategories,
    getProductsByCategory,
    searchProducts,
    getProductDetails,
  };
};

export default useProductService;