import menuData from "../data/menu.json";
import neighborhoodsData from "../data/neighborhoods.json";
import type { Menu } from "../types/Menu";
import type { Neighborhood } from "../types/Neighborhood";
import type { NewOrder, Order } from "../types/Order";

const ORDERS_STORAGE_KEY = "fornito_delizia_orders";

function delay(ms = 150) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function createSeedOrders(): Order[] {
  const estimatedDelivery = new Date(Date.now() + 35 * 60 * 1000).toISOString();

  return [
    {
      id: "FD1001",
      customer: "Matheus",
      phone: "21999999999",
      address: "Rua das Palmeiras 120",
      payment_method: "pix",
      priority: false,
      priority_price: 0,
      order_price: 70,
      estimated_delivery: estimatedDelivery,
      status: "preparing",
      neighborhood_id: 1,
      cart: [
        {
          id: 3,
          name: "Calabresa",
          quantity: 1,
          unit_price: 40,
          total: 40,
        },
        {
          id: 8,
          name: "Marguerita",
          quantity: 1,
          unit_price: 30,
          total: 30,
        },
      ],
    },
  ];
}

function readOrders(): Order[] {
  const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
  if (!raw) {
    const seed = createSeedOrders();
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : createSeedOrders();
  } catch {
    const seed = createSeedOrders();
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

function writeOrders(orders: Order[]) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

function generateOrderId(existingOrders: Order[]): string {
  const existingIds = new Set(existingOrders.map(order => order.id.toUpperCase()));
  let id: string;
  do {
    const num = Math.floor(1000 + Math.random() * 9000);
    id = `FD${num}`;
  } while (existingIds.has(id));
  return id;
}

export async function getMenu(): Promise<Menu[]> {
  await delay();
  return menuData as Menu[];
}

export async function getNeighborhoods(): Promise<Neighborhood[]> {
  await delay(100);
  return neighborhoodsData as Neighborhood[];
}

export async function getOrder(id: string): Promise<Order> {
  await delay();
  const orders = readOrders();
  const order = orders.find(
    item => item.id.toLowerCase() === id.trim().toLowerCase(),
  );

  if (!order) {
    throw new Error(`Não foi possível encontrar o pedido ${id}`);
  }

  return order;
}

export async function createOrder(newOrder: NewOrder): Promise<Order> {
  await delay();
  const orders = readOrders();
  const orderPrice = Number(newOrder.order_price);
  const priorityPrice = newOrder.priority ? orderPrice * 0.2 : 0;

  const neighborhood = (neighborhoodsData as Neighborhood[]).find(
    n => String(n.id) === String(newOrder.neighborhood_id),
  );
  const baseMinutes = neighborhood?.delivery_time ?? 40;
  const deliveryMinutes = newOrder.priority
    ? Math.max(15, baseMinutes - 15)
    : baseMinutes;

  const createdOrder: Order = {
    id: generateOrderId(orders),
    customer: newOrder.customer,
    phone: newOrder.phone,
    address: newOrder.address,
    payment_method: newOrder.payment_method,
    priority: newOrder.priority,
    priority_price: priorityPrice,
    order_price: orderPrice,
    estimated_delivery: new Date(
      Date.now() + deliveryMinutes * 60 * 1000,
    ).toISOString(),
    cart: newOrder.cart,
    status: "preparing",
    neighborhood_id: Number(newOrder.neighborhood_id),
  };

  writeOrders([...orders, createdOrder]);
  return createdOrder;
}

export async function updateOrder(id: string, updatedObj: Partial<Order>) {
  await delay();
  const orders = readOrders();
  const index = orders.findIndex(
    item => item.id.toLowerCase() === id.trim().toLowerCase(),
  );

  if (index === -1) {
    throw new Error("Não foi possível atualizar o pedido");
  }

  const current = orders[index];
  const nextPriority = updatedObj.priority ?? current.priority;
  const nextOrderPrice = Number(updatedObj.order_price ?? current.order_price);
  const nextPriorityPrice = nextPriority ? nextOrderPrice * 0.2 : 0;

  orders[index] = {
    ...current,
    ...updatedObj,
    order_price: nextOrderPrice,
    priority: nextPriority,
    priority_price:
      updatedObj.priority_price !== undefined
        ? updatedObj.priority_price
        : nextPriorityPrice,
  };

  writeOrders(orders);
}
