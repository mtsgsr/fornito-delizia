import CreateUser from "../features/user/CreateUser";
import { useAppSelector } from "../hooks";
import Button from "./Button";

export default function Home() {
  const username = useAppSelector(state => state.user.username);

  return (
    <section className="my-4 sm:my-10">
      <div className="grid items-center gap-8 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2">
        <div className="space-y-6 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-800">
            Forno a lenha &middot; Rio de Janeiro
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            A melhor pizza do Rio.{" "}
            <span className="text-yellow-500">Do forno, pra você.</span>
          </h1>

          <p className="text-sm leading-relaxed text-stone-500 sm:text-base">
            Massa artesanal assada na hora, ingredientes selecionados e entrega
            no seu bairro, sem precisar criar conta.
          </p>

          <div className="pt-1">
            {username === "" ? (
              <CreateUser />
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-medium text-stone-500">
                  Bem-vindo de volta,{" "}
                  <span className="font-bold text-stone-800">{username}</span>!
                </p>
                <Button to="/menu" variant="primary">
                  Ver cardápio
                </Button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2 md:justify-start">
            <span className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600">
              Entrega 30 a 60 min
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600">
              Massa artesanal
            </span>
            <span className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600">
              Pix, cartão ou dinheiro
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/pizzas/marguerita.jpg"
              alt="Pizza Marguerita artesanal"
              className="h-48 w-full rounded-2xl object-cover shadow-md sm:h-64"
            />
            <img
              src="/pizzas/calabresa.jpg"
              alt="Pizza Calabresa assada no forno"
              className="mt-6 h-48 w-full rounded-2xl object-cover shadow-md sm:h-64"
            />
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-stone-200/80 bg-stone-50 px-4 py-3 text-xs sm:text-sm">
            <span className="font-semibold text-stone-700">
              9 sabores &middot; 3 tamanhos
            </span>
            <span className="font-bold text-yellow-600">
              A partir de R$ 20,00
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
