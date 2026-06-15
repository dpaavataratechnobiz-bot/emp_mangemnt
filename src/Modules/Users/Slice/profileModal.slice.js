import { createSlice } from "@reduxjs/toolkit";

const intialState = {
  profileModal: false,
};

const profileModalSlice = createSlice({
    name: "profileModal",
    initialState: intialState,
    reducers: {
        setProfileModal(state, action) {
            state.profileModal = action.payload;
            console.log(state.profileModal);
        },
    },
})

export const {setProfileModal} = profileModalSlice.actions;
export const profileModalReducer = profileModalSlice.reducer;


