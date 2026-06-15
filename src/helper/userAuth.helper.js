import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const authHelper = async () => {
  const token = localStorage.getItem("token");
  if (!token) return false;
  const decoded = decode(token);

  const q = doc(db, "users", decoded);
  const docSnap = await getDoc(q);
  // console.log(docSnap.data());
  const data = { ...docSnap.data(), id: decoded };
  return data;
};

export const encode = (token) => {
  //   let tokenString = "Dhruv";
  const saltRound = Number(import.meta.env.VITE_SALT_ROUND) || 5;

  for (let i = 1; i <= saltRound; i++) {
    token = btoa(token);
  }
  return token;
};

export const decode = (decoded) => {
  //   let decoded = "Vm14a01HRXlTWGxXYkdoV1lrZDRXVlpyVWtKUFVUMDk=";
  const saltRound = Number(import.meta.env.VITE_SALT_ROUND) || 5;
  for (let i = 1; i <= saltRound; i++) {
    decoded = atob(decoded);
  }
  return decoded;
};
