import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  isLoading: true,
  error: "",
};

export const stateUsersSlice = createSlice({
  name: "stateUsers",
  initialState,
  reducers: {
    setUserData(state, action) {
      state.users = action.payload;
      state.error = "";
      state.isLoading = false;
    },
    loading(state, action) {
      state.error = "";
      state.isLoading = action.payload;
    },
    seterrordata(state, action) {
      if (action.payload) {
        state.users = [];
      }
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setUserData, loading, seterrordata } = stateUsersSlice.actions;
export const stateUsersReducer = stateUsersSlice.reducer;