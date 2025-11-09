import CrudPage from "../components/CrudPage";
import type { Category } from "../types/ftypes";

export default function Categories() {
  return (
    <CrudPage<Category>
      title="Categories"
      endpoint="/categories"
      fields={["name", "description"]}
    />
  );
}
