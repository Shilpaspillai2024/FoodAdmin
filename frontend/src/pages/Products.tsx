import CrudPage from "../components/CrudPage";
import type { Product } from "../types/ftypes";

export default function Products() {
  return (
    <CrudPage<Product>
      title="Products"
      endpoint="/products"
      fields={["name", "categoryId", "price"]}
    />
  );
}
