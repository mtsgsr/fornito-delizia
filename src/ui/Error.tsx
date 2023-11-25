import { useNavigate, useRouteError } from "react-router-dom";

export default function Error() {
  const navigate = useNavigate();
  const error = useRouteError() as Error;

  return (
    <div>
      <h1>Something went wrong</h1>
      <p>
        <i>{error.message}</i>
      </p>
      <button onClick={() => navigate(-1)} type="button">
        &larr; Go back
      </button>
    </div>
  );
}
