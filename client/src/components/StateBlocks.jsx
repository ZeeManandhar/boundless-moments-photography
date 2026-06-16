export function LoadingState({ label = 'Loading content...' }) {
  return (
    <div className="state-block">
      <span className="spinner" />
      {label}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.' }) {
  return <div className="state-block error-state">{message}</div>;
}
