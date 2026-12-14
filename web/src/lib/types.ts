export type Place = {
  id: number;
  title: string;
  description: string;
  image: string;
  total: number | null;
  food: number | null;
  service: number | null;
  interior: number | null;
  reviewsCount: number;
  photosCount: number;
};
export type PlaceFull = Place & {
  photos: { id: number; file: string }[];
  reviews: {
    id: number;
    author: string;
    createdAt: string;
    text: string;
    foodRating: number;
    serviceRating: number;
    interiorRating: number;
  }[];
};
