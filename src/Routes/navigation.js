import DashBoard from "../Modules/DashBoard/Component/DashBoard";
import Expenses from "../Modules/Expense/Component/Expenses";
import Landing from "../Modules/Landing/Component/Home";
import Profile from "../Modules/Users/Component/Profile/Profile";
import Salary from "../Modules/Salary/Component/Salary";
import SignIn from "../Modules/Users/Component/Auth/SignIn";
import SignUp from "../Modules/Users/Component/Auth/SignUp";
import Users from "../Modules/Users/Component/UserList/Users";

export const NavigationRoutes = [
  { path: "/", component: Landing },
  { path: "/signup", component: SignUp },
  { path: "/login", component: SignIn },
  { path: "/dashboard", component: DashBoard, private: true },
  { path: "/users", component: Users, private: true },
  { path: "/salary", component: Salary, private: true },
  { path: "/expenses", component: Expenses, private: true },
  { path: "/profile", component: Profile, private: true },
];
