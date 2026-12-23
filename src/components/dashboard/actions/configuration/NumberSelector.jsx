export default function NumberSelector({ numberOfTimes, setNumberOfTimes }) {
  return (
    <>
      <label htmlFor="numberOfTimes">number of times:</label>
      <>
        <button
          type="button"
          onClick={() => setNumberOfTimes((numberOfTimes) => numberOfTimes - 1)}
        >
          -
        </button>
        <input
          id="numberOfTimes"
          type="number"
          value={numberOfTimes}
          onChange={(e) => setNumberOfTimes(Number(e.target.value))}
        />
        <button
          type="button"
          onClick={() => setNumberOfTimes((numberOfTimes) => numberOfTimes + 1)}
        >
          +
        </button>
      </>
    </>
  );
}
