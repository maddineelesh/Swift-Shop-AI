
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Login from './pages/Login';
import OrderHistory from './pages/OrderHistory';
import { Product, CartItem, User, Order, RegisteredUser } from './types';

const ProtectedRoute = ({ children, user }: { children: React.ReactNode, user: User | null }) => {
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(() => {
    const saved = localStorage.getItem('registeredUsers');
    const defaultUsers: RegisteredUser[] = [
      { username: 'sai', password: '1234', role: 'user' },
      { username: 'admin', password: 'admin123', role: 'admin' }
    ];
    return saved ? JSON.parse(saved) : defaultUsers;
  });

  // User-scoped state initialization
  const [favorites, setFavorites] = useState<number[]>(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const u = JSON.parse(savedUser);
      const favs = localStorage.getItem(`favorites_${u.username}`);
      return favs ? JSON.parse(favs) : [];
    }
    return [];
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const u = JSON.parse(savedUser);
      const savedCart = localStorage.getItem(`cart_${u.username}`);
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const u = JSON.parse(savedUser);
      const savedOrders = localStorage.getItem(`orders_${u.username}`);
      return savedOrders ? JSON.parse(savedOrders) : [];
    }
    return [];
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Persist user-specific data whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`favorites_${user.username}`, JSON.stringify(favorites));
    }
  }, [favorites, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.username}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`orders_${user.username}`, JSON.stringify(orders));
    }
  }, [orders, user]);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: product.id, product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Switch context to specific user's data on login
  const login = (userData: User) => {
    setUser(userData);
    const f = localStorage.getItem(`favorites_${userData.username}`);
    const c = localStorage.getItem(`cart_${userData.username}`);
    const o = localStorage.getItem(`orders_${userData.username}`);
    setFavorites(f ? JSON.parse(f) : []);
    setCart(c ? JSON.parse(c) : []);
    setOrders(o ? JSON.parse(o) : []);
  };

  // Switch context to specific user's data on signup
  const signup = (userData: RegisteredUser) => {
    setRegisteredUsers(prev => [...prev, userData]);
    const loggedInUser = { username: userData.username, role: userData.role };
    setUser(loggedInUser);
    setFavorites([]);
    setCart([]);
    setOrders([]);
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setFavorites([]);
    setOrders([]);
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar 
          darkMode={darkMode} 
          onToggleTheme={toggleDarkMode} 
          favoriteCount={favorites.length}
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
          user={user}
          onLogout={logout}
        />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={login} onSignup={signup} registeredUsers={registeredUsers} />} />
            
            <Route path="/products" element={
              <ProtectedRoute user={user}>
                <ProductList favorites={favorites} onToggleFavorite={toggleFavorite} />
              </ProtectedRoute>
            } />
            <Route path="/products/:id" element={
              <ProtectedRoute user={user}>
                <ProductDetail favorites={favorites} onToggleFavorite={toggleFavorite} onAddToCart={addToCart} />
              </ProtectedRoute>
            } />
            <Route path="/favorites" element={
              <ProtectedRoute user={user}>
                <Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />
              </ProtectedRoute>
            } />
            <Route path="/cart" element={
              <ProtectedRoute user={user}>
                <Cart cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />
              </ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute user={user}>
                <Checkout cart={cart} clearCart={clearCart} onOrderComplete={addOrder} />
              </ProtectedRoute>
            } />
            <Route path="/order-history" element={
              <ProtectedRoute user={user}>
                <OrderHistory orders={orders} />
              </ProtectedRoute>
            } />
            <Route path="/order-success" element={
              <ProtectedRoute user={user}>
                <OrderSuccess />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
