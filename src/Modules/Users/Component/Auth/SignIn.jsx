import { useDispatch, useSelector } from "react-redux";
import {  useRef } from "react";
import { useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../../../firebase";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import { encode } from "../../../../helper/userAuth.helper";
import { object, string } from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { setUserToken } from "../../Slice/userToken.slice";
import { setPasswordSignIn } from "../../Slice/stateSignIn.slice";

const SignIn = () => {
  const dispatch = useDispatch();
  const submitButtonRef = useRef(null);
  const navigate = useNavigate();
  const {signInState} = useSelector((state) => state);


  const handleSubmit = async (values, { setSubmitting }) => {
    const submitButton = submitButtonRef?.current;
    submitButton?.setAttribute("disabled", "true");
    if (submitButton) submitButton.textContent = "Signing in...";
    const email = values?.email || "";
    const password = values?.password || "";

    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      const snap = await getDocs(q);
      if (snap.empty) {
        alert("No account found with that email");
        return;
      }
      const doc = snap.docs[0];
      const data = doc.data();
      const hash = data?.passwordHash;
      if (!hash) {
        alert("This account has no password set.");
        return;
      }

      const ok = bcrypt.compareSync(password, hash);
      if (!ok) {
        alert("Invalid credentials");
        return;
      }

      let token = encode(doc.id);
      localStorage.setItem("token", token);
      dispatch(setUserToken(token));
      navigate("/");
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Login failed");
    } finally {
      submitButton?.removeAttribute("disabled");
      if (submitButton) submitButton.textContent = "Sign in";
      setSubmitting(false);
    }
  };

  const changeVisiblity = () => {
    dispatch(setPasswordSignIn(!signInState?.showPassword));
  };

  const signInSchema = object({
    email: string()
      .trim()
      .lowercase()
      .email("*Enter a valid email address")
      .required("*Email is required"),
    password: string()
      .trim()
      .min(8, "*Password must be at least 8 characters")
      .required("*Password is required"),
  });

  const getInitialEmail = () => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    return urlParams.get("email") || "";
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-slate-950 text-slate-100">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/90 p-8 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.9)] backdrop-blur-xl">
          <Formik
            initialValues={{ email: getInitialEmail(), password: "" }}
            validationSchema={signInSchema}
            onSubmit={handleSubmit}
            validateOnChange={true}
            validateOnBlur={true}
            validateOnMount={true}
          >
            <Form className="space-y-6">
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
                    required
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
                    type={signInState?.showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    className="block w-full rounded-2xl bg-slate-800/80 px-3 py-3 pr-12 text-base text-slate-100 shadow-sm outline-1 outline-white/10 placeholder:text-slate-500 focus:outline-2 focus:outline-indigo-400 sm:text-sm/6"
                  />

                  <button
                    type="button"
                    onClick={() => changeVisiblity()}
                    className="cursor-pointer absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {signInState?.showPassword ? (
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
                <button
                  ref={submitButtonRef}
                  type="submit"
                  className="cursor-pointer flex w-full justify-center rounded-2xl bg-gradient-to-r from-slate-700 via-indigo-600 to-slate-700 px-3 py-3 text-sm/6 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-slate-600 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:opacity-60"
                >
                  Sign in
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
