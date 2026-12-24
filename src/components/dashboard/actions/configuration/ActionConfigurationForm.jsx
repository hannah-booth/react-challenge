export default function ActionConfigurationForm({
  actions,
  configuredActionId,
  onUpdateAction,
}) {
  const configuredAction = actions.find(
    (action) => action.id === configuredActionId,
  );

  function handleChange(e) {
    const { name, value, type } = e.target;

    onUpdateAction(configuredAction.id, {
      [name]: type === "number" ? Number(value) : value,
    });
  }

  // API action on form element action attribute?
  return (
    <>
      <div>
        <form>
          <label htmlFor="name">name:</label>
          <input
            id="name"
            name="name"
            type="text"
            value={configuredAction.name}
            onChange={handleChange}
          />
          <fieldset>
            <legend>frequency:</legend>
            <div>
              <input
                type="radio"
                name="frequency"
                id="once"
                value="once"
                checked={configuredAction.frequency === "once"}
                onChange={handleChange}
              />
              <label htmlFor="daily">once</label>
            </div>
            <div>
              <input
                type="radio"
                name="frequency"
                id="daily"
                value="daily"
                checked={configuredAction.frequency === "daily"}
                onChange={handleChange}
              />
              <label htmlFor="daily">daily</label>
            </div>
            <div>
              <input
                type="radio"
                name="frequency"
                id="weekly"
                value="weekly"
                checked={configuredAction.frequency === "weekly"}
                onChange={handleChange}
              />
              <label htmlFor="weekly">weekly</label>
            </div>
          </fieldset>
          <label htmlFor="numberOfTimes">number of times:</label>
          <>
            <button
              type="button"
              onClick={() =>
                onUpdateAction(configuredAction.id, {
                  numberOfTimes: configuredAction.numberOfTimes - 1,
                })
              }
            >
              -
            </button>
            <input
              id="numberOfTimes"
              type="number"
              name="numberOfTimes"
              value={configuredAction.numberOfTimes}
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={() =>
                onUpdateAction(configuredAction.id, {
                  numberOfTimes: configuredAction.numberOfTimes + 1,
                })
              }
            >
              +
            </button>
          </>
          {/* <label htmlFor="numberOfTimes">number of times:</label>
          <input
            id="numberOfTimes"
            type="number"
            value={numberOfTimes}
            onChange={(e) => setNumberOfTimes(Number(e.target.value))}
          /> */}
        </form>
        <button>delete action</button>
      </div>
    </>
  );
}
