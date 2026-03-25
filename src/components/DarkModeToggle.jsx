/**
 * Function: DarkModeToggle
 * Purpose: shows toggle for darkmode setting
 * @param {object} props {darkmode, handleDarkMode}
 * @returns {object} React object
 */

function DarkModeToggle({ darkmode, handleDarkMode }) {
  return (
    <label htmlFor="darkMode" className="hover:cursor-pointer">
      <input
        onChange={handleDarkMode}
        checked={darkmode}
        type="checkbox"
        name="darkMode"
        id="darkMode"
        className="peer sr-only"
      />
      <div className="group relative w-36 h-10 rounded-full bg-gray-300 transition-colors duration-300 ease-in-out peer-hover:bg-gray-400 peer-checked:bg-acc4 dark:bg-accDarkBG1 dark:hover:bg-gray-700">
        <div className="absolute w-18 h-8 rounded-full left-1 top-1 bg-white transition-all duration-300 ease-in-out shadow group-peer-checked:translate-x-16 dark:bg-accDarkBG2"></div>
        <div className="absolute top-2.5 left-3 flex gap-1 items-center justify-center text-accPurple2 group-peer-checked:text-gray-500 transition-colors duration-300 ease-in-out dark:text-accDarkText">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4"
          >
            <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
          </svg>
          <p className="text-sm">Light</p>
        </div>
        <div className="absolute top-2.5 right-3 flex gap-1 items-center justify-center text-gray-500 group-peer-checked:text-accPurple2 transition-colors duration-300 ease-in-out dark:group-peer-checked:text-accDarkText">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-4"
          >
            <path
              fillRule="evenodd"
              d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z"
              clipRule="evenodd"
            />
          </svg>
          <p className="text-sm">Dark</p>
        </div>
      </div>
    </label>
  );
}

export default DarkModeToggle;
