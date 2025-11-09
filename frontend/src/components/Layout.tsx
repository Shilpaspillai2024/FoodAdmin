import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  ListOrdered,
  Folder,
} from "lucide-react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
    { name: "Users", icon: <Users size={20} />, path: "/users" },
    { name: "Categories", icon: <Folder size={20} />, path: "/categories" },
    { name: "Products", icon: <Package size={20} />, path: "/products" },
    { name: "Orders", icon: <ListOrdered size={20} />, path: "/orders" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
    
     <aside className="w-64 bg-linear-to-b from-gray-900 to-gray-800 text-gray-100 flex flex-col shadow-xl">

       
        <div className="p-6 border-b border-gray-700 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-wide text-white">
            🍕 FoodAdmin
          </h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white shadow-md"
                  : "hover:bg-gray-800 text-gray-300 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

       
      </aside>
      <main className="flex-1 p-8 overflow-auto bg-linear-to-br from-gray-50 to-gray-100">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 animate-fadeIn">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;


