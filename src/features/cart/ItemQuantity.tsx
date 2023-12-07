import { useAppDispatch } from "../../hooks";
import Button from "../../ui/Button";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";

export default function ItemQuantity({
  id,
  quantity,
}: {
  id: number;
  quantity: number;
}) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-2 md:gap-3">
      <Button
        type="button"
        variant="round"
        onClick={() => dispatch(decreaseItemQuantity(id))}
      >
        -
      </Button>
      <span className="text-sm font-medium">{quantity}</span>
      <Button
        type="button"
        variant="round"
        onClick={() => dispatch(increaseItemQuantity(id))}
      >
        +
      </Button>
    </div>
  );
}
