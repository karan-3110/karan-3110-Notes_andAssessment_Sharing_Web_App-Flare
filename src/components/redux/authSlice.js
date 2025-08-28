// redux/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

// ✅ Read login state from localStorage
const savedLogin = localStorage.getItem('isLoggedIn') === 'true';
const savedUsername = localStorage.getItem('username') || '';

const initialState = {
  isLoggedIn: savedLogin,
  username: savedUsername, // ✅ also store username
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isLoggedIn = true;
      state.username = action.payload.username; // ✅ use payload
      localStorage.setItem('isLoggedIn', 'true'); 
      localStorage.setItem('username', action.payload.username); // ✅
    },
    logoutSuccess: (state) => {
      state.isLoggedIn = false;
      state.username = '';
      localStorage.setItem('isLoggedIn', 'false');
      localStorage.removeItem('username'); // ✅ remove username
    },
  },
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;

export default authSlice.reducer;
