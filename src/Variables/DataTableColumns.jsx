import { ExpandableText } from "../Component/ExpandableText";

export const userColumns = [
  {
    name: "Name",
    selector: (row) => row?.name,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.name} id={`name-${row?.id}`} maxLength={16} />,
  },
  {
    name: "Email",
    selector: (row) => row?.email,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.email} id={`email-${row?.id}`} maxLength={14} />,
  },

  {
    name: "Phone",
    selector: (row) => row?.phone,
    cell: (row) => <ExpandableText text={row?.phone} id={`phone-${row?.id}`} maxLength={12} />,
  },
  {
    name: "Salary",
    sortable: true,
    cell: (row) => {
      // Handles your custom array object structures smoothly
      if (Array.isArray(row?.salary) && row?.salary.length > 0) {
        const salaryLines = row?.salary.map((item) => {
          const monthKey = Object.keys(item).find((k) => k !== "createdAt");
          return monthKey ? `${monthKey}: ₹${item[monthKey]}` : null;
        }).filter(Boolean);

        return <ExpandableText text={salaryLines.join("\n")} id={`salary-${row?.id}`} maxLength={16} />;
      }

      const fallbackText = row?.salary ? `Base: ₹${row?.salary}` : "No Record";
      return <ExpandableText text={fallbackText} id={`salary-${row?.id}`} maxLength={16} />;
    },
  },
  {
    name: "Expenses",
    sortable: true,
    cell: (row) => {
      // Handles your custom array object structures smoothly
      if (Array.isArray(row?.expenses) && row?.expenses.length > 0) {
        const expenseLines = row?.expenses.map((item) => {
          const monthKey = Object.keys(item).find((k) => k !== "createdAt");
          return monthKey ? `${monthKey}: ₹${item[monthKey]}` : null;
        }).filter(Boolean);

        return <ExpandableText text={expenseLines.join("\n")} id={`expenses-${row?.id}`} maxLength={16} />;
      }

      const fallbackText = row?.expenses ? `Base: ₹${row?.expenses}` : "No Record";
      return <ExpandableText text={fallbackText} id={`expenses-${row?.id}`} maxLength={16} />;
    },
  },
];

export const salaryColumns = [
  {
    name: "Name",
    selector: (row) => row?.name,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.name} id={`name-${row?.id}`} maxLength={16} />,
  },
  {
    name: "Email",
    selector: (row) => row?.email,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.email} id={`email-${row?.id}`} maxLength={14} />,

  },
  {
    name: "phone",
    selector: (row) => row?.phone,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.phone} id={`phone-${row?.id}`} maxLength={12} />,

  },
  {
    name: "Salary",
    sortable: true,
    cell: (row) => {
      // Handles your custom array object structures smoothly
      if (Array.isArray(row?.salary) && row?.salary.length > 0) {
        const salaryLines = row?.salary.map((item) => {
          const monthKey = Object.keys(item).find((k) => k !== "createdAt");
          return monthKey ? `${monthKey}: ₹${item[monthKey]}` : null;
        }).filter(Boolean);

        return <ExpandableText text={salaryLines.join("\n")} id={`salary-${row?.id}`} maxLength={16} />;
      }

      const fallbackText = row?.salary ? `Base: ₹${row?.salary}` : "No Record";
      return <ExpandableText text={fallbackText} id={`salary-${row?.id}`} maxLength={16} />;
    },
  },
];

export const expenseColumns = [
  {
    name: "Name",
    selector: (row) => row?.name,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.name} id={`name-${row?.id}`} maxLength={16} />,
  },
  {
    name: "Email",
    selector: (row) => row?.email,
    sortable: true,
    cell: (row) => <ExpandableText text={row?.email} id={`email-${row?.id}`} maxLength={14} />,
  },

  {
    name: "Phone",
    selector: (row) => row?.phone,
    cell: (row) => <ExpandableText text={row?.phone} id={`phone-${row?.id}`} maxLength={12} />,
  },
  {
    name: "Expenses",
    sortable: true,
    cell: (row) => {
      // Handles your custom array object structures smoothly
      if (Array.isArray(row?.expenses) && row?.expenses.length > 0) {
        const expenseLines = row?.expenses.map((item) => {
          const monthKey = Object.keys(item).find((k) => k !== "createdAt");
          return monthKey ? `${monthKey}: ₹${item[monthKey]}` : null;
        }).filter(Boolean);

        return <ExpandableText text={expenseLines.join("\n")} id={`expenses-${row?.id}`} maxLength={16} />;
      }

      const fallbackText = row?.expenses ? `Base: ₹${row?.expenses}` : "No Record";
      return <ExpandableText text={fallbackText} id={`expenses-${row?.id}`} maxLength={16} />;
    },
  },
];