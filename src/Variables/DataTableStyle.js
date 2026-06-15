

export const tableStylesOverride = {
  table: {
    style: {
      backgroundColor: "#0f172a",
      minWidth: "800px", // Forces horizontal scrollbar on narrower viewports

    },
  },

  rows: {
    style: {
      backgroundColor: "#0f172a",
      color: "#ffffff",
      minHeight: "48px",
      borderBottomStyle: "solid",
      borderBottomWidth: "1px",
      borderBottomColor: "#1e293b",
    },

    highlightOnHoverStyle: {
      backgroundColor: "#0f172a", // same as row bg, very subtle with opacity change via cursor pointer
      cursor: "pointer",
      transitionDuration: "0.12s",
      transitionProperty: "background-color",
      opacity: 0.8,
    },
  },

  cells: {
    style: {
      backgroundColor: "transparent",
    },
  },
  tableWrapper: {
    style: {
      display: "block",
      maxHeight: "400px", // Forces vertical scrollbar when content overflows
      overflowY: "auto", // Smooth vertical scrolling
      overflowX: "auto", // Smooth horizontal scrolling
    },
  },
  pagination: {
    style: {
      backgroundColor: "#0f172a",
      color: "#94a3b8",
          // pagination
      minHeight: "56px",
      borderTopStyle: "solid",
      borderTopWidth: "1px",
      borderTopColor: "#1e293b",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
  },
  paginationWrapper: {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%",
    },
  },
};

