import {
  arrayUnion,
  collection,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useReducer, useRef } from "react";
import { db } from "../../../firebase";
import { useDispatch, useSelector } from "react-redux";
import DataTable from "react-data-table-component";
import { number, object, string } from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { months } from "../../../Variables/Months";
import { expenseColumns } from "../../../Variables/DataTableColumns";
import { intialUserData } from "../../../Variables/intialUserData";
import { setUsersList } from "../../Users/Slice/userslist.slice";
import { tableStylesOverride } from "../../../Variables/DataTableStyle";

const Expenses = () => {
  const submitButtonRef = useRef();
  const inputRef = useRef(null);
  const { userList, loggedUser } = useSelector((state) => state);
  const dispatch = useDispatch();
  const [, forceUpdate] = useReducer((x) => x + 1, 0);

  const users =
    userList?.users?.filter((user) => {
      if (!loggedUser?.isAdmin) {
        return user?.id == loggedUser?.id
      }
      return true
    })
    || intialUserData;
  const uniqueUsers = users || intialUserData;

  console?.log(users);
  const expenseUsers =
    users?.flatMap((user) =>
      user?.expenses?.map((expenses) => ({
        ...user,
        expenses: [expenses],
      })),
    ) || [];

  const fetchUser = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    let response = [];
    querySnapshot?.forEach((doc) => {
      const rawExpenses = doc?.data()?.expenses;
      const expenses = Array?.isArray(rawExpenses)
        ? rawExpenses?.map((item) => ({
          name: String(item?.name ?? "Expense"),
          amount: Number(item?.amount ?? 0) || 0,
        }))
        : typeof rawExpenses === "number"
          ? [{ name: "Imported", amount: Number(rawExpenses) || 0 }]
          : [];

      const expenseTotal =
        expenses?.reduce((sum, item) => sum + item?.amount, 0) || 0;
      response?.push({
        id: doc?.id,
        expenses,
        expenseTotal,
        ...doc?.data(),
      });
    });
    dispatch(setUsersList(response));
  };

  // eslint-disable-next-line react-hooks/refs
  const searchValue = inputRef?.current?.value?.toLowerCase()?.trim() || "";

  const filteredUsers =
    expenseUsers?.filter((user) => {
      const search = searchValue?.toLowerCase();

      const nameMatch = user?.name?.toLowerCase()?.includes(search);
      const emailMatch = user?.email?.toLowerCase()?.includes(search);
      const phoneMatch = user?.phone?.toLowerCase()?.includes(search);

      const expenseMatch = user?.expenses?.some((expenseObj) =>
        Object?.entries(expenseObj)?.some(
          ([key, value]) =>
            key !== "createdAt" &&
            `${key} ${value}`?.toLowerCase()?.includes(search?.toLowerCase()),
        ),
      );
      return nameMatch || emailMatch || phoneMatch || expenseMatch;
    }) || expenseUsers;

  const userForShow = filteredUsers?.map((user, index) => ({
    ...user,
    id: String(index),
  }));

  const addexp = async (values, { setSubmitting, resetForm }) => {
    const button = submitButtonRef?.current;
    button?.setAttribute("disabled", "true");
    if (button) button.textContent = "Saving?.?.?.";

    const { userId = "", month = "", amount = "" } = values;

    const user = users?.find((u) => u?.id === userId);

    if (!user) {
      alert("Selected user not found?.");
      button.removeAttribute("disabled");
      if (button) button.textContent = "Add Salary";
      return;
    }

    try {
      await updateDoc(doc(db, "users", userId), {
        expenses: arrayUnion({
          [month]: amount,
          // eslint-disable-next-line react-hooks/purity
          createdAt: Date?.now(),
        }),
      });
      resetForm();
    } catch (error) {
      console?.log(error);
    } finally {
      button.setAttribute("disabled", "true");
      if (button) button.textContent = "Saving?.?.?.";
      setSubmitting(false);
    }

    button.removeAttribute("disabled");
    if (button) button.textContent = "Add Expense";
    fetchUser();
  };

  const AddExpSchema = object({
    userId: string()?.trim()?.required("*please select user"),
    month: string()?.trim()?.required("*select month"),
    amount: number()
      ?.min(0, "Cannot be less than 0")
      ?.required("*Add Expense Amount"),
  });

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-3 sm:p-4 md:p-6 bg-slate-950 text-slate-100 space-y-3 sm:space-y-4 md:space-y-6 min-h-screen">
      {/* Header */}
      <div className="rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/10 bg-slate-900/90 p-3 sm:p-4 md:p-6 shadow-lg">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold">Expense Management</h1>
        <p className="mt-1 sm:mt-2 text-xs text-slate-400">
          Track & manage employee expenses
        </p>
      </div>

      {/* Mobile Layout: Stacked */}
      <div className="space-y-3 sm:space-y-4 lg:grid lg:gap-6 lg:grid-cols-[0.5fr_1.2fr]">

        {/* Form Section - Collapsible on Mobile */}
        <section className="rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/10 bg-slate-900/90 overflow-hidden">
          {/* Hidden checkbox for form toggle */}
          <input id="expense-form-toggle" type="checkbox" className="peer hidden" />

          {/* Mobile Toggle Header */}
          <label
            htmlFor="expense-form-toggle"
            className="w-full lg:hidden flex items-center justify-between p-3 sm:p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <h2 className="text-sm font-semibold">Add Expense</h2>
            <span className="text-xl peer-checked:rotate-180 transition-transform duration-300">▶</span>
          </label>

          {/* Desktop Header - Always visible */}
          <div className="hidden lg:block p-4 md:p-6">
            <h2 className="text-base md:text-lg font-semibold">Add Expense</h2>
          </div>

          {/* Form Content - Show on mobile when checked, always on desktop */}
          <div className="hidden peer-checked:block lg:block">
            <div className="p-3 sm:p-4 md:p-6 pt-0 lg:pt-0">
              <Formik
                initialValues={{
                  userId: "",
                  month: "",
                  amount: "",
                }}
                validationSchema={AddExpSchema}
                onSubmit={addexp}
              >
                <Form className="space-y-3 sm:space-y-4">
                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Select user
                    <Field
                      as="select"
                      name="userId"
                      className="mt-1.5 w-full rounded-lg bg-slate-950/80 px-3 py-2 text-xs sm:text-sm text-slate-100 border border-slate-700 focus:border-indigo-500 focus:outline-none transition-colors"
                    >
                      <option value="">Choose a user</option>
                      {uniqueUsers?.map((user) => (
                        <option key={user?.id} value={user?.id}>
                          {user?.name}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      component="div"
                      name="userId"
                      className="text-red-400 text-xs mt-1"
                    />
                  </label>

                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Month
                    <Field
                      as="select"
                      name="month"
                      className="mt-1.5 w-full rounded-lg bg-slate-950/80 px-3 py-2 text-xs sm:text-sm text-slate-100 border border-slate-700 focus:border-indigo-500 focus:outline-none transition-colors"
                    >
                      <option value="">Select month</option>
                      {months?.map((month) => {
                        return (
                          <option key={month} value={month}>
                            {month}
                          </option>
                        );
                      })}
                    </Field>
                    <ErrorMessage
                      component="div"
                      name="month"
                      className="text-red-400 text-xs mt-1"
                    />
                  </label>

                  <label className="block text-xs sm:text-sm font-medium text-slate-200">
                    Expense amount
                    <Field
                      name="amount"
                      type="number"
                      min="1"
                      placeholder="0.00"
                      className="mt-1.5 w-full rounded-lg bg-slate-950/80 px-3 py-2 text-xs sm:text-sm text-slate-100 border border-slate-700 focus:border-indigo-500 focus:outline-none transition-colors"
                    />
                    <ErrorMessage
                      component="div"
                      name="amount"
                      className="text-red-400 text-xs mt-1"
                    />
                  </label>

                  <button
                    ref={submitButtonRef}
                    type="submit"
                    className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 px-3 py-2.5 text-xs sm:text-sm font-semibold text-white hover:from-indigo-500 hover:to-indigo-400 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                  >
                    Add Expense
                  </button>
                </Form>
              </Formik>
            </div>
          </div>
        </section>

        {/* Table Section */}
        <div className="flex flex-col gap-4">

          <section className="rounded-xl sm:rounded-2xl md:rounded-3xl border border-white/10 bg-slate-900/90 overflow-hidden flex flex-col">
            {/* Header with search */}
            <div className="p-3 sm:p-4 md:p-6 border-b border-white/5">
              <h2 className="text-sm sm:text-base md:text-lg font-semibold mb-3">Expense History</h2>
              <input
                onChange={() => forceUpdate()}
                name="name"
                type="text"
                placeholder="🔍 Search user..."
                className="w-full rounded-lg bg-slate-950/80 px-3 py-2 text-xs sm:text-sm text-slate-100 border border-slate-700 focus:border-indigo-500 focus:outline-none transition-colors"
                ref={inputRef}
              />
            </div>
          </section>

          <div className="overflow-x-auto rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-900/80 p-2 sm:p-4 shadow-xl shadow-slate-950/50">
            <DataTable
              columns={expenseColumns}
              data={userForShow}
              pagination={userForShow?.length > 5}
              highlightOnHover
              theme="dark"
              responsive
              paginationRowsPerPageOptions={[5, 10, 15]}
              paginationPerPage={5}
              customStyles={tableStylesOverride}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
