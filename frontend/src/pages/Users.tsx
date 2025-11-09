import CrudPage from "../components/CrudPage";
import type { User } from "../types/ftypes";
export default function Users() {
  return (
    <CrudPage<User>
      title="Users"
      endpoint="/users"
      fields={["name", "email", "mobile"]}
    />
  );
}
