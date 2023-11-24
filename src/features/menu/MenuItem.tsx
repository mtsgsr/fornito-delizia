type Pizza = {
  id: number;
  name: string;
  image_url: string;
  ingredients: string[];
  size?: string;
  price: number;
  sold_out: boolean;
};

export default function MenuItem({ pizza }: { pizza: Pizza }) {
  const { name, image_url, ingredients, price, sold_out } = pizza;

  return (
    <li>
      <img src={image_url} alt={name} />
      <div>
        <p>{name}</p>
        <p>{ingredients.join(", ")}</p>
        <div>{!sold_out ? <p>{price}</p> : <p>Indisponível</p>}</div>
      </div>
    </li>
  );
}
