import CreateUser from "../features/user/CreateUser";
import { useAppSelector } from "../hooks";
import Button from "./Button";

export default function Home() {
  const username = useAppSelector(state => state.user.username);

  return (
    <div className="my-10 px-4 text-center sm:my-16">
      <h1 className="mb-8 text-xl font-semibold md:text-3xl">
        A melhor pizza do Rio de Janeiro.
        <br />
        <span className="text-yellow-500">Do forno, pra você</span>
      </h1>

      {username === "" ? (
        <CreateUser />
      ) : (
        <Button to="/menu" variant="primary">
          cardápio
        </Button>
      )}
    </div>
  );
}
