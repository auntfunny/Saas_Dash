import { useAuth } from "../context/AuthContext";

/**
 * Function: ProfileSettings
 * Purpose: Shows Profile settings box
 * @param {null}
 * @returns {object} React object
 */

function ProfileSettings() {
  const { user, setUser } = useAuth();

  //Changes user Full Name when a form is submitted
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const changedUser = {
      ...user,
      fullName: formData.get("fullName"),
    };
    setUser(changedUser);

    localStorage.setItem("currentUser", JSON.stringify(changedUser));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-evenly gap-4 p-4 lg:p-6 w-xs lg:w-lg min-h-80 border border-gray-200 bg-white rounded-2xl shadow-lg dark:bg-accDarkBG1 dark:border-gray-700 transition-colors duration-300 ease-in-out"
    >
      <div className="flex items-center gap-2">
        <div className="flex justify-center items-center w-14 h-14 rounded-lg bg-accPurple1 text-accPurple2 dark:bg-accPurple2 dark:text-accPurple1 transition-colors duration-300 ease-in-out">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-8"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-semibold dark:text-white transition-colors duration-300 ease-in-out">
            Profile Settings
          </h3>
          <p className="hidden lg:block text-gray-500">
            Manage your public identity
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-1 w-full dark:text-white transition-colors duration-300 ease-in-out">
        <label htmlFor="fullName">Display Name</label>
        <input
          defaultValue={user.fullName}
          type="text"
          name="fullName"
          id="fullName"
          className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:inset-ring-1 focus:inset-ring-accPurple2 dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300 ease-in-out"
        />
      </div>
      <div className="flex flex-col gap-1 w-full dark:text-white transition-colors duration-300 ease-in-out">
        <label htmlFor="emailAddress">Email Address</label>
        <input
          value={user.email}
          disabled
          type="text"
          name="emailAddress"
          id="emailAddress"
          className="p-2 border border-gray-300 bg-gray-100 text-gray-500 rounded-lg focus:outline-none focus:inset-ring-1 focus:inset-ring-accPurple2 dark:bg-gray-900 dark:border-gray-700 transition-colors duration-300 ease-in-out"
        />
      </div>
      <hr className="border-gray-200 border my-4 dark:border-gray-700 transition-colors duration-300 ease-in-out" />
      <div className="flex justify-between w-full items-center">
        <p className="text-gray-500 text-sm italic">
          Last updated: {user.updated}
        </p>
        <button
          type="submit"
          className="flex gap-4 justify-center items-center text-sm lg:text-base w-28 lg:w-40 h-10 bg-accPurple2 text-white rounded-lg hover:cursor-pointer hover:bg-accPurple1 hover:text-accPurple2 hover:inset-ring-2 hover:inset-ring-accPurple2 hover:shadow-lg transition-all duration-300 ease-in-out"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}

export default ProfileSettings;
