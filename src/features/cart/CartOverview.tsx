import { Link } from "react-router-dom";

export default function CartOverview() {
  return (
    <div>
      <p>
        <span>56 pizzas</span>
        <span>R$30,00</span>
      </p>

      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}
