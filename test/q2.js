const products = [
  {
    name: "Laptop",
    category: "Electronics",
    stock: 50,
    pricePerUnit: 1000,
  },
  {
    name: "Phone",
    category: "Electronics",
    stock: 150,
    pricePerUnit: 500,
  },
  {
    name: "T-shirt",
    category: "Clothing",
    stock: 40,
    pricePerUnit: 20,
  },
  {
    name: "Jeans",
    category: "Clothing",
    stock: 90,
    pricePerUnit: 40,
  },
  {
    name: "Watch",
    category: "Accessories",
    stock: 70,
    pricePerUnit: 150,
  },
];

// Step 1: Filter products with stock less than 100
const lowStockProducts = products.filter(
  (product) => product.stock < 100
);

// Step 2: Map products to calculate reorder cost
const reorderedProducts = lowStockProducts.map((product) => ({
  name: product.name,
  category: product.category,
  reorderCost:
    product.pricePerUnit * (100 - product.stock),
}));

// Step 3: Group by category and calculate total reorder cost
const groupedData = reorderedProducts.reduce(
  (result, product) => {
    result[product.category] =
      (result[product.category] || 0) +
      product.reorderCost;

    return result;
  },
  {}
);

// Step 4: Sort categories in descending order
const sortedResult = Object.fromEntries(
  Object.entries(groupedData).sort(
    (a, b) => b[1] - a[1]
  )
);

console.log(sortedResult);