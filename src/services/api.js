// src/api/authApi.js
export const loginUser = async (username, password) => {
  try {
    const res = await fetch('https://dummyjson.com/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, expiresInMins: 30 }),
    });

    if (!res.ok) throw new Error('Invalid credentials');

    return await res.json();
  } catch (error) {
    throw error;
  }
};


// src/api/postsApi.js
const BASE_URL = 'https://dummyjson.com';

export const fetchPosts = async ({ limit = 10, skip = 0, search = '' }) => {
  try {
    const url = search
      ? `${BASE_URL}/posts/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
      : `${BASE_URL}/posts?limit=${limit}&skip=${skip}`;

    const res = await fetch(url);


    if (!res.ok) throw new Error('Failed to fetch posts');

    const data = await res.json();
    console.log(data)
    // API returns { posts: [...], total, skip, limit }
    return data;
  } catch (err) {
    throw err;
  }
};
