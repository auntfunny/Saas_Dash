/**
 * Function: SimpleSlider
 * Purpose: Shows a simple slider input
 * @param {object} props {checked, handleNotifications}
 * @returns {object} React object
 */

function SimpleSlider({ checked, handleNotifications }) {
  return (
    <label
      htmlFor="emailNotifications"
      className="slider flex justify-between items-center gap-3 text-lg text-accPurple2 hover:cursor-pointer"
    >
      <input
        onChange={handleNotifications}
        checked={checked}
        type="checkbox"
        name="emailNotifications"
        id="emailNotifications"
        className="sr-only peer"
      />
      <div className="group relative w-10 h-6 md:w-14 md:h-8 rounded-full bg-gray-300 transition-colors duration-300 ease-in-out peer-hover:bg-gray-400 peer-checked:bg-accPurple2 dark:bg-accDarkBG2 dark:peer-hover:bg-gray-600">
        <div className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full left-1 top-1 bg-white transition-transform duration-300 ease-in-out shadow group-peer-checked:translate-x-4 md:group-peer-checked:translate-x-6"></div>
      </div>
    </label>
  );
}

export default SimpleSlider;
