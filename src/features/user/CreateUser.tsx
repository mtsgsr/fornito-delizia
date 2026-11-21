import React from "react";
import Button from "../../ui/Button";
import { updateName } from "./userSlice";
import { useAppDispatch } from "../../hooks";
import { useNavigate } from "react-router-dom";

export default function CreateUser() {
  const [username, setUsername] = React.useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const hasName = username.trim() !== "";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasName) return;
    dispatch(updateName(username.trim()));
    navigate("/menu");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3">
      <label
        htmlFor="username-input"
        className="block text-sm font-medium text-stone-600"
      >
        Para começar, como podemos te chamar?
      </label>

      <div className="flex min-h-[54px] w-full flex-col items-stretch sm:flex-row sm:items-center">
        <input
          id="username-input"
          type="text"
          placeholder="Seu nome"
          value={username}
          onChange={event => setUsername(event.target.value)}
          className="input h-12 w-full min-w-0 flex-1 bg-stone-50 transition-all duration-300 ease-out motion-reduce:transition-none"
        />

        <div
          aria-hidden={!hasName}
          className={`grid shrink-0 transition-all duration-300 ease-out motion-reduce:transition-none ${
            hasName
              ? "mt-3 grid-cols-[1fr] grid-rows-[1fr] opacity-100 sm:ml-3 sm:mt-0"
              : "pointer-events-none mt-0 grid-cols-[0fr] grid-rows-[0fr] opacity-0 sm:ml-0"
          }`}
        >
          <div className="overflow-hidden p-0.5">
            <Button variant="primary" type="submit" disabled={!hasName}>
              Começar
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
