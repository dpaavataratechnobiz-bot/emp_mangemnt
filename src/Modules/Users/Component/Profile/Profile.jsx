import { useDispatch, useSelector } from "react-redux";
import { AiOutlineUserDelete } from "react-icons/ai";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../../../../firebase";
import { useNavigate } from "react-router-dom";
import { setProfileModal } from "../../Slice/profileModal.slice";
import { clearToken } from "../../Slice/userToken.slice";
import { setLoggedUserData } from "../../Slice/LoggedUser.slice";

export default function App() {
  const dispatch = useDispatch();

  const { loggedUser } = useSelector((state) => state);
  const { profileModal } = useSelector((state) => state);
  console.log(profileModal);
  const toggleModal = (value) => {
    dispatch(setProfileModal(value));
  };
  return (
    <>
      <UserCard
        user={loggedUser}
        isEditOpen={profileModal.profileModal}
        setIsEditOpen={toggleModal}
      />
    </>
  );
}

const UserCard = ({ user, isEditOpen, setIsEditOpen }) => {
  const dispatch = useDispatch();
  const {  loggedUser } = useSelector((state) => state);
  const id = loggedUser?.id;
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!id) return alert("User ID not found. Unable to delete user.");
    const userRef = doc(db, "users", id);
    try {
      await deleteDoc(userRef);
      alert("User deleted successfully.");
      localStorage.removeItem("token");
      dispatch(clearToken());
      navigate("/");
      window.location.reload();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(e.target);

    const updatedUser = {
      ...loggedUser,
      id: id,
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };
    dispatch(setLoggedUserData(updatedUser));
    await updateDoc(doc(db, "users", id), updatedUser);
    form.reset();
    setIsEditOpen(false);
  };

  const handleConfirmDelete = async () => {
    const checkbox = document.getElementById("delete-modal-toggle");
    if (checkbox) checkbox.checked = false;
    await handleDelete();
  };


  const handleCancelDelete = () => {
    const checkbox = document.getElementById("delete-modal-toggle");
    if (checkbox) checkbox.checked = false;
  };
  return (
    <>
      {/* Hidden checkbox for delete modal */}
      <input id="delete-modal-toggle" type="checkbox" className="peer hidden" />

      <div className="mx-auto mt-6 sm:mt-10 max-w-md px-4 sm:px-0 w-full">
        <div className="rounded-2xl sm:rounded-3xl border border-slate-700 bg-slate-900 p-4 sm:p-6 shadow-2xl">
          <h2 className="text-lg sm:text-xl font-bold text-white flex flex-wrap items-center gap-2">
            {user?.name}
            <span
              className={`px-2 py-0.5 text-xs rounded-full font-medium whitespace-nowrap ${
                loggedUser?.isAdmin
                  ? "bg-green-600 text-white"
                  : "bg-gray-600 text-white"
              }`}
            >
              {loggedUser?.isAdmin ? "Admin" : "User"}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 truncate">{user?.email}</p>
          <p className="text-sm sm:text-base text-slate-400">{user?.phone}</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-between mt-6 sm:mt-4">
            <button
              type="button"
              onClick={() => setIsEditOpen(true)}
              className="w-full sm:w-auto rounded-xl bg-indigo-600 px-4 py-2 text-sm sm:text-base text-white hover:bg-indigo-500 transition-colors font-medium cursor-pointer text-center"
            >
              Edit User
            </button>
            <label
              htmlFor="delete-modal-toggle"
              className="w-full sm:w-auto rounded-xl bg-red-600 px-4 py-2 text-sm sm:text-base text-white hover:bg-red-500 transition-colors font-medium flex items-center justify-center gap-2 cursor-pointer"
            >
              Delete User
              <AiOutlineUserDelete size={20} />
            </label>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div className="hidden peer-checked:flex fixed inset-0 z-50 items-center justify-center bg-black/70 backdrop-blur-sm p-4" id="delete-modal-toggle:checked">
        <div
          className="w-full max-w-sm rounded-2xl sm:rounded-3xl border border-slate-700 bg-slate-900 p-4 sm:p-6 text-white shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          aria-describedby="delete-modal-description"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 id="delete-modal-title" className="mb-4 text-lg font-semibold text-white">
            Confirm Delete
          </h3>
          <p id="delete-modal-description" className="mb-6 text-sm sm:text-base text-slate-300">
            Are you sure you want to delete this user? This action cannot be undone.
          </p>
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-2">
            <button
            type="button"
            onClick={handleCancelDelete}
              htmlFor="delete-modal-toggle"
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm sm:text-base text-white hover:bg-slate-600 transition font-medium cursor-pointer text-center"
            >
              No
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm sm:text-base text-white hover:bg-red-500 transition font-medium"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal - Using Redux for state */}
      {isEditOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 z-50"
          onClick={() => setIsEditOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-slate-900 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-6 text-lg sm:text-xl font-semibold text-white">Edit User</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-slate-300">Name</label>
                <input
                  name="name"
                  defaultValue={user?.name}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Email</label>
                <input
                  name="email"
                  type="email"
                  defaultValue={user?.email}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Phone</label>
                <input
                  name="phone"
                  defaultValue={user?.phone}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="rounded-lg bg-slate-700 px-4 py-2 text-sm text-white hover:bg-slate-600 transition-colors font-medium"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-500 transition-colors font-medium"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
