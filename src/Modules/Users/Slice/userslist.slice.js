import { createSlice } from "@reduxjs/toolkit";

const initialUsers = [
  {
    id: "",
    name: "",
    salary: [
      {
        January: 0,
        createdAt: 0,
      },
    ],
    expenses: [
      {
        January: 0,
        createdAt: 0,
      },
    ],
  },
];

export const userSlice = createSlice({
  name: "usersList",
  initialState: { users: initialUsers },
  reducers: {
    setUsersList(state, action) {
      state.users = action.payload;
    },
  },
});
// action
export const { setUsersList } = userSlice.actions;
//reducer
export const usersReducer = userSlice.reducer;
