import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import DarkModeToggle from "./DarkModeToggle";
import SimpleSlider from "./SimpleSlider";

/**
 * Function: AppPreferences
 * Purpose: Shows the preference box
 * @param {null}
 * @returns {object} React object
 */

function AppPreferences() {
  const { user, setUser } = useAuth();

  /**
   * Function: handlePreferenceChange
   * Purpose: changes user key value and saves to local storage
   * @param {string} key
   * @param {string} value
   * @returns {object} React object
   */

  const handlePreferenceChange = (key, value) => {
    const changedUser = { ...user, [key]: value };
    setUser(changedUser);
    localStorage.setItem("currentUser", JSON.stringify(changedUser));
  };

  //Passes key and value for darkmode to handlePreferenceChange
  const handleDarkMode = (event) => {
    handlePreferenceChange("darkMode", event.target.checked);
  };

  //Passes key and value for language to handlePreferenceChange
  const handleLanguage = (event) => {
    handlePreferenceChange("language", event.target.value);
  };

  //Passes key and value for notifications to handlePreferenceChange
  const handleNotifications = (event) => {
    handlePreferenceChange("notifications", event.target.checked);
  };

  //Changes all preferrence to default, changes user, and saves to local
  const resetPreferences = () => {
    const changedUser = {
      ...user,
      darkMode: false,
      language: "English",
      notifications: false,
    };
    setUser(changedUser);
    localStorage.setItem("currentUser", JSON.stringify(changedUser));
  };

  //Change darkmode every time it is updated in user
  useEffect(() => {
    const html = document.querySelector("#html");
    if (user.darkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [user.darkMode]);

  return (
    <section className="flex flex-col justify-evenly gap-4 p-4 lg:p-6 w-xs lg:w-lg min-h-80 border border-gray-200 bg-white rounded-2xl shadow-lg dark:bg-accDarkBG1 dark:border-gray-800 transition-colors duration-300 ease-in-out">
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
              d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-semibold dark:text-white transition-colors duration-300 ease-in-out">
            App Preferences
          </h3>
          <p className="hidden lg:block text-gray-500">
            Customize your workspace experience
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center w-full p-4 bg-accBG1 rounded-2xl dark:bg-accDarkBG2 transition-colors duration-300 ease-in-out">
        <div>
          <h4 className="text-sm font-semibold dark:text-white transition-colors duration-300 ease-in-out">
            Theme Mode
          </h4>
          <p className="hidden lg:block text-xs text-gray-500">
            Switch between light and dark visual styles
          </p>
        </div>
        <DarkModeToggle
          darkmode={user.darkMode}
          handleDarkMode={handleDarkMode}
        />
      </div>
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center justify-center gap-2 lg:gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6 text-gray-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"
            />
          </svg>
          <h4 className="text-sm lg:text-base dark:text-white transition-colors duration-300 ease-in-out">
            Interface Language
          </h4>
        </div>
        <select
          onChange={handleLanguage}
          name="language"
          id="language"
          className="lg:w-32 text-accPurple2 dark:text-accDarkText transition-colors duration-300 ease-in-out"
          value={user.language}
        >
          <option value="English">English (US)</option>
          <option value="Spanish">Spanish (ES)</option>
        </select>
      </div>
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center justify-center gap-2 lg:gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6 text-gray-500"
          >
            <path
              fillRule="evenodd"
              d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z"
              clipRule="evenodd"
            />
          </svg>
          <h4 className="text-sm lg:text-base dark:text-white transition-colors duration-300 ease-in-out">
            Email Notifications
          </h4>
        </div>
        <SimpleSlider
          checked={user.notifications}
          handleNotifications={handleNotifications}
        />
      </div>
      <hr className="w-full my-2 border-gray-200 border dark:border-gray-700 transition-colors duration-300 ease-in-out" />
      <button
        onClick={resetPreferences}
        type="button"
        className="flex justify-center items-center bg-gray-200 rounded-lg w-full h-10 font-semibold hover:bg-gray-300 hover:cursor-pointer hover:shadow transition-all duration-300 ease-in-out dark:text-white dark:bg-accDarkBG2 dark:border-gray-700 dark:hover:bg-gray-700"
      >
        Reset to Default
      </button>
    </section>
  );
}

export default AppPreferences;
