import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import Button from "./Button";

export default function Error() {
  const error = useRouteError();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  const message = isRouteErrorResponse(error)
    ? isNotFound
      ? "A rota solicitada não existe."
      : String(error.data || error.statusText)
    : (error as Error)?.message || "Ocorreu um erro inesperado.";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-5 rounded-3xl border border-stone-200/80 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <div className="space-y-2">
          <span className="inline-block rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
            {isNotFound ? "Erro 404" : "Ops!"}
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight text-stone-900">
            {isNotFound ? "Página não encontrada" : "Algo deu errado"}
          </h1>
          <p className="text-sm text-stone-500">
            Confira o erro abaixo ou volte para a página inicial.
          </p>
        </div>

        <p className="rounded-xl bg-stone-100 px-4 py-2.5 font-mono text-xs text-stone-600">
          {message}
        </p>

        <div className="pt-2">
          <Button to="/" variant="primary">
            Voltar ao início
          </Button>
        </div>
      </div>
    </div>
  );
}
