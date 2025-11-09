
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashborad"
import Users from "./pages/Users"
import Categories from "./pages/Categories"
import Products from "./pages/Products"
import Orders from "./pages/Orders"
function App() {
 

  return (
   <Router>
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/users" element={<Users/>}/>
        <Route path="/categories" element={<Categories/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/orders" element={<Orders/>}/>
      </Routes>
    </Layout>
   </Router>
  )
}

export default App
