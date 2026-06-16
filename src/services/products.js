import axios from 'axios';

const PRODUCTS_API = 'https://fakestoreapi.com/products';
const CATEGORIES_API = 'https://fakestoreapi.com/products/categories';

export const fetchProducts = async () => {
  const response = await axios.get(PRODUCTS_API);
  return response.data;
};

export const fetchProductsByCategory = async (category) => {
  const response = await axios.get(`${PRODUCTS_API}/category/${category}`);
  return response.data;
};

export const fetchCategories = async () => {
  const response = await axios.get(CATEGORIES_API);
  return response.data;
};

export const searchProducts = async (searchTerm) => {
  const response = await axios.get(PRODUCTS_API);
  return response.data.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
