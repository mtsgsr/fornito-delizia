import LinkButton from "../../ui/LinkButton";

export default function EmptyCart() {
  return (
    <div className="px-4 py-3">
      <LinkButton to="/menu">Voltar para o cardápio</LinkButton>

      <p className="mt-7 font-semibold">
        Carrinho vazio. Adicione alguma pizza para prosseguir
      </p>
    </div>
  );
}
