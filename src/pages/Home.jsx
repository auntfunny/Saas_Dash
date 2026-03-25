import AppPreferences from "../components/AppPreferences";
import Footer from "../components/Footer";
import Header from "../components/Header";
import InfoCards from "../components/InfoCards";
import ProfileSettings from "../components/ProfileSettings";
import { useAuth } from "../context/AuthContext";

/**
 * Function: Home
 * Purpose: Shows the Home page after login
 * @param {null}
 * @returns {object} React object
 */

function Home() {
  const {user} = useAuth();
  
  return (
    <div>
      <Header />
      <main className="flex flex-col items-center p-8 min-h-screen bg-accBG1 dark:bg-accDarkBG2 transition-colors duration-300 ease-in-out">
        <div className="md:self-start ">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold pb-2 dark:text-white transition-colors duration-300 ease-in-out">Welcome Back, {user.fullName.split(" ")[0]}</h2>
          <p className="text-sm md:text-base text-gray-500 transition-colors duration-300 ease-in-out">
            Here's whats happening with your workspace today.
          </p>
        </div>
        <div className="flex flex-wrap justify-evenly items-center gap-6 py-8 w-full">
            <ProfileSettings />
            <AppPreferences />
        </div>
        <hr />
        <InfoCards />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
