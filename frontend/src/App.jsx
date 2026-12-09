import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ShoeDetails from './pages/ShoeDetails';
import NotFound from './pages/NotFound';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import AdminRoute from './components/AdminRoute';
import AdminOrders from './pages/admin/AdminOrders';
import AdminShoes from './pages/admin/AdminShoes';
import ShoeForm from './pages/admin/ShoeForm';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
        <Route path="/shoes/:id" element={<ShoeDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
                <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <AdminOrders />
            </AdminRoute>
          }
        />
                <Route
          path="/admin/shoes"
          element={
            <AdminRoute>
              <AdminShoes />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/shoes/new"
          element={
            <AdminRoute>
              <ShoeForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/shoes/:id/edit"
          element={
            <AdminRoute>
              <ShoeForm />
            </AdminRoute>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;