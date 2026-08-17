export type Cake = {
  id: string;
  name: string;
  price: number;
  excerpt: string;
  description: string;
  rating: number;
  category: string;
  flavours: string[];
  sizes: string[];
  image?: string;
};

export type QueryParam = {
  orderby?: string;
  order?: "ASC" | "DESC";
  category?: string;
  limit?: number;
  skip?: number;
};