import { useRouteError } from "react-router-dom";
import LinkButton from "./LinkButton";

export default function Error() {
  const error = useRouteError() as Error;

  return (
    <div>
      <h1>Algo deu errado</h1>
      <p>
        <i>{error.message}</i>
      </p>
      <LinkButton to="-1">&larr;Voltar</LinkButton>
    </div>
  );
}
