import { createSlice } from "@reduxjs/toolkit";

const intialStateUserToken = {
  token: "",
};

const userTokenSlice = createSlice({
    name: "userToken",
    initialState: intialStateUserToken,
    reducers: {
    setUserToken(state, action) {
      state.token = action.payload;
    },
    clearToken(state) {
      state.token = "";
    },
  },
})

//action
export const { setUserToken, clearToken } = userTokenSlice.actions;
// reducer
export const userTokenReducer = userTokenSlice.reducer;