import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Shop from './pages/Shop';
import ShoeDetails from './pages/ShoeDetails';
import NotFound from './pages/NotFound';
import Cart from './pages/Cart';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/shoes/:id" element={<ShoeDetails />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;