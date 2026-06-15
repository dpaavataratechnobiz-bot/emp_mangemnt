import { createSlice } from "@reduxjs/toolkit";

const initialStateSignIn = {
  showPassword: false,
};

export const stateForSigInSlice = createSlice({
  name: "stateForSignIn",
  initialState: initialStateSignIn,
  reducers: {
    setPasswordSignIn(state, action) {
      state.showPassword = action.payload;
    },
  },
});
// action
export const { setPasswordSignIn } = stateForSigInSlice.actions;
// reducer
export const stateSignIn = stateForSigInSlice.reducer;