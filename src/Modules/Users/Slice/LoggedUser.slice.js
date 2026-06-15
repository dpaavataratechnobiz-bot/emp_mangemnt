import { createSlice } from "@reduxjs/toolkit";

const intialStateLoggedUser = {
  email: "",
  name: "",
  isAdmin: false,
  id: "",
  phone: "",
};

export const loggedUserSlice = createSlice({
    name: "loggedUser",
    initialState: intialStateLoggedUser,
    reducers: {
    setLoggedUserData(state, action) {
      state.email = action.payload.email;
      state.name = action.payload.name;
      state.isAdmin = action.payload.isAdmin;
      state.id = action.payload.id;
      state.phone = action.payload.phone;
    },
  },
})

// action
export const { setLoggedUserData } = loggedUserSlice.actions;
// reducer
export const loggedUserReducer = loggedUserSlice.reducer;
