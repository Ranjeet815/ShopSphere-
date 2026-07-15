import useApi from "../hooks/useApi";
import ENDPOINTS from "../api/endpoints";

const useAuthService = () => {
  const api = useApi();

  const login = (data) =>
    api.post(ENDPOINTS.LOGIN, data);

  const getCurrentUser = (token) =>
    api.get(ENDPOINTS.GET_USER, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

  return {
    login,
    getCurrentUser,
  };
};

export default useAuthService;