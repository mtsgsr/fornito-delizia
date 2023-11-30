export type Menu = {
  id: number;
  name: string;
  image_url: string;
  ingredients: string[];
  size?: string;
  price: number;
  sold_out: boolean;
};
