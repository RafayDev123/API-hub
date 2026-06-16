import axios from 'axios';

const USERS_API = 'https://randomuser.me/api/';

export const fetchUsers = async (count = 12) => {
  const response = await axios.get(USERS_API, {
    params: {
      results: count,
    },
  });
  return response.data.results;
};

export const fetchMoreUsers = async (count = 12) => {
  const response = await axios.get(USERS_API, {
    params: {
      results: count,
    },
  });
  return response.data.results;
};

export const searchUsers = async (searchTerm, allUsers) => {
  return allUsers.filter(
    (user) =>
      user.name.first.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name.last.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
