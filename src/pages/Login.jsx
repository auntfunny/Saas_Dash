import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Function: Login
 * Purpose: Shows the login page before sign in
 * @param {null}
 * @returns {object} React object
 */

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [incorrect, setIncorrect] = useState(false);
  const navigate = useNavigate();
  const { setUser, login} = useAuth();

  //Toggles password input type
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  /**
 * Function: handleLogin
 * Purpose: Handles a login submit and sets user or sets incorrect
 * @param {event} event
 * @returns {null}
 */

  const handleLogin = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const loggedIn = login(formData.get("email"), formData.get("password"));
    if(loggedIn){
      setUser(loggedIn);
      navigate(`/home`);
    } else {
      setIncorrect(true);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center w-full min-h-screen bg-accBG1 dark:bg-accDarkBG2 transition-colors duration-300 ease-in-out">
      <div className="relative flex flex-col justify-center items-center gap-2 bg-white w-xs md:w-md lg:w-lg min-h-100 px-6 pt-10 rounded-2xl shadow-xl dark:bg-accDarkBG1 transition-colors duration-300 ease-in-out">
        <div className="flex justify-center items-center bg-accPurple1 w-14 h-14 rounded-lg text-accPurple2 mb-4 dark:bg-accPurple2 dark:text-accPurple1 transition-colors duration-300 ease-in-out">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-8"
          >
            <path
              fillRule="evenodd"
              d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-4.131A15.838 15.838 0 0 1 6.382 15H2.25a.75.75 0 0 1-.75-.75 6.75 6.75 0 0 1 7.815-6.666ZM15 6.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z"
              clipRule="evenodd"
            />
            <path d="M5.26 17.242a.75.75 0 1 0-.897-1.203 5.243 5.243 0 0 0-2.05 5.022.75.75 0 0 0 .625.627 5.243 5.243 0 0 0 5.022-2.051.75.75 0 1 0-1.202-.897 3.744 3.744 0 0 1-3.008 1.51c0-1.23.592-2.323 1.51-3.008Z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold dark:text-white transition-colors duration-300 ease-in-out">Welcome Back</h1>
        <p className="text-gray-400">Please enter your details to sign in</p>
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
          {incorrect && <p className="text-red-500 font-semibold self-center italic">Incorrect Email or Password</p>}
          <div className="flex flex-col gap-1 w-ful">
            <label htmlFor="email" className="font-semibold dark:text-white transition-colors duration-300 ease-in-out">
              Email
            </label>
            <input
              required
              type="email"
              name="email"
              id="email"
              placeholder="name@company.com"
              className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:inset-ring-1 focus:inset-ring-accPurple2 dark:text-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300 ease-in-out" 
            />
          </div>
          <div className="relative flex flex-col gap-1 w-full">
            <label htmlFor="password" className="font-semibold dark:text-white transition-colors duration-300 ease-in-out">
              Password
            </label>
            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="*********"
              className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:inset-ring-1 focus:inset-ring-accPurple2 dark:text-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300 ease-in-out"
            />
            <p className="absolute top-1 right-3 text-accPurple2 text-sm dark:text-accDarkText transition-colors duration-300 ease-in-out">
              Forgot password?
            </p>
            <button
              onClick={togglePassword}
              type="button"
              className="absolute right-4 top-7 p-2 text-accPurple2 hover:cursor-pointer dark:text-accDarkText transition-colors duration-300 ease-in-out"
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z" />
                  <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z" />
                  <path d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  <path
                    fillRule="evenodd"
                    d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          </div>
          <div className="flex items-center h-6">
            <input
              type="checkbox"
              name="remember"
              id="remember"
              className="scale-135 accent-accPurple2 ml-2"
            />
            <label htmlFor="remember" className="pl-3 dark:text-white transition-colors duration-300 ease-in-out">
              Remember for 30 days
            </label>
          </div>
          <button
            type="submit"
            className="flex gap-4 justify-center items-center w-full h-10 font-semibold bg-accPurple2 text-white rounded-lg hover:cursor-pointer hover:bg-accPurple1 hover:text-accPurple2 hover:inset-ring-2 hover:inset-ring-accPurple2 hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            Sign In
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </form>
        <div className="flex gap-4 w-full items-center py-2">
          <div className="border-t border-b border-gray-300 grow dark:border-gray-700 transition-colors duration-300 ease-in-out"></div>
          <p className="uppercase text-xs text-gray-600">Or continue with</p>
          <div className="border-t border-b border-gray-300 grow dark:border-gray-700 transition-colors duration-300 ease-in-out"></div>
        </div>
        <button className="flex justify-center items-center gap-2 mb-6 border-2 border-gray-200 w-full p-2 rounded-lg shadow text-gray-600 hover:cursor-pointer hover:shadow-lg transition-all duration-300 ease-in-out dark:text-white dark:bg-gray-800 dark:border-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="100"
            height="100"
            viewBox="0 0 48 48"
            className="size-6"
          >
            <path
              fill="#FFC107"
              d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
            <path
              fill="#FF3D00"
              d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
            ></path>
            <path
              fill="#4CAF50"
              d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
            ></path>
            <path
              fill="#1976D2"
              d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
            ></path>
          </svg>
          Sign in with Google
        </button>
        <div className="flex justify-center items-center gap-2 p-3 w-xs md:w-md lg:w-lg bg-accBG2 md:bg-white md:pb-4 rounded-b-2xl border-t-2 md:border-t-0 border-gray-200 text-gray-500 text-sm dark:bg-accDarkBG1 dark:md:bg-accDarkBG2 dark:border-gray-700 transition-colors duration-300 ease-in-out">
          <p>Don't have and account?</p>
          <Link to="/" className="font-semibold text-accPurple2 dark:text-accDarkText transition-colors duration-300 ease-in-out">
            Start free trial
          </Link>
        </div>
        <div className="hidden md:absolute md:inline-block bottom-0 left-0 h-2 bg-linear-to-r from-accPurple2 via-accDarkText to-accPurple2 rounded-b-2xl w-md lg:w-lg "></div>
      </div>
    </div>
  );
}

export default Login;
