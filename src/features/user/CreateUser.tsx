import React from "react";
import Button from "../../ui/Button";
import { updateName } from "./userSlice";
import { useAppDispatch } from "../../hooks";
import { useNavigate } from "react-router-dom";

export default function CreateUser() {
  const [username, setUsername] = React.useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!username) return;
    dispatch(updateName(username));
    navigate("/menu");
  };

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-4 text-sm text-stone-600 md:text-base">
        Comece nos dizendo o seu nome:{" "}
      </p>

      <input
        type="text"
        placeholder="Digite o seu nome e sobrenome"
        value={username}
        onChange={event => setUsername(event.target.value)}
        className="input mb-8 w-72"
      />

      {username !== "" && (
        <div>
          <Button variant="primary" type="submit">
            Confirmar
          </Button>
        </div>
      )}
    </form>
  );
}
