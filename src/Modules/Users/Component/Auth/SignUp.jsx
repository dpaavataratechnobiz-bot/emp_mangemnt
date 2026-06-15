import {
  addDoc,
  collection,
  getDocs,
  or,
  query,
  where,
} from "firebase/firestore";
import { useRef } from "react";
import { db } from "../../../../firebase";
// import { setCPasswordSignIn, setPasswordSignUp } from "../../../../rtk/data.slice";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import bcrypt from "bcryptjs";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { object, ref, string } from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { setConfirmPasswordSignUp, setPasswordSignUp } from "../../Slice/stateSignUp.slice";

const SignUp = () => {
  const submitButtonRef = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {signUpState} = useSelector((state) => state);


  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    const submitButton = submitButtonRef.current;
    submitButton?.setAttribute("disabled", "true");
    if (submitButton) submitButton.textContent = "Signing up...";

    const {
      phone = "",
      name = "",
      email = "",
      password = "",
      // cpassword = "",
    } = values;

    try {
      const q = query(
        collection(db, "users"),
        or(where("phone", "==", phone), where("email", "==", email)),
      );
      const snap = await getDocs(q);
      if (!snap.empty) {
        alert("Account already exists with that phone number or email.");
        return;
      }

      const passwordHash = bcrypt.hashSync(password, 10);
      await addDoc(collection(db, "users"), {
        name,
        email,
        phone,
        passwordHash,
        isAdmin: false,
      });

      alert("User created successfully.");
      resetForm();
      navigate(`/login?email=${encodeURIComponent(email)}`);
    } catch (err) {
      console.error(err);
      alert("Signup failed. Please try again.");
    } finally {
      submitButton?.removeAttribute("disabled");
      if (submitButton) submitButton.textContent = "Sign Up";
      setSubmitting(false);
    }
  };

  const changeVisiblity = (type) => {
    if (type == "password") {
      return dispatch(setPasswordSignUp(!signUpState?.showPassword));
    }
    dispatch(setConfirmPasswordSignUp(!signUpState.showConfirmPassword));
  };

  const signUpSchema = object({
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
    cpassword: string()
      .required("*Please confirm your password")
      .oneOf([ref("password")], "*Passwords must match"),
  });

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-slate-950 text-slate-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Enter your name, phone, and password to register.
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-8 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.9)] backdrop-blur-xl">
          <Formik
            initialValues={{
              name: "",
              phone: "",
              email: "",
              password: "",
              cpassword: "",
            }}
            validationSchema={signUpSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm/6 font-medium text-slate-100"
                >
                  Full name
                </label>
                <div className="mt-2">
                  <Field
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={`block w-full rounded-2xl bg-slate-800/80 px-3 py-3 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6`}
                  />
                  <ErrorMessage
                    component="div"
                    name="name"
                    className="invalid-feedback text-red-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm/6 font-medium text-slate-100"
                >
                  Phone number
                </label>
                <div className="mt-2">
                  <Field
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="block w-full rounded-2xl bg-slate-800/80 px-3 py-3 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6"
                  />
                  <ErrorMessage
                    component="div"
                    name="phone"
                    className="invalid-feedback text-red-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-slate-100"
                >
                  Email
                </label>
                <div className="mt-2">
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="block w-full rounded-2xl bg-slate-800/80 px-3 py-3 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6"
                  />
                  <ErrorMessage
                    component="div"
                    name="email"
                    className="invalid-feedback text-red-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm/6 font-medium text-slate-100"
                  >
                    Password
                  </label>
                </div>
                <div className="mt-2 relative">
                  <Field
                    id="password"
                    name="password"
                    type={signUpState?.showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="block w-full rounded-2xl bg-slate-800/80 px-3 py-3 pr-12 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6"
                  />
                  <button
                    type="button"
                    onClick={() => changeVisiblity("password")}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    {signUpState.showPassword ? (
                      <FaEyeSlash size={18} />
                    ) : (
                      <FaEye size={18} />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  component="div"
                  name="password"
                  className="invalid-feedback text-red-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cpassword"
                    className="block text-sm/6 font-medium text-slate-100"
                  >
                    Confirm Password
                  </label>
                </div>
                <div className="mt-2 relative">
                  <Field
                    id="cpassword"
                    name="cpassword"
                    type={signUpState?.showConfirmPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="block w-full rounded-2xl bg-slate-800/80 px-3 py-3 pr-12 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6"
                  />

                  <button
                    type="button"
                    onClick={() => changeVisiblity("cpassword")}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    {signUpState.showConfirmPassword ? (
                      <FaEyeSlash size={18} />
                    ) : (
                      <FaEye size={18} />
                    )}
                  </button>
                </div>
                <ErrorMessage
                  component="div"
                  name="cpassword"
                  className="invalid-feedback text-red-400"
                />
              </div>

              <div>
                <button
                  type="submit"
                  ref={submitButtonRef}
                  className="cursor-pointer flex w-full justify-center rounded-2xl bg-gradient-to-r from-slate-700 via-indigo-600 to-slate-700 px-3 py-3 text-sm/6 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-slate-600 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:opacity-60"
                >
                  Sign Up
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
