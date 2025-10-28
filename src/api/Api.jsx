import axios from "axios";

const BASE_URL = "https://api.escuelajs.co/api/v1";

export const getProducts = async () => {
  const res = await axios.get(`${BASE_URL}/products`);
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axios.get(`${BASE_URL}/products/${id}`);
  return res.data;
};

// export const loginUser = async (email, password) => {
//   const res = await axios.post(`${BASE_URL}/auth/login`, { email, password });
//   return res.data;
// };