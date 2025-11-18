export type Property = {
  id: string;
  title: string;
  location: string;
  price: string;
  imageUrl: string;
  beds: number;
  baths: number;
  area: number;
};

export type ApiResponse<T> = {
  data: T;
  message?: string;
};

