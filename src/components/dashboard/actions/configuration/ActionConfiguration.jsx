import ActionConfigurationForm from "./ActionConfigurationForm";

export default function ActionConfiguration({
  actions,
  configuredActionId,
  onUpdateAction,
}) {
  return (
    <div className="actionConfiguration">
      <h2>configuration</h2>
      <div className="box configurationBox">
        {configuredActionId === undefined ? (
          <p>pick an action</p>
        ) : (
          <ActionConfigurationForm
            actions={actions}
            configuredActionId={configuredActionId}
            onUpdateAction={onUpdateAction}
          />
        )}
      </div>
    </div>
  );
}
