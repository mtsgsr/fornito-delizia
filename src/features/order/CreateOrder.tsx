import React from "react";
import {
  Form,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router-dom";
import { useAppSelector } from "../../hooks";
import { Cart } from "../../types/Cart";
import { Neighborhood } from "../../types/Neighborhood";
import { OrderError } from "../../types/Order";
import Button from "../../ui/Button";
import FieldContainer from "../../ui/FieldContainer";
import InputField from "../../ui/InputField";
import Select from "../../ui/Select";
import { PAYMENT_METHODS } from "../../utils/constants";
import { formatCurrency } from "../../utils/helpers";
import { houseNumberMask, phoneMask } from "../../utils/inputMasks";
import EmptyCart from "../cart/EmptyCart";
import { getCart, getCartPrice } from "../cart/cartSlice";

type OrderData = {
  username: string;
  cart: Cart[];
  cartPrice: number;
};

export default function CreateOrder() {
  const { username, cart, cartPrice }: OrderData = {
    username: useAppSelector(state => state.user.username),
    cart: useAppSelector(getCart),
    cartPrice: useAppSelector(getCartPrice),
  };
  const neighborhoods = useLoaderData() as Neighborhood[];
  const [priority, setPriority] = React.useState(false);
  const [houseNumber, setHouseNumber] = React.useState("");
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const priorityPrice = priority ? cartPrice * 0.2 : 0;
  const totalPrice = cartPrice + priorityPrice;
  const formErrors = useActionData() as OrderError;

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = phoneMask(event.target.value);
    event.target.value = formattedValue;
  };

  if (!cart.length) {
    return <EmptyCart />;
  }

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">
        Digite os dados abaixo para realizar o pedido
      </h2>

      <Form method="POST">
        <FieldContainer>
          <InputField
            id="customer"
            name="customer"
            label="Nome"
            type="text"
            defaultValue={username}
          />
        </FieldContainer>

        <FieldContainer>
          <InputField
            id="phone"
            name="phone"
            label="Celular"
            type="tel"
            onChange={handlePhoneChange}
          />
          {formErrors?.phone && (
            <p className="my-4 rounded-md bg-red-100 p-2 text-xs text-red-700 font-semibold grow">
              {formErrors.phone}
            </p>
          )}
        </FieldContainer>

        <FieldContainer>
          <Select name="neighborhood" label="Bairro">
            {neighborhoods.map(neighborhood => (
              <option key={neighborhood.id} value={neighborhood.id}>
                {neighborhood.name}
              </option>
            ))}
          </Select>
        </FieldContainer>

        <FieldContainer>
          <InputField id="street" name="street" label="Rua" type="text" />
        </FieldContainer>

        <FieldContainer>
          <InputField
            type="text"
            id="house-number"
            name="house_number"
            label="Número"
            maxLength={5}
            value={houseNumber}
            onChange={event =>
              setHouseNumber(houseNumberMask(event.target.value))
            }
            disabled={houseNumber === "SN"}
          >
            <FieldContainer className="absolute flex items-center right-4">
              <InputField
                type="checkbox"
                id="no-number"
                label="Sem número"
                labelClassName="text-xs mr-2"
                inputClassName="w-4 h-4 accent-yellow-400"
                onChange={event =>
                  setHouseNumber(event.target.checked ? "SN" : "")
                }
              />
            </FieldContainer>
          </InputField>
        </FieldContainer>

        <FieldContainer>
          <Select
            id="payment-method"
            name="payment_method"
            label="Forma de pagamento"
          >
            {Object.keys(PAYMENT_METHODS).map(method => (
              <option key={method} value={method}>
                {PAYMENT_METHODS[method]}
              </option>
            ))}
          </Select>
        </FieldContainer>

        <FieldContainer className="my-12 flex flex-row-reverse items-center gap-5">
          <InputField
            type="checkbox"
            id="priority"
            name="priority"
            label="Quer prioridade no seu pedido?"
            onChange={event => setPriority(event.target.checked)}
            inputClassName="h-6 w-6 accent-yellow-400"
            labelClassName="basis-full"
          />
        </FieldContainer>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input type="hidden" name="order_price" value={cartPrice} />
          <input type="hidden" name="priority_price" value={priorityPrice} />
          <Button disabled={isSubmitting} type="submit" variant="primary">
            {isSubmitting
              ? "Enviando..."
              : `Realizar pedido ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}
