import { Link } from "react-router-dom";

export default function EmptyCart() {
  return (
    <div>
      <Link to="/menu">&larr; Voltar para o cardápio</Link>

      <p>Carrinho vazio. Adicione alguma pizza para prosseguir</p>
    </div>
  );
}
