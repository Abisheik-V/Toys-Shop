import { Routes, Route } from 'react-router-dom';
import Index from './components/Index.jsx';
import Collections from './components/Collections.jsx';
import BabyCollection from './components/Baby-Collection.jsx';
import CreativeToys from './components/Creative-Toys.jsx';
import StemToys from './components/Stem-Toys.jsx';
import SpaceToys from './components/Space-Toys.jsx';
import DinoToys from './components/Dino-Toys.jsx';
import PlushCollections from './components/Plush-Collections.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Cart from './components/Cart.jsx';
import Login from './components/Login.jsx';
import Checkout from './components/Checkout.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/home" element={<Index />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/baby-collection" element={<BabyCollection />} />
      <Route path="/creative-toys" element={<CreativeToys />} />
      <Route path="/stem-toys" element={<StemToys />} />
      <Route path="/space-toys" element={<SpaceToys />} />
      <Route path="/dino-toys" element={<DinoToys />} />
      <Route path="/plush-collections" element={<PlushCollections />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}

export default App;
