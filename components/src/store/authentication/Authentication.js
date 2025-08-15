// src / store / authentication / Authentication.js;
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  module: "",
  username: "",
  access_token: "",
  refresh_token: "",
  userdetails: {},
  categories: {},
};

export const authenticationSlice = createSlice({
  name: "authentication",
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
    setModule: (state, action) => {
      state.module = action.payload;
    },
    setAccessToken: (state, action) => {
      state.access_token = action.payload;
    },
    setRefreshToken: (state, action) => {
      state.refresh_token = action.payload;
    },
    setUserDetails: (state, action) => {
      state.userdetails = action.payload;
      state.role = action.payload.role;
    },
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
    resetAuth: (state) => {
      state.username = "";
      state.module = "";
      state.access_token = "";
      state.refresh_token = "";
      state.userdetails = {};
      state.categories = {};
      localStorage.removeItem("userdetails");
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
    },
  },
});

export const {
  setUsername,
  setModule,
  setAccessToken,
  setRefreshToken,
  setUserDetails,
  setCategories,
  resetAuth,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;
