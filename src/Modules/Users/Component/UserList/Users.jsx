/* eslint-disable react-hooks/refs */
import { useEffect, useReducer, useRef } from "react";
import { db } from "../../../../firebase";
import {
  addDoc,
  collection,
  getDocs,
  or,
  query,
  where,
} from "firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import bcrypt from "bcryptjs";
import DataTable, { createTheme } from "react-data-table-component";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { object, string } from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { intialUserData } from "../../../../Variables/intialUserData";
import { setShowPasswordUser } from "../../Slice/stateUserList.slice";
import { setUsersList } from "../../Slice/userslist.slice";
import { IoMdClose } from "react-icons/io";
import { userColumns } from "../../../../Variables/DataTableColumns";
import { tableStylesOverride } from "../../../../Variables/DataTableStyle";

createTheme("dark", {
  text: {
    primary: "#0f172a",
    secondary: "#94a3b8",
  },
  background: {
    default: "#0f172a", // slate-900
  },
  context: {
    background: "#1e293b",
    text: "#ffffff",
  },
  divider: {
    default: "#334155",
  },
  action: {
    button: "rgba(255,255,255,0.54)",
    hover: "rgba(255,255,255,0.08)",
    disabled: "rgba(255,255,255,0.12)",
  },
});

// Fixes row backgrounds and ensures dropdowns can display beyond bounds
const Users = () => {
  const dispatch = useDispatch();
  const { stateUserList, userList, loggedUser } = useSelector((state) => state);
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  const formikRef = useRef(null);
  const inputRef = useRef(null);

  const users =
    userList.users.filter((user) => {
      if (!loggedUser?.isAdmin) {
        return user.id == loggedUser?.id;
      }
      return true;
    }) || intialUserData;

  const searchValue = inputRef.current?.value?.toLowerCase().trim() || "";

  const filteredUsers =
    users.filter((user) => {
      const search = searchValue.toLowerCase();
      const nameMatch = user.name?.toLowerCase().includes(search);
      const emailMatch = user.email?.toLowerCase().includes(search);
      const phoneMatch = user.phone?.toLowerCase().includes(search);
      const salaryMatch = String(user.salary || "").includes(search);

      const expenseMatch = user.expenses?.some(
        (e) =>
          e.name?.toLowerCase().includes(search) ||
          String(e.amount).includes(search),
      );
      return (
        nameMatch || emailMatch || phoneMatch || salaryMatch || expenseMatch
      );
    }) || users;

  const fetchUser = async () => {
    try {
      const q = collection(db, "users");
      let querySnapshot = await getDocs(q);
      const response = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      dispatch(
        setUsersList(Array.isArray(response) ? response : [response])
      );
    } catch (error) {
      console.log(error);
    }
  };

  const closeModal = () => {
    if (formikRef.current) {
      formikRef.current.resetForm();
    }
    const modal = document.getElementById("add-user-modal");
    if (modal) modal.checked = false;
  };

  const addUser = async (values, { setSubmitting, resetForm }) => {
    try {
      const { name, phone, description, email, password } = values;
      const q = query(
        collection(db, "users"),
        or(where("phone", "==", phone), where("email", "==", email)),
      );
      const snap = await getDocs(q);

      if (!snap.empty) {
        alert("An account was found with that phone number or email");
        return;
      }

      const passwordHash = password ? bcrypt.hashSync(password, 10) : null;

      await addDoc(collection(db, "users"), {
        name,
        email,
        phone,
        description,
        expenses: [],
        salary: 0,
        passwordHash,
        isAdmin: false,
      });

      await fetchUser();
      resetForm();
      closeModal();
    } catch (error) {
      console.error("Error adding user: ", error);
      alert("Something went wrong while saving the user.");
    } finally {
      setSubmitting(false);
    }
  };

  const AddUserSchema = object({
    name: string()
      .trim()
      .required("*Name is required")
      .min(3, "*Name must be at least 3 characters")
      .matches(/^[A-Za-z ]+$/, "*Name can only contain letters and spaces"),
    phone: string()
      .trim()
      .required("*Phone number is required")
      .matches(/^[0-9]{10}$/, "*Phone number must be exactly 10 digits"),
    email: string()
      .trim()
      .lowercase()
      .email("*Enter a valid email address")
      .required("*Email is required"),
    password: string()
      .required("*Password is required")
      .min(8, "*Password must be at least 8 characters")
      .matches(/[a-z]/, "*Password must contain at least one lowercase letter")
      .matches(/[A-Z]/, "*Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "*Password must contain at least one number")
      .matches(
        /[^A-Za-z0-9]/,
        "*Password must contain at least one special character",
      ),
  });

  const changeVisiblity = () => {
    dispatch(setShowPasswordUser(!stateUserList.showPassword));
  };

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userList.loggedUserdata?.id]);

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6 bg-slate-950 text-slate-100 rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-900/50 relative">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h2 className="text-lg sm:text-xl font-semibold">{loggedUser?.isAdmin ? "User List" : "User Data"}</h2>
        {loggedUser?.isAdmin &&
          <label
            htmlFor="add-user-modal"
            className="cursor-pointer rounded-full bg-indigo-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow hover:bg-indigo-400 transition-colors whitespace-nowrap"
          >
            Add User
          </label>
        }
      </div>
      <div className="flex justify-end">
        <input
          onChange={() => forceUpdate()}
          name="search"
          type="text"
          placeholder="Search..."
          className="w-full sm:w-64 rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 transition-colors"
          ref={inputRef}
        />
      </div>

      <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-900/80 p-2 sm:p-4 shadow-xl shadow-slate-950/50">
        <DataTable
          columns={userColumns}
          data={filteredUsers}
          pagination={filteredUsers?.length > 5}
          highlightOnHover
          theme="dark"
          responsive
          paginationRowsPerPageOptions={[5, 10, 15]}
          paginationPerPage={5}
          customStyles={tableStylesOverride}
        />
      </div>

      <input id="add-user-modal" type="checkbox" className="peer hidden" />

      <div
        className="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 p-4 peer-checked:flex overflow-y-auto"
        onClick={closeModal}
      >
        <Formik
          innerRef={formikRef}
          initialValues={{
            name: "",
            phone: "",
            email: "",
            password: "",
            description: "",
          }}
          validationSchema={AddUserSchema}
          onSubmit={addUser}
        >
          {({ isSubmitting, resetForm }) => (
            <Form
              className="w-full max-w-2xl rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950 p-4 sm:p-6 shadow-2xl shadow-slate-950/80 z-10 my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-row items-start sm:items-center justify-between pb-4 gap-3">
                <h3 className="text-lg font-semibold text-white">
                  Add New User
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    closeModal();
                  }}
                  className="cursor-pointer rounded-full bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 ring-1 ring-white/10 hover:bg-slate-800 transition-colors"
                >
                  <IoMdClose />
                </button>
              </div>

              <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 max-h-[50vh] overflow-y-auto overflow-x-hidden pr-1">
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                  Name
                  <Field
                    name="name"
                    type="text"
                    placeholder="Enter full name"
                    className="rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 m-0.25 max-w-[78vw] "
                  />
                  <ErrorMessage
                    component="div"
                    name="name"
                    className="invalid-feedback text-red-400 text-xs"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                  Email
                  <Field
                    name="email"
                    type="email"
                    placeholder="Enter email"
                    className="rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 m-0.25 max-w-[78vw]"
                  />
                  <ErrorMessage
                    component="div"
                    name="email"
                    className="invalid-feedback text-red-400 text-xs"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                  Phone
                  <Field
                    name="phone"
                    type="tel"
                    placeholder="10 digit number"
                    className="rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 m-0.25 max-w-[78vw]"
                  />
                  <ErrorMessage
                    component="div"
                    name="phone"
                    className="invalid-feedback text-red-400 text-xs"
                  />
                </label>
                <label className=" flex flex-col gap-2 text-sm font-medium text-slate-200">
                  Password
                  <div className="relative">
                    <Field
                      id="password"
                      name="password"
                      type={stateUserList.showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Min 8 characters"
                      className="rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 m-0.25 max-w-[78vw]"
                    />
                    <button
                      type="button"
                      onClick={changeVisiblity}
                      className="absolute inset-y-0 right-0 top-0 flex items-center pr-4 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    >
                      {stateUserList.showPassword ? (
                        <FaEyeSlash size={18} />
                      ) : (
                        <FaEye size={18} />
                      )}
                    </button>
                  </div>
                  <ErrorMessage
                    component="div"
                    name="password"
                    className="invalid-feedback text-red-400 text-xs"
                  />
                </label>
                <label className="col-span-full flex flex-col gap-2 text-sm font-medium text-slate-200">
                  Description
                  <Field
                    name="description"
                    as="textarea"
                    rows={3}
                    placeholder="Enter description"
                    className="m-0.25 max-w-[78vw] rounded-2xl bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-1 outline-white/10 focus:outline-indigo-400 resize-none"
                  />
                  <ErrorMessage
                    component="div"
                    name="description"
                    className="invalid-feedback text-red-400 text-xs"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-2">
                <button
                  type="button"
                  className="cursor-pointer rounded-2xl bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10 hover:bg-slate-700 transition-colors"
                  onClick={() => {
                    resetForm();
                    closeModal();
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? "Saving..." : "Save User"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Users;