import { useAuth } from "../context/AuthContext";

/**
 * Function: Header
 * Purpose: Shows Header on page
 * @param {null} 
 * @returns {object} React object
 */

function Header() {
  const {user, logout} = useAuth();

  return (
    <header className="flex justify-between items-center w-full h-20 bg-accBG2 border-b-2 border-gray-200 px-6 dark:bg-accDarkBG1 dark:border-gray-700 transition-colors duration-300 ease-in-out">
      <div className="flex items-center gap-4">
        <div className="flex justify-center items-center bg-accPurple2 w-10 h-10 rounded-lg text-accPurple1 dark:bg-accPurple1 dark:text-accPurple2 transition-colors duration-300 ease-in-out">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
            />
          </svg>
        </div>
        <h1 className="text-xl font-semibold dark:text-white transition-colors duration-300 ease-in-out">SaaS Dash</h1>
      </div>
      <div className="flex gap-4 md:gap-16">
        <div className="flex gap-4 items-center">
          <div className="hidden md:flex flex-col justify-center items-end">
            <p className="font-semibold dark:text-white transition-colors duration-300 ease-in-out">{user.fullName}</p>
            <p className="text-gray-400 text-sm dark:text-gray-600 transition-colors duration-300 ease-in-out">{user.accountType} account</p>
          </div>
          <img
            src="https://i.pravatar.cc/48"
            alt="Profile Picture"
            className="rounded-full"
          />
        </div>
        <button onClick={logout} className="flex items-center gap-2 hover:cursor-pointer dark:text-white transition-colors duration-300 ease-in-out">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
            className="size-6"
          >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></g>
            <g id="SVGRepo_iconCarrier">
              {" "}
              <path
                d="M21 12L13 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M18 15L20.913 12.087V12.087C20.961 12.039 20.961 11.961 20.913 11.913V11.913L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M16 5V4.5V4.5C16 3.67157 15.3284 3 14.5 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H14.5C15.3284 21 16 20.3284 16 19.5V19.5V19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
            </g>
          </svg>
          Log Out
        </button>
      </div>
    </header>
  );
}

export default Header;
