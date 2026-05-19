import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HargaPage from './pages/HargaPage';
import BeliUCPage from './pages/BeliUCPage';
import OrderPage from './pages/OrderPage';
import RiwayatPage from './pages/RiwayatPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  const addOrder = (order) => {
    setOrders((prev) => [...prev, order]);
  };

  const renderPage = () => {
    const props = { user, setUser, setCurrentPage, showToast, orders, addOrder };
    switch (currentPage) {
      case 'home':     return <HomePage {...props} />;
      case 'login':    return <LoginPage {...props} />;
      case 'register': return <RegisterPage {...props} />;
      case 'harga':    return <HargaPage {...props} />;
      case 'beli-uc':  return <BeliUCPage {...props} />;
      case 'order':    return <OrderPage {...props} />;
      case 'riwayat':  return <RiwayatPage {...props} />;
      default:         return <HomePage {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-pubg-dark flex flex-col">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        setUser={setUser}
      />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
