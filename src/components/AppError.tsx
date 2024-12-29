interface AppErrorProps {
  error: string | null
}

const AppError = (props: AppErrorProps) => {
  return (
    <div>
      <h1>Oh no</h1>
      <p>
        Encountered an unexpected error: {props.error}
      </p>
      <p>
        Try refreshing the page. If the issue persists, complain to Alicia 
        directly.
      </p>
    </div>
  );
};

export default AppError;
