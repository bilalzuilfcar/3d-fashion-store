// Fictional demonstration catalogue; prices and fabric descriptions are sample data.
export const products = [
  {
    "id": "linen",
    "name": "The Linen Blazer",
    "color": "#d7c5a5",
    "price": 129,
    "category": "Tailoring",
    "kind": "jacket",
    "fabric": "Linen blend"
  },
  {
    "id": "noir",
    "name": "Noir Tailored Trousers",
    "color": "#27272a",
    "price": 89,
    "category": "Tailoring",
    "kind": "trousers",
    "fabric": "Wool blend"
  },
  {
    "id": "rose",
    "name": "Rose Satin Midi Dress",
    "color": "#ad7376",
    "price": 119,
    "category": "Dresses",
    "kind": "dress",
    "fabric": "Satin"
  },
  {
    "id": "ivory",
    "name": "Ivory Oxford Shirt",
    "color": "#eee7da",
    "price": 69,
    "category": "Essentials",
    "kind": "shirt",
    "fabric": "Cotton"
  },
  {
    "id": "camel",
    "name": "Camel Long Coat",
    "color": "#a7835c",
    "price": 189,
    "category": "Outerwear",
    "kind": "coat",
    "fabric": "Wool blend"
  },
  {
    "id": "olive",
    "name": "Olive Pleated Skirt",
    "color": "#77765d",
    "price": 79,
    "category": "Essentials",
    "kind": "skirt",
    "fabric": "Crepe"
  }
];
export type Product = typeof products[number];
