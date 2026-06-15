import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { usersReducer } from "../Modules/Users/Slice/userslist.slice";
import { loggedUserReducer } from "../Modules/Users/Slice/LoggedUser.slice";
import { userTokenReducer } from "../Modules/Users/Slice/userToken.slice";
import { stateSignIn } from "../Modules/Users/Slice/stateSignIn.slice";
import { stateSignUp } from "../Modules/Users/Slice/stateSignUp.slice";
import { profileModalReducer } from "../Modules/Users/Slice/profileModal.slice";
import { userShowPasswordReducer } from "../Modules/Users/Slice/stateUserList.slice";
import { stateUsersReducer } from "../Modules/DashBoard/Slice/stateUsers.slice";

const rootReducer = combineReducers({
  userList: usersReducer,
  loggedUser: loggedUserReducer,
  userToken: userTokenReducer,
  signInState: stateSignIn,
  signUpState: stateSignUp,
  profileModal: profileModalReducer,
  stateUserList: userShowPasswordReducer,
  userAnalytics: stateUsersReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});
