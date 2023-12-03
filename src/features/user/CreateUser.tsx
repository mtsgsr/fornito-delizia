import React from "react";
import Button from "../../ui/Button";

export default function CreateUser() {
  const [username, setUsername] = React.useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    event.preventDefault();

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-4 text-sm text-stone-600 md:text-base">
        Comece nos dizendo o seu nome:{" "}
      </p>

      <input
        type="text"
        placeholder="Digite o seu nome"
        value={username}
        onChange={event => setUsername(event.target.value)}
        className="input mb-8 w-72"
      />

      {username !== "" && (
        <div>
          <Button variant="primary" type="submit" />
        </div>
      )}
    </form>
  );
}
