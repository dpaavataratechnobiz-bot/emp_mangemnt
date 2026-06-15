import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect } from "react";
import { db } from "../../../firebase";
import { useDispatch, useSelector } from "react-redux";
import { months } from "../../../Variables/Months";
import { loading, seterrordata, setUserData } from "../Slice/stateUsers.slice";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

const DashBoard = () => {
  const dispatch = useDispatch();
  const { users, isLoading, error } = useSelector(
    (selector) => selector?.userAnalytics,
  );

  const userId = useSelector(
    (selector) => selector?.loggedUser?.id,
  );
  // const userList = useSelector(
  //   (selector) => selector?.userList,
  // );
  const { loggedUser } = useSelector((selector) => selector);
  const setUsers = (usersData) => {
    dispatch(setUserData(usersData));
  };
  const setLoading = (state) => {
    dispatch(loading(state));
  };
  const setError = (state) => {
    dispatch(seterrordata(state));
  };


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        if (loggedUser?.isAdmin) {
          const usersRef = collection(db, "users");
          const snapshot = await getDocs(usersRef);

          const allUsers = snapshot.docs.map((doc) => {
            const data = doc.data();

            return {
              id: doc.id,
              name: String(data?.name ?? "Unknown"),
              salary: data?.salary || [],
              expenses: data?.expenses || [],
            };
          });

          setUsers(allUsers);
          setError(null);
        } else {
          const userRef = doc(db, "users", userId);
          const userSnap = await getDoc(userRef);

          if (userSnap?.exists()) {
            const data = userSnap?.data();
            setUsers([
              {
                id: userSnap?.id,
                name: String(data?.name ?? "Unknown"),
                salary: data?.salary || [],
                expenses: data?.expenses || [],
              },
            ]);

            setError(null);
          } else {
            setUsers([]);
            setError("User not found");
          }
        }
      } catch (err) {
        console.error("Error fetching user:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId || loggedUser?.isAdmin) {
      fetchUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, loggedUser?.isAdmin]);


  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-6 min-h-screen">
        <div className="text-slate-300 text-lg">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-6 min-h-screen">
        <div className="text-red-400 text-lg">Error: {error}</div>
      </div>
    );
  }

  const monthMap = {};

  const addData = (data, type) => {
    data?.forEach((item) => {
      const month = Object.keys(item).find((k) => k !== "createdAt");
      const value = item?.[month] || 0;

      if (!monthMap[month]) {
        monthMap[month] = {
          month,
          salary: 0,
          expenses: 0,
        };
      }

      monthMap[month][type] += value;
    });
  };

  //
  users?.forEach((el) => {
    addData(el?.salary, "salary");
    addData(el?.expenses, "expenses");
  });

  console.log("users", users);


  const monthWiseSalaryAndExpenses = Object.values(monthMap).sort(
    (a, b) => months?.indexOf(a?.month) - months.indexOf(b?.month)
  );
  console.log("monthWiseSalaryAndExpenses", monthWiseSalaryAndExpenses);

  const currentMonth = new Date().toLocaleString("en-US", { month: "long" });

  const result =
    monthWiseSalaryAndExpenses?.length > 0
      ? (() => {
        const lastIndex = monthWiseSalaryAndExpenses?.findLastIndex(
          (i) => i?.month === currentMonth
        );

        return lastIndex !== -1
          ? lastIndex
          : monthWiseSalaryAndExpenses?.length - 1;
      })()
      : -1;

  const selected =
    result !== -1 ? monthWiseSalaryAndExpenses[result] : null;
  const labels = monthWiseSalaryAndExpenses?.map((i) => i.month);
  const salaryData = monthWiseSalaryAndExpenses?.map((i) => i.salary);
  const expensesData = monthWiseSalaryAndExpenses?.map((i) => i.expenses);
  console.log("selected", selected);
  const lineData = {
    labels,
    datasets: [
      {
        label: "Salary Per month",
        data: salaryData,
        backgroundColor: "#60a5fa",
      },
    ],
  };

  const barData = {
    labels,
    datasets: [
      {
        label: "Expenses",
        data: expensesData,
        backgroundColor: "#f97316",
      },
    ],
  };


  const compareData = {
    labels,
    datasets: [
      {
        label: "Salary",
        data: salaryData,
        backgroundColor: "#60a5fa",
      },
      {
        label: "Expenses",
        data: expensesData,
        backgroundColor: "#f97316",
      },
    ],
  };

  const pieData = {
    labels: selected
      ? [`Salary of ${selected?.month}`, `Expenses of ${selected?.month}`]
      : ["Salary", "Expenses"],

    datasets: [
      {
        data: selected
          ? [selected?.salary || 0, selected?.expenses || 0]
          : [0, 0],

        backgroundColor: ["#60a5fa", "#f97316"],
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const ratio = {
    plus: Number(Math.max(selected?.salary - selected?.expenses, 0)),
    minus: Number(Math.max(selected?.expenses - selected?.salary, 0)),
  };
  console.log(selected)
  const isNeutral = ratio.plus == 0 && ratio.minus == 0;

  return (
    <div className="p-6">
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h3 className="text-sm font-medium text-slate-300">Salary of {selected?.month}</h3>
          <div className="mt-2 text-3xl font-semibold">
            ₹{selected?.salary?.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h3 className="text-sm font-medium text-slate-300">Expenses of {selected?.month}</h3>
          <div className="mt-2 text-3xl font-semibold">
            ₹{selected?.expenses?.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h3 className="text-sm font-medium text-slate-300">
            Salary and Exp. Ration of {selected?.month}
          </h3>
          <div>
            <div
              className={`mt-2 text-3xl font-semibold ${isNeutral
                ? "text-white"
                : ratio.plus > ratio.minus
                  ? "text-green-300"
                  : "text-red-400"
                }`}
            >
              ₹{ratio.plus || ratio.minus || 0}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="col-span-1 rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h4 className="mb-2 text-sm font-medium text-slate-300">
            Salary Per Monthly (in Rupees ₹)
          </h4>
          <Bar data={lineData} />
        </div>

        <div className="col-span-1 rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h4 className="mb-2 text-sm font-medium text-slate-300">
            Salary / Expenses Per Monthly (in Rupees ₹)
          </h4>
          <Bar data={barData} />
        </div>

        <div className="col-span-1 rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h4 className="mb-2 text-sm font-medium text-slate-300">
            Salary-Expenses Compare Per Monthly (in Rupees ₹)
          </h4>
          <Bar data={compareData} />
        </div>

        <div className="col-span-1 rounded-2xl bg-slate-900/80 p-4 text-slate-100 shadow">
          <h4 className="mb-2 text-sm font-medium text-slate-300">
            Totals (Pie)
          </h4>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
