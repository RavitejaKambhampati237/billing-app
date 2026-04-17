export function getProductImage(productName) {
  const name = productName.toLowerCase();

  if (name.includes("pepsi")) {
    return "https://source.unsplash.com/featured/300x200/?pepsi,soft-drink";
  }

  if (name.includes("coke") || name.includes("coca")) {
    return "https://source.unsplash.com/featured/300x200/?coke,soft-drink";
  }

  if (name.includes("sprite")) {
    return "https://source.unsplash.com/featured/300x200/?sprite,soft-drink";
  }

  if (name.includes("dew")) {
    return "https://source.unsplash.com/featured/300x200/?mountain-dew,soft-drink";
  }

  if (
    name.includes("maaza") ||
    name.includes("mirinda") ||
    name.includes("fanta")
  ) {
    return "https://source.unsplash.com/featured/300x200/?fruit-drink,cold-drink";
  }

  return "https://source.unsplash.com/featured/300x200/?cold-drink,bottle";
}
