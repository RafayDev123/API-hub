import axios from 'axios';

const POSTS_API = 'https://jsonplaceholder.typicode.com/posts';

export const fetchPosts = async (page = 1, pageSize = 10) => {
  const response = await axios.get(POSTS_API);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return {
    data: response.data.slice(startIndex, endIndex),
    total: response.data.length,
  };
};

export const searchPosts = async (searchTerm) => {
  const response = await axios.get(POSTS_API);
  return response.data.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
