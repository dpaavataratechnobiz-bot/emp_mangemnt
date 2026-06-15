import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showPassword: false,
};

export const showPasswordUserListSlice = createSlice({
  name: "showPasswordUser",
  initialState: initialState,
  reducers: {
    setShowPasswordUser(state, action) {
      state.showPasswordUser = action.payload;
    },
  },
});

export const { setShowPasswordUser } = showPasswordUserListSlice.actions;
export const userShowPasswordReducer = showPasswordUserListSlice.reducer;