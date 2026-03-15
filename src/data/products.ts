export interface Product {
  id: string;
  title: string;
  bannerImage: string;
  logoUrl: string; // The small corner image for the website
  prodUrl?: string; // Optional now
  stageUrl?: string; // Optional now
  category?: string; // Optional category to help sort/filter if there are 50+
}

export const products: Product[] = [
  {
    id: "data-ware",
    title: "HRMS Web",
    bannerImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://hrmsindia.calance.work/favicon.ico", // Taking from website directly
    prodUrl: "https://hrmsindia.calance.work",
    stageUrl: "https://hrmsindia.stage.calance.work",
    category: "Internal Tools",
  },
  {
    id: "analyse",
    title: "Analyse",
    bannerImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://calanceus.com/images/favicon.png",
    prodUrl: "https://analyse.calanceus.com",
    category: "AI Product",
  },
  {
    id: "data-trace",
    title: "Data-Trace",
    bannerImage:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://calanceus.com/images/favicon.png",
    stageUrl: "https://stage-data-trace.calanceus.com",
    category: "AI Product",
  },
  {
    id: "machine",
    title: "Machine",
    bannerImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://calanceus.com/images/favicon.png",
    prodUrl: "https://machine.calanceus.com",
    category: "AI Product",
  },
  {
    id: "ds-plugin",
    title: "DS Plugin",
    bannerImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://calanceus.com/images/favicon.png",
    prodUrl: "https://ds-plugin.calanceus.com",
    stageUrl: "https://stage-ds-plugin.calanceus.com",
    category: "Tooling",
  },
  {
    id: "analytx",
    title: "Analytx",
    bannerImage:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop",
    logoUrl: "https://calanceus.com/images/favicon.png",
    prodUrl: "https://analytx.calanceus.com",
    category: "Data Science",
  },
];

export const allProducts = products;
