import { createSlice } from "@reduxjs/toolkit";

const initialStateSignIn = {
  showPassword: false,
  showConfirmPassword: false,
};

export const stateForSigUpSlice = createSlice({
  name: "stateForSignIn",
  initialState: initialStateSignIn,
  reducers: {
    setPasswordSignUp(state, action) {
      state.showPassword = action.payload;
    },
    setConfirmPasswordSignUp(state, action) {
      state.showConfirmPassword = action.payload;
    },
  },
});
// action
export const { setPasswordSignUp, setConfirmPasswordSignUp } = stateForSigUpSlice.actions;
// reducer
export const stateSignUp = stateForSigUpSlice.reducer;