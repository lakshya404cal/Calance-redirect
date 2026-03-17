import productsData from "./products.json";

export interface Product {
  id: string;
  title: string;
  bannerImage: string;
  logoUrl: string; // The small corner image for the website
  prodUrl?: string; // Optional now
  stageUrl?: string; // Optional now
  category?: string; // Optional category to help sort/filter if there are 50+
}

export const products = productsData as Product[];
export const allProducts = products;
