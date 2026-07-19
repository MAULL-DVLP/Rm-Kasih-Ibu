import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  BookOpen, 
  Clock, 
  Phone, 
  MapPin, 
  Calendar, 
  User, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag, 
  X, 
  ChevronRight, 
  Check, 
  Search, 
  Bell, 
  LogOut, 
  TrendingUp, 
  Menu, 
  Settings, 
  Map, 
  Info, 
  Filter, 
  Sparkles,
  ChevronDown
} from 'lucide-react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Makanan' | 'Minuman';
  tag: 'Populer' | 'Tradisi' | 'Favorit' | 'Normal';
  popularity: number; // percentage for bestseller bar
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  customerName: string;
  type: 'Meja' | 'Takeaway';
  tableNum: string;
  time: string;
  items: string;
  itemsDetail?: OrderItem[];
  total: number;
  status: 'Diproses' | 'Selesai' | 'Dibatalkan';
  date: string;
}

interface Reservation {
  id: string;
  customerName: string;
  date: string;
  time: string;
  guests: number;
  tableNum: string;
  phone: string;
  status: 'Menunggu' | 'Dikonfirmasi' | 'Selesai';
}

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

// ==========================================
// PRE-SEEDED HERITAGE DATA
// ==========================================

const INITIAL_MENU: MenuItem[] = [
  {
    id: 'gudeg-komplit',
    name: 'Gudeg Komplit',
    description: 'Resep legendaris dengan nangka muda, ayam kampung, dan krecek pedas.',
    price: 65000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL93ATjyzI0BGm4kXq6M1SI8Ih6etDHUPnXg3cqPYF3GKHC_EmeWyWek_eMnHCRFTxclpYJ9eqhiJaO_H2NvziJdZffWmtrSs_dckqz75yuHAV5ViRN-I0Tz-FKNEfAToseA3v3mrfOAKpjxwfqLxiDSodqTDXcItdadXbhmB--4SPofGT6tFDhVxIm7NUPkOtOmaW6lCDsWmVBBukdrh42orFukgtsYTs8Ml8HBPzLnmITKH8wn9pHIfMfsQK9MrbqulGyRrPZ0bD',
    category: 'Makanan',
    tag: 'Populer',
    popularity: 85
  },
  {
    id: 'nasi-liwet-solo',
    name: 'Nasi Liwet Solo',
    description: 'Nasi gurih dengan suwiran ayam, sayur labu siam, dan areh santan kental.',
    price: 55000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3FejBerhRaq0zEnsP1f-72SeGtn_zHbWb9Id_dwd50Ai_Jbr5pBhrfzNcTK6r_8poPxoBuouOGVjPvEWhM9V-2WepTIcfMsYnuBT4KQ19NhOZ5rpIP5HdNYVOBhNmOUKY5_QpObH-PjpSq1maxjGa_3t5YD0clZnKCXBR_KQAHKgnz9Fq96SQR8fBj4aKzISVodsO3jfCMMxdUwif0O0Z7w1T6YGC3NCXalOP6-Y9hEPEiar9E1Cw5iJVDBcdzIkPNLuCRyOLIUPP',
    category: 'Makanan',
    tag: 'Tradisi',
    popularity: 68
  },
  {
    id: 'ayam-goreng-kalasan',
    name: 'Ayam Goreng Kalasan',
    description: 'Ayam goreng bumbu manis gurih dengan kremesan renyah yang khas.',
    price: 48000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGv_BodcJmYq3uEEJEo9YyFCL00kFrLovXF2YNcd1DfP-lg7X8h1Y_OgKSs2dRDcfcPfsX5ZrGuMZqn_xaByPPTOZPxNWh4s6sBjrj3oGktIdNgVd0Xhm_0LUIBLXlozSMc-5KHCWWUk-aPZMUR4EI5SBWV84kjvzEaqJhislofhBWaXgGz62oH3XCcW0CeQUrVi3q81OGdrcQ40Sd0STsh-M1kd4fuHxTXRHlYkb8Q3I6tCaq2K9FyY3BIGcVfqFXSEjFzOYGpmqD',
    category: 'Makanan',
    tag: 'Favorit',
    popularity: 78
  },
  {
    id: 'soto-betawi',
    name: 'Soto Betawi',
    description: 'Soto daging sapi kuah santan kental berempah khas dengan kentang dan emping.',
    price: 45000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnoabf2d3GUCzFvPaf7Twp4Ua7UkWwWw65xRsNvv64Q2WBJRnhpO-E1iEIZTqG_QcQdqQGdVrryDfbYLpUedyqhI1HVKN5oA9u5KlNEbHJh7bI8vG0E2iECQpvMzQcQaIY8Gnc9nj5FEk91LwlWaziKwmDmriIoOqGRFD4UrSJVsGky0FFGKItauHzRzRMtF9bC-L4imvhBYCXcATNjTH7ws6IkowNpEdTRtiGDG4cZhWmLbxCsUiZSN0A_2I83vC0I6V32WmIn1RO',
    category: 'Makanan',
    tag: 'Normal',
    popularity: 60
  },
  {
    id: 'sate-ayam-madura',
    name: 'Sate Ayam Madura',
    description: 'Sate ayam bumbu kacang kental manis, disajikan hangat dengan bawang goreng.',
    price: 50000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeQORq1RUXrBOPazJgTX-0bS5E8ehVDYS1V1GvB8ycLT8WvP91Q_OktfRjhhdTbJvVjqju88pz82gpHXzBoGuiD2xxoWnPDDBssorzgmsaJpH0xERhiIMwRTnnkssk5SZqTchySR-Bn8LDQD07FCrjOb7C11xHOx6TNW2vLmBTZdkGupH4QYujxqoGjNc1UnxEPvvM_dWBXS0AYfWe1ZCnODTizVBDoQwB7iJedKl7Xi-Rf-A1m43Xie3vcZ_SFxYpxj3-jd0qgDrb',
    category: 'Makanan',
    tag: 'Populer',
    popularity: 72
  },
  {
    id: 'es-dawet-ayu',
    name: 'Es Dawet Ayu',
    description: 'Minuman tradisional dengan cendol hijau, santan gurih, dan saus gula kelapa.',
    price: 15000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpukWRAUKbVmqrjRVpIZL7gS7JEzlGOOYVeiXiMEGIxAmx9P7shh75QqfC8XBmZLz1bTF8fGLp-rwqKdkOiw17HNXrY4mrM50piG6InRQRVRIyqaMnOtp3cXAwjUNH81GrWAuyE84CuQI1QSL0zulWvxXmnhesa468NFtNVqcTAkE2jxZbFFZo32SG6trEzN0XOHJp6kKTUDiN62ZSbyT9MDlGZXxHIlvXn4RRWogTaVeoYEKDPmRfwgonV2aZaUoBKimGwB-_S0sq',
    category: 'Minuman',
    tag: 'Favorit',
    popularity: 65
  },
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    description: 'Teh melati wangi khas Jawa dengan es batu segar dan manis alami.',
    price: 12000,
    image: '/es-teh-manis.png',
    category: 'Minuman',
    tag: 'Normal',
    popularity: 52
  },
  {
    id: 'nasi-goreng-spesial',
    name: 'Nasi Goreng Spesial',
    description: 'Nasi goreng bumbu tradisional dengan telur mata sapi, krupuk, dan lalapan.',
    price: 35000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYHKE7XlHFvG9akjq24JlwETn-zmq-AM0oXkVVrjyqqt7MRIH8muSpfXOOUtLbawjXSMBGFu3RRrDz_9Hc_vcecNPOhgun1uzuMDVHp36RPSnzvdAiM0O7hCMOyEp2Pt2_AL0righImw5D2KnBXO8kyx2gn8diqK6mPYtZQo6peUj7ZjtegRnqSA0h7vO3iQfsLT3HRW9emU3UyQzaiNfIgqG8Im-pxh_uU8SiGlyo9q8qKrbHpTei5_iydAHJeWBmpkcDwBt5eeHZ',
    category: 'Makanan',
    tag: 'Tradisi',
    popularity: 58
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'KI-9921',
    customerName: 'Budi Santoso',
    type: 'Meja',
    tableNum: '04',
    time: '12:45',
    items: 'Soto Betawi, Es Dawet Ayu',
    itemsDetail: [
      { name: 'Soto Betawi', price: 45000, quantity: 1 },
      { name: 'Es Dawet Ayu', price: 15000, quantity: 1 }
    ],
    total: 125000, // custom seeded values matching mockup
    status: 'Diproses',
    date: '2026-07-16'
  },
  {
    id: 'KI-9920',
    customerName: 'Siti Aminah',
    type: 'Takeaway',
    tableNum: '-',
    time: '12:40',
    items: 'Nasi Goreng Kambing (2)',
    itemsDetail: [
      { name: 'Nasi Goreng Spesial', price: 35000, quantity: 2 }
    ],
    total: 90000,
    status: 'Selesai',
    date: '2026-07-16'
  },
  {
    id: 'KI-9919',
    customerName: 'Andi Wijaya',
    type: 'Meja',
    tableNum: '12',
    time: '12:30',
    items: 'Gudeg Komplit, Wedang Ronde',
    itemsDetail: [
      { name: 'Gudeg Komplit', price: 65000, quantity: 1 },
      { name: 'Es Dawet Ayu', price: 15000, quantity: 1 }
    ],
    total: 175000,
    status: 'Selesai',
    date: '2026-07-16'
  },
  {
    id: 'KI-9918',
    customerName: 'Ratna Dewi',
    type: 'Meja',
    tableNum: '02',
    time: '12:20',
    items: 'Sate Ayam (30 tusuk)',
    itemsDetail: [
      { name: 'Sate Ayam Madura', price: 50000, quantity: 3 }
    ],
    total: 150000,
    status: 'Dibatalkan',
    date: '2026-07-16'
  }
];

const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'RSV-001',
    customerName: 'Hendra Lesmana',
    date: '2026-07-16',
    time: '12:30',
    guests: 4,
    tableNum: '05',
    phone: '+62 812 3456 7890',
    status: 'Dikonfirmasi'
  },
  {
    id: 'RSV-002',
    customerName: 'Amelia Putri',
    date: '2026-07-16',
    time: '13:00',
    guests: 2,
    tableNum: '01',
    phone: '+62 856 7890 1234',
    status: 'Menunggu'
  },
  {
    id: 'RSV-003',
    customerName: 'Joko Widodo',
    date: '2026-07-16',
    time: '18:30',
    guests: 6,
    tableNum: '08',
    phone: '+62 821 1111 2222',
    status: 'Dikonfirmasi'
  },
  {
    id: 'RSV-004',
    customerName: 'Megawati',
    date: '2026-07-16',
    time: '19:00',
    guests: 4,
    tableNum: '03',
    phone: '+62 819 9999 8888',
    status: 'Menunggu'
  }
];

// Default mockup cart session representing Page 2
const MOCK_CHECKOUT_SESSION_ITEMS: CartItem[] = [
  {
    menuItem: {
      id: 'gudeg-komplit',
      name: 'Gudeg Komplit',
      description: 'Ayam Kampung, Telur, Krecek',
      price: 45000, // Custom receipt price matching image 2
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL93ATjyzI0BGm4kXq6M1SI8Ih6etDHUPnXg3cqPYF3GKHC_EmeWyWek_eMnHCRFTxclpYJ9eqhiJaO_H2NvziJdZffWmtrSs_dckqz75yuHAV5ViRN-I0Tz-FKNEfAToseA3v3mrfOAKpjxwfqLxiDSodqTDXcItdadXbhmB--4SPofGT6tFDhVxIm7NUPkOtOmaW6lCDsWmVBBukdrh42orFukgtsYTs8Ml8HBPzLnmITKH8wn9pHIfMfsQK9MrbqulGyRrPZ0bD',
      category: 'Makanan',
      tag: 'Populer',
      popularity: 85
    },
    quantity: 1
  },
  {
    menuItem: {
      id: 'nasi-liwet-solo',
      name: 'Nasi Liwet Solo',
      description: 'Gurih Santan & Sayur Labu',
      price: 38000, // Custom receipt price matching image 2
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3FejBerhRaq0zEnsP1f-72SeGtn_zHbWb9Id_dwd50Ai_Jbr5pBhrfzNcTK6r_8poPxoBuouOGVjPvEWhM9V-2WepTIcfMsYnuBT4KQ19NhOZ5rpIP5HdNYVOBhNmOUKY5_QpObH-PjpSq1maxjGa_3t5YD0clZnKCXBR_KQAHKgnz9Fq96SQR8fBj4aKzISVodsO3jfCMMxdUwif0O0Z7w1T6YGC3NCXalOP6-Y9hEPEiar9E1Cw5iJVDBcdzIkPNLuCRyOLIUPP',
      category: 'Makanan',
      tag: 'Tradisi',
      popularity: 68
    },
    quantity: 1
  },
  {
    menuItem: {
      id: 'es-teh-manis',
      name: 'Es Teh Manis',
      description: 'Teh Wangi Melati (2x)',
      price: 12000,
      image: '/es-teh-manis.png',
      category: 'Minuman',
      tag: 'Normal',
      popularity: 52
    },
    quantity: 1 // Representing the set (total Rp 12.000)
  }
];

export default function App() {
  // ==========================================
  // VIEW NAVIGATION STATE
  // ==========================================
  // 'landing' | 'checkout' | 'admin' | 'login'
  const [currentView, setCurrentView] = useState<'landing' | 'checkout' | 'admin' | 'login'>('landing');
  const [activeSection, setActiveSection] = useState<'beranda' | 'menu' | 'tentang-kami'>('beranda');

  // ==========================================
  // AUTH STATE
  // ==========================================
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // ==========================================
  // DATA STATES (Backed by localStorage)
  // ==========================================
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    // Force clear old localStorage if data version doesn't have category field
    const APP_DATA_VERSION = 'v3-images';
    if (localStorage.getItem('ki_data_version') !== APP_DATA_VERSION) {
      localStorage.removeItem('ki_menu');
      localStorage.setItem('ki_data_version', APP_DATA_VERSION);
      return INITIAL_MENU;
    }
    const saved = localStorage.getItem('ki_menu');
    if (saved) {
      const parsed = JSON.parse(saved) as MenuItem[];
      if (parsed.length > 0 && !parsed[0].category) {
        localStorage.removeItem('ki_menu');
        return INITIAL_MENU;
      }
      return parsed;
    }
    return INITIAL_MENU;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ki_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('ki_reservations');
    return saved ? JSON.parse(saved) : INITIAL_RESERVATIONS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  
  // ==========================================
  // MODAL & INTERACTIVE STATES
  // ==========================================
  const [isReservasiModalOpen, setIsReservasiModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuEditorOpen, setIsMenuEditorOpen] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<'pesanan' | 'menu' | 'reservasi' | 'pengaturan'>('pesanan');
  
  // Category filter for customer menu
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<'Semua' | 'Makanan' | 'Minuman'>('Semua');
  // Category filter for admin menu manager
  const [adminMenuCategoryFilter, setAdminMenuCategoryFilter] = useState<'Semua' | 'Makanan' | 'Minuman'>('Semua');
  
  // Checkout custom details
  const [checkoutCustomerName, setCheckoutCustomerName] = useState('Pelanggan Setia');
  const [checkoutType, setCheckoutType] = useState<'Meja' | 'Takeaway'>('Meja');
  const [checkoutTable, setCheckoutTable] = useState('04');

  // Search filter for Admin
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  
  // Notification system
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Form State for New Reservation
  const [newRsv, setNewRsv] = useState({
    name: '',
    date: '2026-07-16',
    time: '12:00',
    guests: 2,
    tableNum: '01',
    phone: ''
  });

  // Selected item to edit in Menu Manager
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);

  // ==========================================
  // EFFECTS: Persist to localStorage
  // ==========================================
  useEffect(() => {
    localStorage.setItem('ki_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('ki_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ki_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Auth guard: redirect to login if accessing admin while not logged in
  useEffect(() => {
    if (currentView === 'admin' && !isLoggedIn) {
      setCurrentView('login');
    }
  }, [currentView, isLoggedIn]);

  // ==========================================
  // HANDLERS & HELPER FUNCTIONS
  // ==========================================
  const triggerNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleResetData = () => {
    if (window.confirm('Apakah Anda ingin menyetel ulang semua data ke bawaan pabrik?')) {
      setMenuItems(INITIAL_MENU);
      setOrders(INITIAL_ORDERS);
      setReservations(INITIAL_RESERVATIONS);
      setCart([]);
      localStorage.removeItem('ki_menu');
      localStorage.removeItem('ki_orders');
      localStorage.removeItem('ki_reservations');
      triggerNotification('Semua data berhasil disetel ulang ke kondisi awal', 'info');
    }
  };

  // Add item to Cart
  const handleAddToCart = (item: MenuItem) => {
    const existing = cart.find(c => c.menuItem.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { menuItem: item, quantity: 1 }]);
    }
    triggerNotification(`${item.name} ditambahkan ke keranjang`, 'success');
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    const existing = cart.find(c => c.menuItem.id === id);
    if (!existing) return;
    const newQty = existing.quantity + delta;
    if (newQty <= 0) {
      setCart(cart.filter(c => c.menuItem.id !== id));
    } else {
      setCart(cart.map(c => c.menuItem.id === id ? { ...c, quantity: newQty } : c));
    }
  };

  // Load the standard mockup items for checkout
  const handleLoadMockCheckout = () => {
    setCart(MOCK_CHECKOUT_SESSION_ITEMS);
    setCheckoutCustomerName('Ahmad Dhani');
    setCheckoutType('Meja');
    setCheckoutTable('04');
    setCurrentView('checkout');
    triggerNotification('Memuat simulasi struk menu sesuai gambar 2', 'info');
  };

  // Place custom checkout order
  const handleProceedToCheckout = () => {
    if (cart.length === 0) {
      triggerNotification('Keranjang Anda kosong. Silakan pilih menu terlebih dahulu.', 'error');
      return;
    }
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  // Confirm QRIS Payment and write to order list (Dashboard)
  const handleConfirmPayment = () => {
    const orderId = `KI-${Math.floor(1000 + Math.random() * 9000)}`;
    const dateStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    // Sum total
    const subtotal = cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;

    const newOrder: Order = {
      id: orderId,
      customerName: checkoutCustomerName || 'Pelanggan Setia',
      type: checkoutType,
      tableNum: checkoutType === 'Meja' ? checkoutTable : '-',
      time: timeStr,
      items: cart.map(c => `${c.menuItem.name} (${c.quantity})`).join(', '),
      itemsDetail: cart.map(c => ({
        name: c.menuItem.name,
        price: c.menuItem.price,
        quantity: c.quantity
      })),
      total: total,
      status: 'Diproses',
      date: dateStr
    };

    setOrders([newOrder, ...orders]);
    setCart([]); // Reset Cart
    triggerNotification(`Pembayaran Berhasil! Pesanan ${orderId} sedang diproses oleh dapur.`, 'success');
    setCurrentView('landing'); // Back to landing
  };

  // Submit Reservation
  const handleCreateReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRsv.name || !newRsv.phone) {
      triggerNotification('Mohon lengkapi nama dan nomor telepon Anda.', 'error');
      return;
    }

    const rsvId = `RSV-${Math.floor(100 + Math.random() * 900)}`;
    const newReservation: Reservation = {
      id: rsvId,
      customerName: newRsv.name,
      date: newRsv.date,
      time: newRsv.time,
      guests: Number(newRsv.guests),
      tableNum: newRsv.tableNum,
      phone: newRsv.phone,
      status: 'Menunggu'
    };

    setReservations([newReservation, ...reservations]);
    setIsReservasiModalOpen(false);
    // Reset Form
    setNewRsv({
      name: '',
      date: '2026-07-16',
      time: '12:00',
      guests: 2,
      tableNum: '01',
      phone: ''
    });

    triggerNotification(`Reservasi Berhasil Diajukan dengan ID ${rsvId}! Silakan periksa dashboard untuk konfirmasi.`, 'success');
  };

  // Toggle order status in Admin Panel
  const handleToggleOrderStatus = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (!order) return;

    let nextStatus: 'Diproses' | 'Selesai' | 'Dibatalkan' = 'Diproses';
    if (order.status === 'Diproses') nextStatus = 'Selesai';
    else if (order.status === 'Selesai') nextStatus = 'Dibatalkan';
    else if (order.status === 'Dibatalkan') nextStatus = 'Diproses';

    setOrders(orders.map(o => o.id === id ? { ...o, status: nextStatus } : o));
    triggerNotification(`Status pesanan ${id} diubah menjadi ${nextStatus}`, 'info');
  };

  // Toggle reservation status in Admin Panel
  const handleToggleRsvStatus = (id: string, status: 'Menunggu' | 'Dikonfirmasi' | 'Selesai') => {
    setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
    triggerNotification(`Status reservasi ${id} diperbarui`, 'info');
  };

  // Save changes to menu item
  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenuItem) return;

    setMenuItems(menuItems.map(m => m.id === editingMenuItem.id ? editingMenuItem : m));
    setEditingMenuItem(null);
    triggerNotification('Daftar menu berhasil diperbarui', 'success');
  };

  // Admin Dashboard Statistics
  const completedOrders = orders.filter(o => o.status === 'Selesai');
  const seededRevenue = 12400000;
  const revenueFromOrders = completedOrders.reduce((acc, curr) => acc + curr.total, 0);
  const totalRevenue = revenueFromOrders + seededRevenue;

  // Estimasi HPP (Harga Pokok Penjualan) ~55% dari pendapatan (rata-rata restoran)
  const HPP_RATIO = 0.55;
  const estimatedHPP = Math.round(totalRevenue * HPP_RATIO);
  const grossProfit = totalRevenue - estimatedHPP;
  const grossMargin = ((grossProfit / totalRevenue) * 100).toFixed(1);

  // Biaya operasional estimasi (gaji, listrik, sewa, dll) ~25% dari pendapatan
  const OPEX_RATIO = 0.25;
  const estimatedOpex = Math.round(totalRevenue * OPEX_RATIO);
  const netProfit = grossProfit - estimatedOpex;
  const netMargin = ((netProfit / totalRevenue) * 100).toFixed(1);

  // Data keuntungan 7 hari terakhir (simulasi dengan variasi realistis)
  const profitTrend7Days = [
    { day: 'Sen', revenue: 1850000, profit: 370000 },
    { day: 'Sel', revenue: 2100000, profit: 420000 },
    { day: 'Rab', revenue: 1680000, profit: 336000 },
    { day: 'Kam', revenue: 2340000, profit: 468000 },
    { day: 'Jum', revenue: 2780000, profit: 556000 },
    { day: 'Sab', revenue: 3150000, profit: 630000 },
    { day: 'Min', revenue: 2890000, profit: 578000 },
  ];
  const maxTrendRevenue = Math.max(...profitTrend7Days.map(d => d.revenue));

  // Breakdown keuntungan per kategori
  const categoryBreakdown = [
    { label: 'Makanan Tradisional', revenue: Math.round(totalRevenue * 0.68), pct: 68, color: 'bg-amber-600' },
    { label: 'Minuman & Dessert', revenue: Math.round(totalRevenue * 0.22), pct: 22, color: 'bg-blue-600' },
    { label: 'Paket & Bundling', revenue: Math.round(totalRevenue * 0.10), pct: 10, color: 'bg-green-600' },
  ];

  const stats = {
    totalOrders: orders.filter(o => o.status !== 'Dibatalkan').length,
    revenue: totalRevenue,
    activeReservations: reservations.filter(r => r.status !== 'Selesai').length
  };

  // Filtered orders for admin search
  const filteredOrders = orders.filter(o => {
    const query = adminSearchQuery.toLowerCase();
    return (
      o.customerName.toLowerCase().includes(query) ||
      o.id.toLowerCase().includes(query) ||
      o.items.toLowerCase().includes(query) ||
      o.tableNum.includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-background text-on-surface font-body relative overflow-x-hidden">
      
      {/* ==========================================
          PERSISTENT ATOMS: FLOATING TOASTS & SWITCHER
          ========================================== */}
      {notification && (
        <div className="fixed bottom-6 left-6 z-[100] max-w-sm bg-primary border-2 border-outline-variant text-surface px-6 py-4 rounded shadow-2xl flex items-center gap-3 animate-bounce">
          <span className="material-symbols-outlined text-tertiary-fixed text-2xl">
            {notification.type === 'success' ? 'check_circle' : notification.type === 'error' ? 'error' : 'info'}
          </span>
          <div>
            <p className="font-label-lg uppercase tracking-wider text-xs opacity-75">Sistem Kasih Ibu</p>
            <p className="font-body-md text-sm">{notification.message}</p>
          </div>
          <button onClick={() => setNotification(null)} className="ml-auto text-surface/50 hover:text-surface">
            <X size={16} />
          </button>
        </div>
      )}

      {/* ==========================================
          LOGIN VIEW
          ========================================== */}
      {currentView === 'login' && (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-surface-container/30"></div>
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-tertiary/5 rounded-full translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10 w-full max-w-md px-6">
            {/* Logo & Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4 shadow-lg">
                <User size={32} className="text-surface" />
              </div>
              <h1 className="font-display text-3xl text-primary font-bold mb-1">Kasih Ibu</h1>
              <p className="text-on-surface-variant text-sm uppercase tracking-widest font-label-lg">Portal Admin</p>
            </div>

            {/* Login Card */}
            <div className="bg-surface border border-outline/20 shadow-2xl p-8">
              <h2 className="font-display text-xl text-on-surface font-bold mb-6">Masuk ke Dashboard</h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (loginUsername === '41523010080' && loginPassword === 'jawajawajawa') {
                    setIsLoggedIn(true);
                    setLoginError('');
                    setLoginUsername('');
                    setLoginPassword('');
                    setCurrentView('admin');
                    triggerNotification('Selamat datang, Admin!', 'success');
                  } else {
                    setLoginError('Username atau password salah. Silakan coba lagi.');
                  }
                }}
                className="flex flex-col gap-5"
              >
                {/* Username Field */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-lg text-xs uppercase tracking-wider text-on-surface-variant">Username / NIM</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => { setLoginUsername(e.target.value); setLoginError(''); }}
                      placeholder="Masukkan username"
                      className="w-full pl-10 pr-4 py-3 bg-surface-container border border-outline/30 text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-lg text-xs uppercase tracking-wider text-on-surface-variant">Password</label>
                  <div className="relative">
                    <Settings size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => { setLoginPassword(e.target.value); setLoginError(''); }}
                      placeholder="Masukkan password"
                      className="w-full pl-10 pr-10 py-3 bg-surface-container border border-outline/30 text-on-surface placeholder-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-base">{showPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {loginError && (
                  <div className="flex items-center gap-2 text-red-500 bg-red-50 border border-red-200 px-3 py-2 text-sm">
                    <X size={14} />
                    <span>{loginError}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-primary text-surface py-3 font-label-lg uppercase tracking-widest text-sm hover:bg-tertiary transition-all active:scale-95 mt-2 shadow-lg"
                >
                  Masuk
                </button>
              </form>

              {/* Back to Homepage */}
              <div className="mt-6 text-center border-t border-outline/10 pt-6">
                <button
                  onClick={() => {
                    setCurrentView('landing');
                    setLoginError('');
                    setLoginUsername('');
                    setLoginPassword('');
                  }}
                  className="text-on-surface-variant hover:text-primary text-sm transition-colors flex items-center gap-2 mx-auto"
                >
                  <ChevronRight size={14} className="rotate-180" />
                  Kembali ke Beranda
                </button>
              </div>
            </div>

            <p className="text-center text-on-surface-variant/50 text-xs mt-6">
              &copy; 2026 Kasih Ibu Restaurant Management System
            </p>
          </div>
        </div>
      )}


      {/* ==========================================
          VIEW 1: LANDING PAGE & CUSTOMER FRONT
          ========================================== */}
      {currentView === 'landing' && (
        <div className="flex flex-col min-h-screen">
          
          {/* Header */}
          <header className="fixed w-full top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline/20">
            <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-10 py-4">
              <div 
                className="font-display text-2xl text-primary tracking-tight font-bold cursor-pointer hover:opacity-80"
                onClick={() => {
                  setActiveSection('beranda');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Kasih Ibu
              </div>

              {/* Navigation Menu Links */}
              <div className="hidden md:flex items-center gap-8">
                <button 
                  onClick={() => {
                    setActiveSection('beranda');
                    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`font-label-lg uppercase text-sm pb-1 transition-all ${activeSection === 'beranda' ? 'text-primary active-nav-taper font-bold' : 'text-on-surface-variant hover:text-primary'}`}
                >
                  Beranda
                </button>
                
                <button 
                  onClick={() => {
                    setActiveSection('menu');
                    document.getElementById('special-menu')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`font-label-lg uppercase text-sm pb-1 transition-all ${activeSection === 'menu' ? 'text-primary active-nav-taper font-bold' : 'text-on-surface-variant hover:text-primary'}`}
                >
                  Menu
                </button>

                <button 
                  onClick={() => {
                    setActiveSection('tentang-kami');
                    document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`font-label-lg uppercase text-sm pb-1 transition-all ${activeSection === 'tentang-kami' ? 'text-primary active-nav-taper font-bold' : 'text-on-surface-variant hover:text-primary'}`}
                >
                  Tentang Kami
                </button>
              </div>

              {/* Action Buttons: Cart Counter, Reservasi & Admin */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2 text-primary hover:bg-surface-container rounded-full transition-all"
                >
                  <ShoppingBag size={20} />
                  {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-tertiary-container text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                      {cart.reduce((a, b) => a + b.quantity, 0)}
                    </span>
                  )}
                </button>

                <button 
                  onClick={() => setIsReservasiModalOpen(true)}
                  className="bg-primary-container text-on-primary-container px-6 py-2.5 font-label-lg uppercase text-xs tracking-wider primary-btn-inlay hover:bg-tertiary-container transition-all hover:text-white cursor-pointer"
                >
                  Reservasi
                </button>

                <button
                  onClick={() => {
                    if (isLoggedIn) {
                      setCurrentView('admin');
                    } else {
                      setCurrentView('login');
                    }
                  }}
                  className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all"
                  title="Portal Admin"
                >
                  <Settings size={18} />
                </button>
              </div>
            </nav>
          </header>

          {/* Main Body */}
          <main className="pt-16 flex-grow">
            
            {/* Hero Section */}
            <section id="hero" className="relative h-[800px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-primary-container/40 z-10"></div>
              <img 
                className="absolute inset-0 w-full h-full object-cover select-none" 
                alt="Joglo interior" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ6nVjpjjT5PV_bbycjvnwW3l5qI1ztBjPqf5mSqeXdn89SwscBACGKLnYaXbdjL6JV46F54zHWHb7MQXegUyL_7XTyQCnUmgFJ90jRKXdEoLWrOFvqV5MPbEHTDNlbk5DQ0eRqLr1h26Ih7s85POARadECLJ7WgFeAYuhEScooyo1oxDeGw59_SxLrsg1vLHH4dgYA-s3R10Jij5t1rJ97_eFc7EUjLQLyzoJV62KkWjkrDOIHIpsRIom55b7nZLujSp9p_J9kbnD"
              />
              <div className="relative z-20 text-center px-4 max-w-3xl">
                <h1 className="font-display text-4xl md:text-6xl text-surface-bright mb-6 leading-tight font-bold drop-shadow-lg">
                  Cita Rasa Otentik dari Dapur Ibu
                </h1>
                <p className="font-body text-lg md:text-xl text-surface-container-low mb-8 max-w-2xl mx-auto drop-shadow">
                  Menyajikan kehangatan tradisi Jawa dalam setiap hidangan resep turun-temurun yang diproses dengan kasih sayang dan bahan pilihan.
                </p>
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => {
                      document.getElementById('special-menu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-surface-bright text-primary px-8 py-3.5 font-label-lg uppercase text-xs tracking-widest hover:bg-tertiary-fixed transition-all border border-primary/20 cursor-pointer shadow-lg"
                  >
                    Lihat Menu
                  </button>
                </div>
              </div>
            </section>

            {/* Featured Menu Section */}
            <section id="special-menu" className="max-w-7xl mx-auto px-6 md:px-10 py-16">
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-2 font-bold">Menu Istimewa Kami</h2>
                <div className="gebyok-divider">
                  <span className="diamond"></span>
                </div>
                <p className="text-on-surface-variant max-w-md mx-auto -mt-6">Hidangan pusaka warisan leluhur yang diramu khusus menggunakan bumbu rempah tradisional Jawa.</p>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex justify-center gap-3 mb-10">
                {(['Semua', 'Makanan', 'Minuman'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setMenuCategoryFilter(cat)}
                    className={`px-6 py-2.5 font-label-lg uppercase text-xs tracking-widest border transition-all cursor-pointer flex items-center gap-2 ${
                      menuCategoryFilter === cat
                        ? 'bg-primary text-surface border-primary shadow-md'
                        : 'bg-surface text-on-surface-variant border-outline/30 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {cat === 'Makanan' && <Utensils size={13} />}
                    {cat === 'Minuman' && <span className="material-symbols-outlined text-sm leading-none">local_drink</span>}
                    {cat === 'Semua' && <span className="material-symbols-outlined text-sm leading-none">grid_view</span>}
                    {cat}
                  </button>
                ))}
              </div>

              {/* Card Grid — Featured (top items per category) */}
              {(() => {
                const featured = menuCategoryFilter === 'Semua'
                  ? menuItems.slice(0, 3)
                  : menuItems.filter(i => i.category === menuCategoryFilter).slice(0, 3);
                return (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featured.map((item) => (
                      <div key={item.id} className="card-frame bg-surface group flex flex-col justify-between h-full hover:shadow-xl transition-all duration-300">
                        <div className="aspect-[4/5] overflow-hidden relative">
                          <img 
                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                            alt={item.name} 
                            src={item.image}
                          />
                          <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                            <span className={`text-[9px] uppercase font-label-lg tracking-widest px-2.5 py-1 border shadow-md ${item.category === 'Minuman' ? 'bg-blue-700 text-white border-blue-800' : 'bg-amber-700 text-white border-amber-800'}`}>
                              {item.category}
                            </span>
                          </div>
                          {item.tag !== 'Normal' && (
                            <span className="absolute top-4 right-4 bg-primary text-surface-bright text-[10px] uppercase font-label-lg tracking-widest px-3 py-1.5 border border-outline shadow-md">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        
                        <div className="p-6 flex-grow flex flex-col justify-between">
                          <div>
                            <h3 className="font-display text-xl md:text-2xl text-primary mb-2 font-bold">{item.name}</h3>
                            <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-2">{item.description}</p>
                          </div>
                          
                          <div className="flex justify-between items-center mt-auto border-t border-outline/10 pt-4">
                            <span className="font-label-lg text-base text-primary font-bold">
                              Rp {item.price.toLocaleString('id-ID')}
                            </span>
                            
                            <button 
                              onClick={() => handleAddToCart(item)}
                              className="bg-primary text-surface px-4 py-2 text-xs uppercase tracking-wider font-label-lg hover:bg-tertiary transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
                            >
                              <Plus size={14} />
                              Pesan
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}

              {/* Complete Interactive Menu Section */}
              {(() => {
                const rest = menuCategoryFilter === 'Semua'
                  ? menuItems.slice(3)
                  : menuItems.filter(i => i.category === menuCategoryFilter).slice(3);
                if (rest.length === 0) return null;
                return (
                  <div className="mt-16 bg-surface-container/50 border border-outline/20 p-8 rounded-lg">
                    <h3 className="font-display text-2xl text-primary mb-6 text-center font-bold">
                      Daftar {menuCategoryFilter === 'Semua' ? 'Menu' : menuCategoryFilter} Selengkapnya
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {rest.map((item) => (
                        <div key={item.id} className="bg-surface p-4 border border-outline/10 flex gap-4 items-center rounded hover:shadow-md transition-all">
                          <div className="w-20 h-20 bg-surface-container overflow-hidden flex-shrink-0 border border-outline/10">
                            {item.image ? (
                              <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-primary/40"><Utensils size={24} /></div>
                            )}
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className={`text-[9px] uppercase font-label-lg tracking-widest px-2 py-0.5 rounded ${item.category === 'Minuman' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                                  {item.category}
                                </span>
                                <h4 className="font-display text-base text-primary font-bold mt-0.5">{item.name}</h4>
                              </div>
                              <span className="font-label-lg text-sm text-primary font-bold ml-2">Rp {item.price.toLocaleString('id-ID')}</span>
                            </div>
                            <p className="font-body text-xs text-on-surface-variant mt-1 line-clamp-1">{item.description}</p>
                            <button 
                              onClick={() => handleAddToCart(item)}
                              className="text-xs text-on-tertiary-container hover:text-tertiary font-bold flex items-center gap-1 mt-2 transition-all cursor-pointer"
                            >
                              + Tambah Pesanan
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </section>

            {/* Philosophy Section */}
            <section id="philosophy" className="relative bg-surface-container-low py-24 overflow-hidden">
              <div className="absolute inset-0 batik-pattern"></div>
              <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-8 font-bold">Warisan Rasa Kasih Ibu</h2>
                <p className="font-body text-base md:text-lg text-on-surface mb-8 leading-relaxed">
                  Di Rumah Makan Kasih Ibu, kami percaya bahwa masakan yang lezat bermula dari hati yang tulus. Menggunakan metode memasak tradisional dengan tungku kayu dan rempah-rempah yang ditumbuk manual, kami menjaga keaslian rasa yang kian langka di era modern.
                </p>
                <p className="font-body text-base md:text-lg text-on-surface italic font-serif">
                  "Setiap suapan adalah sebentuk pelukan, sebuah pengingat akan kehangatan rumah."
                </p>
                <div className="mt-12 flex justify-center text-tertiary-container text-5xl">
                  <span className="material-symbols-outlined text-5xl text-tertiary-container block">spa</span>
                </div>
              </div>
            </section>

            {/* Location & Hours Section */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                
                {/* Visual Interactive Map Placeholder */}
                <div className="order-2 md:order-1">
                  <div className="card-frame overflow-hidden aspect-video bg-surface-container shadow-inner">
                    <div className="w-full h-full flex flex-col items-center justify-center bg-surface-container-high/60 relative p-8 text-center">
                      
                      {/* Javanese Heritage Map Graphic SVG */}
                      <div className="absolute inset-0 opacity-10 select-none pointer-events-none batik-pattern"></div>
                      
                      <div className="relative z-10">
                        <MapPin className="text-primary mx-auto mb-4 animate-bounce" size={40} />
                        <p className="font-label-lg uppercase tracking-widest text-primary font-bold">Yogyakarta, Indonesia</p>
                        <p className="text-xs text-on-surface-variant mt-2 max-w-xs mx-auto">Jl. Malioboro No. 42, Ngupasan, Kec. Gondomanan, Kota Yogyakarta</p>
                        
                        {/* Interactive trigger to show coordinates */}
                        <div className="mt-6 inline-flex gap-2 items-center text-xs bg-primary text-surface px-4 py-2 cursor-pointer hover:bg-tertiary transition-all" onClick={() => triggerNotification("Membuka Peta Google Maps Yogyakarta... (Simulasi)", "info")}>
                          <Map size={14} />
                          <span>Peta Lokasi Interaktif</span>
                        </div>
                      </div>
                      
                      {/* Compass/Design decor */}
                      <div className="absolute right-4 bottom-4 text-[10px] font-mono opacity-55 text-primary">
                        S 7.7972° / E 110.3688°
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Column */}
                <div className="order-1 md:order-2 space-y-6">
                  <h2 className="font-display text-3xl text-primary font-bold">Kunjungi Kediaman Kami</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-primary text-2xl mt-1">location_on</span>
                      <div>
                        <h4 className="font-label-lg uppercase text-xs tracking-wider font-bold mb-1">Alamat</h4>
                        <p className="font-body text-sm text-on-surface-variant">
                          Jl. Malioboro No. 42, Ngupasan,<br />Kec. Gondomanan, Kota Yogyakarta
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-primary text-2xl mt-1">schedule</span>
                      <div>
                        <h4 className="font-label-lg uppercase text-xs tracking-wider font-bold mb-1">Jam Operasional</h4>
                        <p className="font-body text-sm text-on-surface-variant">
                          Senin - Minggu: 10:00 - 22:00 WIB<br />
                          <span className="text-on-tertiary-container italic text-xs">Libur pada hari besar nasional</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-primary text-2xl mt-1">call</span>
                      <div>
                        <h4 className="font-label-lg uppercase text-xs tracking-wider font-bold mb-1">Hubungi Kami</h4>
                        <p className="font-body text-sm text-on-surface-variant">+62 274 123456</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className="bg-surface-container-highest w-full pt-16 pb-8 border-t-4 border-double border-primary">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 md:px-10">
              
              <div className="flex flex-col gap-4">
                <div className="font-display text-2xl text-primary font-bold">Kasih Ibu</div>
                <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
                  Dedikasi kami untuk melestarikan kuliner warisan Jawa dengan standar kualitas terbaik.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h4 className="font-label-lg uppercase text-xs tracking-widest text-on-surface font-bold">Navigasi Cepat</h4>
                <ul className="flex flex-col gap-2 text-sm">
                  <li>
                    <button 
                      onClick={() => document.getElementById('special-menu')?.scrollIntoView({ behavior: 'smooth' })} 
                      className="text-on-surface-variant hover:text-tertiary transition-colors text-left"
                    >
                      Daftar Menu
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => triggerNotification('Galeri Foto Javanese Heritage sedang dimuat...', 'info')} 
                      className="text-on-surface-variant hover:text-tertiary transition-colors text-left"
                    >
                      Galeri Foto
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => triggerNotification('Silakan hubungi admin di +62 274 123456 untuk katering.', 'info')} 
                      className="text-on-surface-variant hover:text-tertiary transition-colors text-left"
                    >
                      Layanan Katering
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => triggerNotification('Kami selalu mencari talenta berbakat Jawa! Kirim CV ke hrd@kasihibu.com', 'success')} 
                      className="text-on-surface-variant hover:text-tertiary transition-colors text-left"
                    >
                      Karir
                    </button>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <h4 className="font-label-lg uppercase text-xs tracking-widest text-on-surface font-bold">Media Sosial</h4>
                <div className="flex flex-wrap gap-4 text-sm text-on-surface-variant">
                  <a className="hover:text-tertiary transition-colors" href="#ig">Instagram</a>
                  <span className="opacity-30">|</span>
                  <a className="hover:text-tertiary transition-colors" href="#fb">Facebook</a>
                  <span className="opacity-30">|</span>
                  <a className="hover:text-tertiary transition-colors" href="#x">Twitter/X</a>
                </div>
                
                <div className="mt-4">
                  <p className="text-xs text-on-surface-variant font-bold">Langganan kabar berita:</p>
                  <form onSubmit={(e) => { e.preventDefault(); triggerNotification('Terima kasih! Email Anda telah terdaftar.', 'success'); }} className="flex mt-2">
                    <input 
                      required
                      className="bg-surface-bright border border-outline px-4 py-2 w-full focus:ring-1 focus:ring-primary outline-none text-sm rounded-l" 
                      placeholder="Email Anda" 
                      type="email"
                    />
                    <button type="submit" className="bg-primary text-surface px-4 py-2 font-label-lg text-xs uppercase cursor-pointer hover:bg-tertiary rounded-r">
                      OK
                    </button>
                  </form>
                </div>
              </div>

            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-10 mt-12 pt-8 border-t border-outline/10 text-center">
              <p className="font-label-lg text-xs text-on-surface-variant uppercase tracking-wider">
                © 2026 Rumah Makan Kasih Ibu. Terinspirasi oleh Tradisi Javanese Heritage.
              </p>
            </div>
          </footer>

          {/* ==========================================
              INTERACTIVE FLYOUT DRAWER: SHOPPING CART
              ========================================== */}
          {isCartOpen && (
            <div className="fixed inset-0 bg-primary-container/60 z-[90] flex justify-end backdrop-blur-xs">
              <div className="w-full max-w-md bg-surface h-full flex flex-col justify-between shadow-2xl border-l border-outline-variant">
                
                {/* Drawer Header */}
                <div className="p-6 border-b border-outline/20 flex justify-between items-center bg-surface-container">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="text-primary" size={24} />
                    <h3 className="font-display text-xl text-primary font-bold">Pesanan Anda</h3>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="text-on-surface-variant hover:text-primary">
                    <X size={24} />
                  </button>
                </div>

                {/* Drawer Content */}
                <div className="p-6 flex-grow overflow-y-auto space-y-4">
                  {cart.length === 0 ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center opacity-60">
                      <Utensils size={48} className="text-primary/30 mb-4" />
                      <p className="font-display text-lg text-primary">Belum Ada Pesanan</p>
                      <p className="text-xs text-on-surface-variant max-w-xs mt-1">Silakan tambahkan beberapa hidangan istimewa kami di menu.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.menuItem.id} className="flex gap-4 items-center bg-surface-container-low p-3 rounded border border-outline/10">
                          <div className="w-16 h-16 bg-surface overflow-hidden border border-outline/10 rounded">
                            {item.menuItem.image ? (
                              <img className="w-full h-full object-cover" alt={item.menuItem.name} src={item.menuItem.image} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-primary/30"><Utensils size={18} /></div>
                            )}
                          </div>
                          
                          <div className="flex-grow">
                            <h4 className="font-display text-sm text-primary font-bold">{item.menuItem.name}</h4>
                            <p className="text-xs text-primary font-bold mt-0.5">
                              Rp {item.menuItem.price.toLocaleString('id-ID')}
                            </p>
                            
                            <div className="flex items-center gap-3 mt-2">
                              <button 
                                onClick={() => handleUpdateCartQty(item.menuItem.id, -1)}
                                className="p-1 hover:bg-outline/10 rounded text-primary"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="text-xs font-bold text-primary">{item.quantity}</span>
                              <button 
                                onClick={() => handleUpdateCartQty(item.menuItem.id, 1)}
                                className="p-1 hover:bg-outline/10 rounded text-primary"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>

                          <button 
                            onClick={() => handleUpdateCartQty(item.menuItem.id, -99)}
                            className="text-on-surface-variant hover:text-error p-2"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Drawer Footer */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-outline/20 bg-surface-container-high">
                    
                    {/* Checkout Details Setup */}
                    <div className="mb-4 space-y-3 bg-surface p-4 rounded border border-outline/10">
                      <p className="font-label-lg text-xs uppercase tracking-wider text-primary font-bold">Informasi Meja / Antrean</p>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => setCheckoutType('Meja')}
                          className={`py-1.5 text-xs font-bold rounded uppercase ${checkoutType === 'Meja' ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'}`}
                        >
                          Makan di Sini
                        </button>
                        <button 
                          onClick={() => setCheckoutType('Takeaway')}
                          className={`py-1.5 text-xs font-bold rounded uppercase ${checkoutType === 'Takeaway' ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'}`}
                        >
                          Bawa Pulang
                        </button>
                      </div>

                      <div className="space-y-2 mt-2">
                        <input 
                          type="text"
                          value={checkoutCustomerName}
                          onChange={(e) => setCheckoutCustomerName(e.target.value)}
                          placeholder="Nama Pemesan"
                          className="w-full text-xs p-2 bg-surface-bright border border-outline-variant outline-none rounded"
                        />
                        {checkoutType === 'Meja' && (
                          <input 
                            type="text"
                            value={checkoutTable}
                            onChange={(e) => setCheckoutTable(e.target.value)}
                            placeholder="Nomor Meja (Contoh: 04)"
                            className="w-full text-xs p-2 bg-surface-bright border border-outline-variant outline-none rounded"
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <span className="font-label-lg uppercase text-xs tracking-widest text-on-surface-variant font-bold">Subtotal:</span>
                      <span className="font-display text-lg text-primary font-bold">
                        Rp {cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0).toLocaleString('id-ID')}
                      </span>
                    </div>
                    
                    <button 
                      onClick={handleProceedToCheckout}
                      className="w-full bg-primary text-surface py-3 uppercase tracking-widest text-xs font-label-lg hover:bg-tertiary transition-all text-center rounded block"
                    >
                      Lanjut Pembayaran (QRIS)
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* ==========================================
              INTERACTIVE RESERVASI MODAL
              ========================================== */}
          {isReservasiModalOpen && (
            <div className="fixed inset-0 bg-primary-container/70 z-[100] flex items-center justify-center p-4 backdrop-blur-xs">
              <div className="bg-surface w-full max-w-lg border-2 border-primary rounded-lg shadow-2xl relative p-6 max-h-[90vh] overflow-y-auto">
                
                {/* Javanese Heritage Decor Ring */}
                <div className="absolute top-4 right-4 z-10">
                  <button onClick={() => setIsReservasiModalOpen(false)} className="text-primary hover:text-error p-1 bg-surface-container rounded">
                    <X size={20} />
                  </button>
                </div>

                <div className="text-center mb-6">
                  <h3 className="font-display text-2xl text-primary font-bold">Reservasi Meja Tradisional</h3>
                  <p className="text-xs text-on-surface-variant italic mt-1">"Kula Aturi Pinarak" - Kami persilakan Anda singgah menikmati kehangatan Ibu.</p>
                  <div className="w-12 h-1 bg-tertiary-container mx-auto mt-3"></div>
                </div>

                <form onSubmit={handleCreateReservation} className="space-y-4">
                  <div>
                    <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Nama Lengkap</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 text-outline" size={16} />
                      <input 
                        required
                        type="text" 
                        value={newRsv.name}
                        onChange={(e) => setNewRsv({ ...newRsv, name: e.target.value })}
                        placeholder="Contoh: Raden Wijaya"
                        className="w-full pl-10 p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Tanggal Kunjungan</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 text-outline" size={16} />
                        <input 
                          required
                          type="date" 
                          value={newRsv.date}
                          onChange={(e) => setNewRsv({ ...newRsv, date: e.target.value })}
                          className="w-full pl-10 p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Jam Kedatangan</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-2.5 text-outline" size={16} />
                        <input 
                          required
                          type="time" 
                          value={newRsv.time}
                          onChange={(e) => setNewRsv({ ...newRsv, time: e.target.value })}
                          className="w-full pl-10 p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Jumlah Tamu</label>
                      <select 
                        value={newRsv.guests}
                        onChange={(e) => setNewRsv({ ...newRsv, guests: Number(e.target.value) })}
                        className="w-full p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                      >
                        <option value="1">1 Orang</option>
                        <option value="2">2 Orang</option>
                        <option value="4">4 Orang</option>
                        <option value="6">6 Orang</option>
                        <option value="8">8+ Orang (Rombongan)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Saran Meja</label>
                      <select 
                        value={newRsv.tableNum}
                        onChange={(e) => setNewRsv({ ...newRsv, tableNum: e.target.value })}
                        className="w-full p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                      >
                        <option value="01">Meja Joglo Depan (01)</option>
                        <option value="02">Meja Dekat Jendela (02)</option>
                        <option value="03">Meja Pendopo Tengah (03)</option>
                        <option value="04">Meja Ratu Wilis (04)</option>
                        <option value="08">Meja Keluarga Besar (08)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-label-lg uppercase tracking-wider text-primary font-bold mb-1">Nomor Telepon / WhatsApp</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 text-outline" size={16} />
                      <input 
                        required
                        type="tel" 
                        value={newRsv.phone}
                        onChange={(e) => setNewRsv({ ...newRsv, phone: e.target.value })}
                        placeholder="Contoh: +62 812-3456-7890"
                        className="w-full pl-10 p-2.5 bg-surface-bright border border-outline-variant text-sm focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-4 rounded text-xs text-on-surface-variant flex gap-2 border border-outline/10">
                    <span className="material-symbols-outlined text-primary text-lg block">info</span>
                    <p>Konfirmasi reservasi instan akan dikirim via WhatsApp. Harap tiba maksimal 15 menit setelah waktu reservasi Anda.</p>
                  </div>

                  <button type="submit" className="w-full bg-primary text-surface py-3 font-label-lg uppercase text-xs tracking-wider hover:bg-tertiary transition-all cursor-pointer">
                    Ajukan Reservasi Sekarang
                  </button>
                </form>

              </div>
            </div>
          )}

        </div>
      )}


      {/* ==========================================
          VIEW 2: CHECKOUT & QRIS PAYMENT SCREEN
          ========================================== */}
      {currentView === 'checkout' && (
        <div className="min-h-screen flex flex-col bg-background">
          
          {/* Checkout Header navigation */}
          <header className="w-full bg-surface border-b border-outline/20">
            <nav className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-10 py-4">
              <div className="font-display text-2xl text-primary font-bold tracking-tight">Kasih Ibu</div>
              <div className="flex items-center gap-6 text-xs uppercase font-label-lg">
                <button onClick={() => setCurrentView('landing')} className="text-on-surface-variant hover:text-primary font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Kembali Ke Menu
                </button>
              </div>
            </nav>
          </header>

          <main className="flex-grow max-w-5xl mx-auto w-full px-6 py-12">
            
            <div className="text-center mb-10">
              <h1 className="font-display text-3xl md:text-4xl text-primary mb-2 font-bold">Pembayaran Pesanan</h1>
              <p className="text-sm text-on-surface-variant max-w-lg mx-auto">Menghadirkan kehangatan masakan Ibu ke meja Anda.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Column 1: Order Summary (Left side, 5cols) */}
              <div className="md:col-span-5 space-y-6">
                
                {/* Summary Card Frame */}
                <div className="card-frame bg-surface-container-low p-6">
                  <div className="flex items-center gap-2 mb-6 border-b border-primary/20 pb-4">
                    <span className="material-symbols-outlined text-primary text-2xl block">receipt_long</span>
                    <h2 className="font-display text-lg text-primary font-bold uppercase tracking-wider">Ringkasan Pesanan</h2>
                  </div>

                  <div className="space-y-4">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start text-sm">
                        <div className="max-w-[70%]">
                          <p className="font-bold text-on-surface">{item.menuItem.name}</p>
                          <p className="text-xs text-on-surface-variant mt-0.5">{item.menuItem.description || `Kuantitas: ${item.quantity}`}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">
                            Rp {(item.menuItem.price * item.quantity).toLocaleString('id-ID')}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-[10px] text-on-surface-variant opacity-70">
                              {item.quantity}x Rp {item.menuItem.price.toLocaleString('id-ID')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}

                    <div className="border-t border-outline/20 pt-4 space-y-2 text-sm">
                      <div className="flex justify-between text-on-surface-variant">
                        <span>Subtotal</span>
                        <span>Rp {cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0).toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-on-surface-variant">
                        <span>Pajak (10%)</span>
                        <span>Rp {Math.round(cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0) * 0.1).toLocaleString('id-ID')}</span>
                      </div>
                    </div>

                    <div className="border-t-2 border-double border-primary pt-4 flex justify-between items-center text-base">
                      <span className="font-bold text-primary uppercase tracking-wide">Total</span>
                      <span className="font-display font-bold text-xl text-primary">
                        Rp {Math.round(cart.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0) * 1.1).toLocaleString('id-ID')}
                      </span>
                    </div>

                  </div>
                </div>

                {/* Javanese Philosophy Side Banner Quote */}
                <div className="border-l-4 border-on-tertiary-container bg-surface-container/60 p-4 rounded text-xs leading-relaxed text-on-surface italic">
                  "Saben dhaharan ing Kasih Ibu punika dipun masak mawi katresnan, kados déné masakanipun Ibu piyambak."
                  <p className="text-[10px] text-on-surface-variant mt-2 not-italic font-bold uppercase tracking-wider">— Filosofi Dapur Kasih Ibu</p>
                </div>

              </div>

              {/* Column 2: QRIS Scan Area (Right side, 7cols) */}
              <div className="md:col-span-7 bg-surface border border-outline-variant shadow-lg rounded-lg p-6 flex flex-col items-center">
                
                <h3 className="font-display text-xl text-primary font-bold mb-2">Pembayaran via QRIS</h3>
                <p className="text-xs text-on-surface-variant text-center max-w-sm mb-6">Silakan pindai kode di bawah ini untuk menyelesaikan pembayaran Anda.</p>
                
                {/* High Fidelity QRIS Scanner Box Mock */}
                <div className="border-2 border-primary/20 p-4 rounded-lg bg-white shadow-inner mb-6 relative group">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] bg-primary text-white font-mono px-2 py-1 uppercase rounded tracking-widest">Pindai QRIS</span>
                  </div>
                  
                  <img
                    src="/qris.jpg"
                    alt="QR Code QRIS Pembayaran Kasih Ibu"
                    className="w-56 h-56 object-contain"
                  />
                </div>

                {/* Steps Accordion / List */}
                <div className="w-full text-xs space-y-3 mb-8 border-t border-outline/10 pt-6">
                  <p className="font-label-lg text-center uppercase tracking-wider text-primary font-bold mb-4">Langkah Pembayaran</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex gap-3 items-start bg-surface-container-low p-2.5 border border-outline/10">
                      <span className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">1</span>
                      <p className="text-on-surface-variant leading-relaxed">Buka aplikasi e-wallet atau perbankan yang mendukung QRIS.</p>
                    </div>

                    <div className="flex gap-3 items-start bg-surface-container-low p-2.5 border border-outline/10">
                      <span className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">2</span>
                      <p className="text-on-surface-variant leading-relaxed">Pilih menu <b>Scan / Bayar</b> dan arahkan kamera ke kode QR.</p>
                    </div>

                    <div className="flex gap-3 items-start bg-surface-container-low p-2.5 border border-outline/10">
                      <span className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">3</span>
                      <p className="text-on-surface-variant leading-relaxed">Masukkan nominal yang tertera dan PIN aplikasi Anda.</p>
                    </div>

                    <div className="flex gap-3 items-start bg-surface-container-low p-2.5 border border-outline/10">
                      <span className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">4</span>
                      <p className="text-on-surface-variant leading-relaxed">Selesai! Simpan bukti bayar dan klik konfirmasi di bawah.</p>
                    </div>
                  </div>
                </div>

                {/* Primary Confirmation Button */}
                <button 
                  onClick={handleConfirmPayment}
                  className="w-full bg-primary-container text-on-primary-container hover:bg-tertiary-container hover:text-white px-8 py-4 font-label-lg uppercase tracking-widest text-xs font-bold primary-btn-inlay transition-all hover:shadow-lg text-center cursor-pointer"
                >
                  Konfirmasi Pembayaran
                </button>

              </div>

            </div>
          </main>

          {/* Checkout Footer */}
          <footer className="bg-surface-container-highest py-8 border-t border-outline/20 text-center text-xs">
            <div className="flex justify-center gap-6 mb-4 text-on-surface-variant font-bold">
              <a href="#privacy" className="hover:text-primary">Kebijakan Privasi</a>
              <span>•</span>
              <a href="#terms" className="hover:text-primary">Syarat Layanan</a>
              <span>•</span>
              <a href="#contact" className="hover:text-primary">Hubungi Kami</a>
            </div>
            <p className="text-on-surface-variant opacity-70">© 2026 Rumah Makan Kasih Ibu. Terinspirasi oleh Tradisi Javanese Heritage.</p>
          </footer>

        </div>
      )}


      {/* ==========================================
          VIEW 3: HERITAGE ADMIN DASHBOARD
          ========================================== */}
      {currentView === 'admin' && isLoggedIn && (
        <div className="min-h-screen flex bg-background">
          
          {/* SideNavBar Sidebar (Left width: 64) */}
          <aside className="w-64 fixed left-0 top-0 h-screen border-r border-outline-variant flex flex-col py-6 px-4 bg-surface z-40 shadow-sm">
            
            {/* Logo/Header branding */}
            <div className="mb-10 px-2 mt-2">
              <h1 className="font-display text-2xl text-primary font-bold">Kasih Ibu</h1>
              <p className="text-[11px] uppercase tracking-widest text-on-surface-variant opacity-70 mt-0.5">Heritage Dashboard</p>
            </div>

            {/* Sidebar Tab Selectors */}
            <nav className="flex-grow space-y-2">
              <button 
                onClick={() => setActiveAdminTab('pesanan')}
                className={`flex items-center gap-3 px-4 py-3 rounded-md w-full transition-all text-left uppercase tracking-wider text-xs font-label-lg font-bold ${activeAdminTab === 'pesanan' ? 'bg-secondary-container/50 text-on-tertiary-fixed-variant border-r-4 border-tertiary-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-xl">receipt_long</span>
                <span>Pesanan ({orders.length})</span>
              </button>

              <button 
                onClick={() => setActiveAdminTab('menu')}
                className={`flex items-center gap-3 px-4 py-3 rounded-md w-full transition-all text-left uppercase tracking-wider text-xs font-label-lg font-bold ${activeAdminTab === 'menu' ? 'bg-secondary-container/50 text-on-tertiary-fixed-variant border-r-4 border-tertiary-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-xl">restaurant_menu</span>
                <span>Menu Utama</span>
              </button>

              <button 
                onClick={() => setActiveAdminTab('reservasi')}
                className={`flex items-center gap-3 px-4 py-3 rounded-md w-full transition-all text-left uppercase tracking-wider text-xs font-label-lg font-bold ${activeAdminTab === 'reservasi' ? 'bg-secondary-container/50 text-on-tertiary-fixed-variant border-r-4 border-tertiary-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-xl">event_available</span>
                <span>Reservasi ({reservations.filter(r => r.status === 'Menunggu').length})</span>
              </button>

              <button 
                onClick={() => setActiveAdminTab('pengaturan')}
                className={`flex items-center gap-3 px-4 py-3 rounded-md w-full transition-all text-left uppercase tracking-wider text-xs font-label-lg font-bold ${activeAdminTab === 'pengaturan' ? 'bg-secondary-container/50 text-on-tertiary-fixed-variant border-r-4 border-tertiary-container' : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-highest'}`}
              >
                <span className="material-symbols-outlined text-xl">settings</span>
                <span>Pengaturan</span>
              </button>
            </nav>

            {/* Logout */}
            <div className="mt-auto border-t border-outline-variant pt-4">
              <button 
                onClick={() => {
                  setIsLoggedIn(false);
                  setCurrentView('landing');
                  triggerNotification('Anda telah keluar dari Dashboard Admin', 'info');
                }}
                className="flex items-center gap-3 px-4 py-3 w-full text-left text-on-surface-variant hover:text-error transition-all uppercase tracking-wider text-xs font-label-lg font-bold"
              >
                <span className="material-symbols-outlined">logout</span>
                <span>Keluar / Logout</span>
              </button>
            </div>

          </aside>

          {/* TopAppBar Navigation Area */}
          <div className="pl-64 w-full flex flex-col min-h-screen">
            
            <header className="fixed top-0 right-0 w-[calc(100%-16rem)] z-30 bg-surface/90 backdrop-blur-md border-b border-outline-variant flex items-center justify-between px-10 h-20 shadow-xs">
              <div className="flex items-center gap-4">
                <h2 className="font-display text-2xl text-primary font-bold uppercase tracking-wide">
                  {activeAdminTab === 'pesanan' && 'Ringkasan Dashboard'}
                  {activeAdminTab === 'menu' && 'Pengelola Menu Tradisional'}
                  {activeAdminTab === 'reservasi' && 'Daftar Reservasi Meja'}
                  {activeAdminTab === 'pengaturan' && 'Sistem Pengaturan'}
                </h2>
              </div>

              {/* User Profiling controls */}
              <div className="flex items-center gap-6">
                
                {/* Real-time Order search bar */}
                {activeAdminTab === 'pesanan' && (
                  <div className="recessed-field px-4 py-2 rounded-full flex items-center gap-2 w-64 focus-within:ring-1 focus-within:ring-primary transition-all">
                    <Search className="text-on-surface-variant" size={18} />
                    <input 
                      type="text" 
                      value={adminSearchQuery}
                      onChange={(e) => setAdminSearchQuery(e.target.value)}
                      placeholder="Cari pesanan pelanggan..."
                      className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-on-surface-variant/50 outline-none text-on-surface"
                    />
                    {adminSearchQuery && (
                      <button onClick={() => setAdminSearchQuery('')} className="text-on-surface-variant/40 hover:text-on-surface">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <button className="text-on-surface-variant hover:text-primary transition-colors relative">
                    <span className="material-symbols-outlined text-2xl">notifications</span>
                    <span className="absolute top-0 right-0 w-2 h-2 bg-tertiary-container rounded-full"></span>
                  </button>

                  <div className="flex items-center gap-3 border-l border-outline-variant pl-4">
                    <div className="text-right hidden lg:block">
                      <p className="font-label-lg text-sm text-on-surface leading-none font-bold">Admin Utama</p>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold mt-1">Manager</p>
                    </div>
                    <span className="material-symbols-outlined text-primary text-4xl leading-none">account_circle</span>
                  </div>
                </div>

              </div>
            </header>

            {/* Main Content Dashboard Layout */}
            <main className="pt-20 p-10 flex-grow max-w-7xl w-full mx-auto space-y-12">
              
              {/* TAB 1: DASHBOARD OVERVIEW & PESANAN */}
              {activeAdminTab === 'pesanan' && (
                <div className="space-y-10 py-6 animate-fade-in">
                  
                  {/* Stats Cards Row */}
                  <section>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="diamond-ornament"></span>
                      <h3 className="font-display text-lg text-primary uppercase font-bold tracking-wider">Ringkasan Hari Ini</h3>
                      <div className="h-[1px] flex-grow bg-outline-variant"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Stat Card: Total Orders */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-6 flex items-start justify-between">
                          <div>
                            <p className="text-xs font-label-lg uppercase tracking-wider text-on-surface-variant font-bold mb-2">Total Pesanan</p>
                            <h4 className="font-display text-4xl text-primary leading-tight font-bold">{stats.totalOrders}</h4>
                            <p className="text-xs text-green-700 mt-2 flex items-center gap-1 font-bold">
                              <TrendingUp size={14} />
                              <span>+12% dari kemarin</span>
                            </p>
                          </div>
                          <div className="bg-secondary-container/50 p-3 rounded">
                            <span className="material-symbols-outlined text-primary text-3xl">receipt_long</span>
                          </div>
                        </div>
                      </div>

                      {/* Stat Card: Revenue */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-6 flex items-start justify-between">
                          <div>
                            <p className="text-xs font-label-lg uppercase tracking-wider text-on-surface-variant font-bold mb-2">Pendapatan</p>
                            <h4 className="font-display text-4xl text-primary leading-tight font-bold">
                              Rp {(stats.revenue / 1000000).toFixed(1)}Jt
                            </h4>
                            <p className="text-xs text-green-700 mt-2 flex items-center gap-1 font-bold">
                              <TrendingUp size={14} />
                              <span>+8% dari target</span>
                            </p>
                          </div>
                          <div className="bg-secondary-container/50 p-3 rounded">
                            <span className="material-symbols-outlined text-primary text-3xl">payments</span>
                          </div>
                        </div>
                      </div>

                      {/* Stat Card: Active Reservations */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-6 flex items-start justify-between">
                          <div>
                            <p className="text-xs font-label-lg uppercase tracking-wider text-on-surface-variant font-bold mb-2">Reservasi Aktif</p>
                            <h4 className="font-display text-4xl text-primary leading-tight font-bold">{stats.activeReservations}</h4>
                            <p className="text-xs text-on-surface-variant mt-2 font-semibold">
                              {reservations.filter(r => r.status === 'Menunggu').length} meja menunggu konfirmasi
                            </p>
                          </div>
                          <div className="bg-secondary-container/50 p-3 rounded">
                            <span className="material-symbols-outlined text-primary text-3xl">event_available</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Bento Grid: Recent Orders & Best Sellers */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left 2-cols: Recent Orders Table */}
                    <div className="lg:col-span-2 space-y-4">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="diamond-ornament"></span>
                        <h3 className="font-display text-lg text-primary uppercase font-bold tracking-wider">Pesanan Terbaru</h3>
                        <div className="h-[1px] flex-grow bg-outline-variant"></div>
                      </div>

                      <div className="heritage-card">
                        <div className="heritage-card-inner overflow-hidden flex flex-col justify-between">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-sm">
                              <thead className="bg-surface-container-highest border-b border-primary">
                                <tr>
                                  <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold">Pelanggan</th>
                                  <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold">Pesanan</th>
                                  <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold text-right">Total</th>
                                  <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold text-center">Status</th>
                                </tr>
                              </thead>
                              
                              <tbody className="divide-y divide-outline-variant">
                                {filteredOrders.length === 0 ? (
                                  <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-on-surface-variant opacity-60">
                                      Tidak ada pesanan yang sesuai pencarian.
                                    </td>
                                  </tr>
                                ) : (
                                  filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-surface-container transition-all">
                                      <td className="px-6 py-4">
                                        <p className="font-bold text-on-surface">{order.customerName}</p>
                                        <p className="text-xs text-on-surface-variant mt-1">
                                          {order.type === 'Meja' ? `Meja ${order.tableNum}` : 'Takeaway'} • {order.time}
                                        </p>
                                      </td>
                                      
                                      <td className="px-6 py-4 max-w-xs truncate text-on-surface-variant" title={order.items}>
                                        {order.items}
                                      </td>
                                      
                                      <td className="px-6 py-4 text-right font-bold text-primary">
                                        Rp {order.total.toLocaleString('id-ID')}
                                      </td>
                                      
                                      <td className="px-6 py-4 text-center">
                                        {/* Status Toggle control inside the table cells */}
                                        <button 
                                          onClick={() => handleToggleOrderStatus(order.id)}
                                          className={`px-3 py-1 text-xs uppercase font-bold tracking-wider rounded-full border transition-all cursor-pointer select-none ${
                                            order.status === 'Diproses' ? 'border-tertiary-container text-on-tertiary-container bg-tertiary-container/10' :
                                            order.status === 'Selesai' ? 'border-green-700 text-green-800 bg-green-50' :
                                            'border-error text-error bg-error/10'
                                          }`}
                                        >
                                          {order.status}
                                        </button>
                                      </td>
                                    </tr>
                                  ))
                                )}
                              </tbody>
                            </table>
                          </div>

                          <div className="p-4 text-center bg-surface-container-low border-t border-outline-variant flex justify-between items-center text-xs text-on-surface-variant font-bold">
                            <span>*Klik tombol status di atas untuk beralih status secara langsung</span>
                            <button onClick={() => triggerNotification('Menampilkan seluruh arsip data pesanan... (Simulasi)', 'info')} className="uppercase tracking-widest text-primary hover:text-tertiary">
                              Lihat Semua Pesanan
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right 1-col: Bestsellers Menu */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="diamond-ornament"></span>
                        <h3 className="font-display text-lg text-primary uppercase font-bold tracking-wider">Menu Terlaris</h3>
                        <div className="h-[1px] flex-grow bg-outline-variant"></div>
                      </div>

                      <div className="heritage-card h-[calc(100%-3.5rem)]">
                        <div className="heritage-card-inner p-6 space-y-6 flex flex-col justify-between">
                          
                          <div className="space-y-6">
                            {menuItems.slice(0, 4).map((item) => (
                              <div key={item.id} className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded overflow-hidden border border-outline-variant bg-surface-container flex-shrink-0">
                                  {item.image && (
                                    <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
                                  )}
                                </div>
                                <div className="flex-grow">
                                  <div className="flex justify-between items-center text-sm font-bold">
                                    <span className="text-on-surface">{item.name}</span>
                                    <span className="text-primary">{item.popularity}%</span>
                                  </div>
                                  <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden mt-1.5 border border-outline/10">
                                    <div 
                                      className="h-full bg-primary rounded-full transition-all duration-1000" 
                                      style={{ width: `${item.popularity}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <button 
                            onClick={() => {
                              setActiveAdminTab('menu');
                              triggerNotification('Membuka editor daftar menu Javanese Heritage', 'info');
                            }}
                            className="w-full bg-primary text-surface font-label-lg text-xs uppercase tracking-wider py-3 hover:bg-tertiary transition-all"
                          >
                            Edit Daftar Menu
                          </button>

                        </div>
                      </div>
                    </div>

                  </div>

                  {/* ==========================================
                      REKAPAN KEUNTUNGAN PENJUALAN
                      ========================================== */}
                  <section>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="diamond-ornament"></span>
                      <h3 className="font-display text-lg text-primary uppercase font-bold tracking-wider">Rekapan Keuntungan Penjualan</h3>
                      <div className="h-[1px] flex-grow bg-outline-variant"></div>
                    </div>

                    {/* Top KPI Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
                      {/* Total Pendapatan */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-5 flex flex-col gap-3">
                          <div className="flex justify-between items-start">
                            <p className="text-[10px] font-label-lg uppercase tracking-wider text-on-surface-variant font-bold">Total Pendapatan</p>
                            <div className="bg-blue-100 p-2 rounded">
                              <span className="material-symbols-outlined text-blue-700 text-xl">payments</span>
                            </div>
                          </div>
                          <h4 className="font-display text-2xl text-primary font-bold leading-tight">
                            Rp {(totalRevenue / 1000000).toFixed(1)}Jt
                          </h4>
                          <p className="text-[10px] text-on-surface-variant">Rp {totalRevenue.toLocaleString('id-ID')}</p>
                        </div>
                      </div>

                      {/* HPP */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-5 flex flex-col gap-3">
                          <div className="flex justify-between items-start">
                            <p className="text-[10px] font-label-lg uppercase tracking-wider text-on-surface-variant font-bold">Est. HPP (55%)</p>
                            <div className="bg-orange-100 p-2 rounded">
                              <span className="material-symbols-outlined text-orange-700 text-xl">inventory</span>
                            </div>
                          </div>
                          <h4 className="font-display text-2xl text-amber-700 font-bold leading-tight">
                            Rp {(estimatedHPP / 1000000).toFixed(1)}Jt
                          </h4>
                          <p className="text-[10px] text-on-surface-variant">Harga Pokok Penjualan</p>
                        </div>
                      </div>

                      {/* Laba Kotor */}
                      <div className="heritage-card">
                        <div className="heritage-card-inner p-5 flex flex-col gap-3">
                          <div className="flex justify-between items-start">
                            <p className="text-[10px] font-label-lg uppercase tracking-wider text-on-surface-variant font-bold">Laba Kotor</p>
                            <div className="bg-green-100 p-2 rounded">
                              <span className="material-symbols-outlined text-green-700 text-xl">trending_up</span>
                            </div>
                          </div>
                          <h4 className="font-display text-2xl text-green-700 font-bold leading-tight">
                            Rp {(grossProfit / 1000000).toFixed(1)}Jt
                          </h4>
                          <p className="text-[10px] text-green-600 font-bold">Margin {grossMargin}%</p>
                        </div>
                      </div>

                      {/* Laba Bersih */}
                      <div className="heritage-card relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
                        <div className="heritage-card-inner p-5 flex flex-col gap-3 relative">
                          <div className="flex justify-between items-start">
                            <p className="text-[10px] font-label-lg uppercase tracking-wider text-primary font-bold">Laba Bersih</p>
                            <div className="bg-primary/20 p-2 rounded">
                              <span className="material-symbols-outlined text-primary text-xl">account_balance_wallet</span>
                            </div>
                          </div>
                          <h4 className="font-display text-2xl text-primary font-bold leading-tight">
                            Rp {(netProfit / 1000000).toFixed(1)}Jt
                          </h4>
                          <p className="text-[10px] text-primary font-bold">Net Margin {netMargin}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

                      {/* Bar Chart: Tren 7 Hari Terakhir (3 cols) */}
                      <div className="lg:col-span-3">
                        <div className="heritage-card">
                          <div className="heritage-card-inner p-6">
                            <div className="flex justify-between items-center mb-6">
                              <div>
                                <p className="font-display text-sm text-primary font-bold uppercase tracking-wider">Tren Keuntungan 7 Hari</p>
                                <p className="text-[10px] text-on-surface-variant mt-0.5">Pendapatan & Laba Bersih harian (estimasi)</p>
                              </div>
                              <div className="flex items-center gap-4 text-[10px] font-bold">
                                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-primary inline-block"></span>Pendapatan</span>
                                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-green-500 inline-block"></span>Laba</span>
                              </div>
                            </div>

                            <div className="flex items-end gap-3 h-40">
                              {profitTrend7Days.map((d) => (
                                <div key={d.day} className="flex-1 flex flex-col items-center gap-1 group">
                                  <div className="w-full flex flex-col items-center gap-0.5 justify-end h-32 relative">
                                    {/* Tooltip */}
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[9px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 font-bold">
                                      Rp {d.revenue.toLocaleString('id-ID')}
                                    </div>
                                    {/* Revenue bar */}
                                    <div
                                      className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/30 rounded-t transition-all duration-300 relative"
                                      style={{ height: `${(d.revenue / maxTrendRevenue) * 100}%` }}
                                    >
                                      {/* Profit overlay bar */}
                                      <div
                                        className="absolute bottom-0 left-0 right-0 bg-green-500 rounded-t opacity-80"
                                        style={{ height: `${(d.profit / d.revenue) * 100}%` }}
                                      ></div>
                                    </div>
                                  </div>
                                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{d.day}</span>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between text-xs text-on-surface-variant">
                              <span>Total 7 hari: <b className="text-primary">Rp {profitTrend7Days.reduce((a, d) => a + d.revenue, 0).toLocaleString('id-ID')}</b></span>
                              <span>Total Laba: <b className="text-green-600">Rp {profitTrend7Days.reduce((a, d) => a + d.profit, 0).toLocaleString('id-ID')}</b></span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Breakdown Kategori + Profit Table (2 cols) */}
                      <div className="lg:col-span-2 space-y-6">

                        {/* Breakdown per kategori */}
                        <div className="heritage-card">
                          <div className="heritage-card-inner p-5">
                            <p className="font-display text-sm text-primary font-bold uppercase tracking-wider mb-4">Kontribusi per Kategori</p>
                            <div className="space-y-4">
                              {categoryBreakdown.map((cat) => (
                                <div key={cat.label}>
                                  <div className="flex justify-between items-center text-xs mb-1.5">
                                    <span className="font-bold text-on-surface">{cat.label}</span>
                                    <span className="text-primary font-bold">{cat.pct}%</span>
                                  </div>
                                  <div className="w-full h-2.5 bg-surface-container-highest rounded-full overflow-hidden border border-outline/10">
                                    <div
                                      className={`h-full ${cat.color} rounded-full transition-all duration-700`}
                                      style={{ width: `${cat.pct}%` }}
                                    ></div>
                                  </div>
                                  <p className="text-[10px] text-on-surface-variant mt-1">Rp {cat.revenue.toLocaleString('id-ID')}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Profit Summary Table */}
                        <div className="heritage-card">
                          <div className="heritage-card-inner p-5">
                            <p className="font-display text-sm text-primary font-bold uppercase tracking-wider mb-4">Rekap Laba-Rugi</p>
                            <div className="space-y-2 text-xs">
                              <div className="flex justify-between py-2 border-b border-outline/10">
                                <span className="text-on-surface-variant">Pendapatan Kotor</span>
                                <span className="font-bold text-on-surface">Rp {totalRevenue.toLocaleString('id-ID')}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b border-outline/10">
                                <span className="text-on-surface-variant">(-) HPP Est. (55%)</span>
                                <span className="font-bold text-amber-700">- Rp {estimatedHPP.toLocaleString('id-ID')}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b border-outline/10 bg-green-50/50 px-2 rounded">
                                <span className="font-bold text-green-700">Laba Kotor</span>
                                <span className="font-bold text-green-700">Rp {grossProfit.toLocaleString('id-ID')}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b border-outline/10">
                                <span className="text-on-surface-variant">(-) Operasional (25%)</span>
                                <span className="font-bold text-amber-700">- Rp {estimatedOpex.toLocaleString('id-ID')}</span>
                              </div>
                              <div className="flex justify-between py-2 bg-primary/10 px-2 rounded">
                                <span className="font-bold text-primary uppercase tracking-wide">Laba Bersih</span>
                                <span className="font-bold text-primary">Rp {netProfit.toLocaleString('id-ID')}</span>
                              </div>
                            </div>
                            <p className="text-[9px] text-on-surface-variant/60 mt-3 italic">*Estimasi HPP & Operasional berdasarkan rata-rata industri F&B</p>
                          </div>
                        </div>

                      </div>
                    </div>
                  </section>

                  {/* Atmospheric Bottom Banner */}
                  <div className="gebyok-divider py-4">
                    <span className="diamond-ornament"></span>
                    <span className="mx-4 text-xs uppercase tracking-[0.25em] font-semibold text-on-surface-variant text-center">Dilayani dengan Kasih, Dinikmati dengan Syukur</span>
                    <span className="diamond-ornament"></span>
                  </div>

                </div>
              )}

              {/* TAB 2: MENU MANAGER */}
              {activeAdminTab === 'menu' && (
                <div className="py-6 space-y-8 animate-fade-in">
                  
                  <div className="flex justify-between items-center border-b border-outline-variant pb-4">
                    <p className="text-sm text-on-surface-variant max-w-lg">Atur harga hidangan, deskripsi rasa, label visual, dan popularitas menu untuk ditampilkan di halaman utama pelanggan.</p>
                    <button 
                      onClick={() => {
                        const newId = `menu-${Date.now()}`;
                        const freshItem: MenuItem = {
                          id: newId,
                          name: 'Menu Baru Jawa',
                          description: 'Deskripsi masakan pusaka khas dapur Kasih Ibu.',
                          price: 25000,
                          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpukWRAUKbVmqrjRVpIZL7gS7JEzlGOOYVeiXiMEGIxAmx9P7shh75QqfC8XBmZLz1bTF8fGLp-rwqKdkOiw17HNXrY4mrM50piG6InRQRVRIyqaMnOtp3cXAwjUNH81GrWAuyE84CuQI1QSL0zulWvxXmnhesa468NFtNVqcTAkE2jxZbFFZo32SG6trEzN0XOHJp6kKTUDiN62ZSbyT9MDlGZXxHIlvXn4RRWogTaVeoYEKDPmRfwgonV2aZaUoBKimGwB-_S0sq',
                          category: 'Makanan',
                          tag: 'Normal',
                          popularity: 50
                        };
                        setMenuItems([...menuItems, freshItem]);
                        setEditingMenuItem(freshItem);
                        triggerNotification('Menu baru berhasil diinisiasi', 'success');
                      }}
                      className="bg-primary text-white text-xs font-label-lg uppercase tracking-wider px-4 py-2.5 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus size={16} />
                      Tambah Menu Baru
                    </button>
                  </div>

                  {/* Category Filter Tabs for Admin */}
                  <div className="flex gap-2">
                    {(['Semua', 'Makanan', 'Minuman'] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setAdminMenuCategoryFilter(cat)}
                        className={`px-4 py-2 text-xs font-label-lg uppercase tracking-wider border transition-all cursor-pointer flex items-center gap-1.5 rounded ${
                          adminMenuCategoryFilter === cat
                            ? 'bg-primary text-white border-primary'
                            : 'bg-surface text-on-surface-variant border-outline/30 hover:border-primary hover:text-primary'
                        }`}
                      >
                        {cat === 'Makanan' && <Utensils size={12} />}
                        {cat === 'Minuman' && <span className="material-symbols-outlined text-sm leading-none">local_drink</span>}
                        {cat}
                        <span className="ml-1 text-[10px] opacity-70">
                          ({cat === 'Semua' ? menuItems.length : menuItems.filter(m => m.category === cat).length})
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Menu Items List Admin Table Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {menuItems.filter(item => adminMenuCategoryFilter === 'Semua' || item.category === adminMenuCategoryFilter).map((item) => (
                      <div key={item.id} className="heritage-card">
                        <div className="heritage-card-inner p-4 flex gap-4 items-start justify-between">
                          
                          <div className="flex gap-4">
                            <div className="w-16 h-16 bg-surface-container overflow-hidden rounded border border-outline/10 flex-shrink-0">
                              {item.image && (
                                <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
                              )}
                            </div>
                            
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="font-display font-bold text-base text-primary">{item.name}</h4>
                                <span className={`text-[9px] font-semibold px-2 py-0.5 rounded uppercase ${
                                  item.category === 'Minuman' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {item.category}
                                </span>
                                {item.tag !== 'Normal' && (
                                  <span className="text-[9px] font-semibold bg-primary text-white px-2 py-0.5 rounded uppercase">
                                    {item.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-on-surface-variant line-clamp-1 mt-1">{item.description}</p>
                              <p className="text-sm text-primary font-bold mt-2">Rp {item.price.toLocaleString('id-ID')}</p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <button 
                              onClick={() => setEditingMenuItem(item)}
                              className="text-xs font-bold text-on-tertiary-container hover:text-tertiary border border-outline-variant/30 hover:border-primary px-3 py-1.5 rounded transition-all cursor-pointer bg-surface-container-low"
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => {
                                if (window.confirm(`Hapus ${item.name} dari daftar menu?`)) {
                                  setMenuItems(menuItems.filter(m => m.id !== item.id));
                                  triggerNotification('Menu berhasil dihapus', 'info');
                                }
                              }}
                              className="text-xs text-red-700 hover:text-red-900 font-bold hover:bg-red-50 p-1.5 rounded"
                            >
                              Hapus
                            </button>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Edit Menu Item Drawer / Popover Modal */}
                  {editingMenuItem && (
                    <div className="fixed inset-0 bg-primary-container/60 z-[100] flex items-center justify-center p-4 backdrop-blur-xs">
                      <div className="bg-surface w-full max-w-md border-2 border-primary rounded shadow-2xl p-6 relative">
                        
                        <button 
                          onClick={() => setEditingMenuItem(null)} 
                          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary"
                        >
                          <X size={20} />
                        </button>

                        <h3 className="font-display text-lg text-primary font-bold uppercase mb-4">Edit Rincian Menu</h3>
                        
                        <form onSubmit={handleSaveMenuItem} className="space-y-4 text-xs">
                          <div>
                            <label className="block font-bold text-on-surface mb-1">Nama Masakan</label>
                            <input 
                              required
                              type="text" 
                              value={editingMenuItem.name}
                              onChange={(e) => setEditingMenuItem({ ...editingMenuItem, name: e.target.value })}
                              className="w-full p-2.5 bg-surface-bright border border-outline text-sm outline-none"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-on-surface mb-1">Deskripsi Rasa</label>
                            <textarea 
                              required
                              rows={2}
                              value={editingMenuItem.description}
                              onChange={(e) => setEditingMenuItem({ ...editingMenuItem, description: e.target.value })}
                              className="w-full p-2.5 bg-surface-bright border border-outline text-sm outline-none resize-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block font-bold text-on-surface mb-1">Kategori</label>
                              <select 
                                value={editingMenuItem.category}
                                onChange={(e) => setEditingMenuItem({ ...editingMenuItem, category: e.target.value as any })}
                                className="w-full p-2.5 bg-surface-bright border border-outline text-sm outline-none"
                              >
                                <option value="Makanan">Makanan</option>
                                <option value="Minuman">Minuman</option>
                              </select>
                            </div>

                            <div>
                              <label className="block font-bold text-on-surface mb-1">Harga (IDR)</label>
                              <input 
                                required
                                type="number" 
                                value={editingMenuItem.price}
                                onChange={(e) => setEditingMenuItem({ ...editingMenuItem, price: Number(e.target.value) })}
                                className="w-full p-2.5 bg-surface-bright border border-outline text-sm outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block font-bold text-on-surface mb-1">Label Tag</label>
                            <select 
                              value={editingMenuItem.tag}
                              onChange={(e) => setEditingMenuItem({ ...editingMenuItem, tag: e.target.value as any })}
                              className="w-full p-2.5 bg-surface-bright border border-outline text-sm outline-none"
                            >
                              <option value="Normal">Normal</option>
                              <option value="Populer">Populer</option>
                              <option value="Tradisi">Tradisi</option>
                              <option value="Favorit">Favorit</option>
                            </select>
                          </div>

                          <div>
                            <label className="block font-bold text-on-surface mb-1">Skala Popularitas Bestseller (%)</label>
                            <input 
                              type="range" 
                              min="1" 
                              max="100"
                              value={editingMenuItem.popularity}
                              onChange={(e) => setEditingMenuItem({ ...editingMenuItem, popularity: Number(e.target.value) })}
                              className="w-full accent-primary mt-1"
                            />
                            <div className="text-right text-[10px] font-bold text-primary mt-1">{editingMenuItem.popularity}% Populer</div>
                          </div>

                          <div>
                            <label className="block font-bold text-on-surface mb-1">URL Hotlink Gambar</label>
                            <input 
                              type="text" 
                              value={editingMenuItem.image}
                              onChange={(e) => setEditingMenuItem({ ...editingMenuItem, image: e.target.value })}
                              className="w-full p-2.5 bg-surface-bright border border-outline text-xs outline-none"
                            />
                          </div>

                          <div className="flex gap-3 pt-4 border-t border-outline/10">
                            <button 
                              type="button"
                              onClick={() => setEditingMenuItem(null)}
                              className="w-1/2 border border-outline/30 py-2.5 hover:bg-surface-container font-bold text-center"
                            >
                              Batal
                            </button>
                            <button 
                              type="submit"
                              className="w-1/2 bg-primary text-white py-2.5 hover:bg-tertiary font-bold text-center"
                            >
                              Simpan Perubahan
                            </button>
                          </div>
                        </form>

                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 3: RESERVATIONS LIST */}
              {activeAdminTab === 'reservasi' && (
                <div className="py-6 space-y-6 animate-fade-in">
                  
                  <div className="border-b border-outline-variant pb-4 flex justify-between items-center text-xs">
                    <p className="text-sm text-on-surface-variant">Konfirmasi antrean, alokasikan nomor meja joglo, dan saring jadwal kunjungan pelanggan.</p>
                    <span className="font-bold bg-surface-container px-3 py-1.5 border border-outline-variant text-primary rounded">
                      {reservations.length} Pengajuan Masuk
                    </span>
                  </div>

                  <div className="heritage-card">
                    <div className="heritage-card-inner overflow-hidden">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead className="bg-surface-container-highest border-b border-primary">
                          <tr>
                            <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold">Pelanggan</th>
                            <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold">Tanggal & Waktu</th>
                            <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold text-center">Tamu & Meja</th>
                            <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold text-center">Status</th>
                            <th className="px-6 py-4 font-label-lg text-xs uppercase text-primary font-bold text-right">Aksi</th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-outline-variant">
                          {reservations.length === 0 ? (
                            <tr>
                              <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant opacity-60">
                                Belum ada pengajuan reservasi masuk.
                              </td>
                            </tr>
                          ) : (
                            reservations.map((r) => (
                              <tr key={r.id} className="hover:bg-surface-container transition-all">
                                <td className="px-6 py-4">
                                  <p className="font-bold text-on-surface">{r.customerName}</p>
                                  <p className="text-xs text-on-surface-variant mt-1">{r.phone}</p>
                                </td>

                                <td className="px-6 py-4">
                                  <p className="font-semibold text-primary">{r.date}</p>
                                  <p className="text-xs text-on-surface-variant mt-1">Pukul {r.time} WIB</p>
                                </td>

                                <td className="px-6 py-4 text-center">
                                  <p className="font-bold text-on-surface">{r.guests} Tamu</p>
                                  <p className="text-xs text-on-surface-variant mt-1">Meja {r.tableNum}</p>
                                </td>

                                <td className="px-6 py-4 text-center">
                                  <span className={`px-3 py-1 text-xs uppercase font-bold tracking-wider rounded-full border ${
                                    r.status === 'Menunggu' ? 'border-amber-600 text-amber-700 bg-amber-50' :
                                    r.status === 'Dikonfirmasi' ? 'border-green-700 text-green-800 bg-green-50' :
                                    'border-outline text-on-surface-variant bg-surface-container-low'
                                  }`}>
                                    {r.status}
                                  </span>
                                </td>

                                <td className="px-6 py-4 text-right">
                                  <div className="flex justify-end gap-2 text-xs">
                                    {r.status === 'Menunggu' && (
                                      <button 
                                        onClick={() => handleToggleRsvStatus(r.id, 'Dikonfirmasi')}
                                        className="bg-green-700 text-white px-3 py-1.5 font-bold hover:bg-green-800 transition-all cursor-pointer rounded"
                                      >
                                        Setujui
                                      </button>
                                    )}
                                    {r.status === 'Dikonfirmasi' && (
                                      <button 
                                        onClick={() => handleToggleRsvStatus(r.id, 'Selesai')}
                                        className="bg-primary text-white px-3 py-1.5 font-bold hover:bg-tertiary transition-all cursor-pointer rounded"
                                      >
                                        Selesai
                                      </button>
                                    )}
                                    <button 
                                      onClick={() => {
                                        if (window.confirm('Batalkan pengajuan reservasi ini?')) {
                                          setReservations(reservations.filter(res => res.id !== r.id));
                                          triggerNotification('Reservasi dibatalkan', 'info');
                                        }
                                      }}
                                      className="text-red-700 hover:text-red-900 font-bold p-1.5"
                                    >
                                      Batalkan
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 4: SETTINGS PANEL */}
              {activeAdminTab === 'pengaturan' && (
                <div className="py-6 space-y-8 max-w-2xl animate-fade-in text-sm text-on-surface-variant">
                  
                  <div className="bg-surface p-6 border border-outline-variant/50 space-y-4">
                    <h3 className="font-display text-lg text-primary font-bold uppercase tracking-wide">Konfigurasi Operasional Dapur</h3>
                    
                    <div className="space-y-4 pt-2">
                      <div className="flex justify-between items-center border-b border-outline/10 pb-3">
                        <div>
                          <p className="font-bold text-on-surface">Penerimaan Pesanan Baru</p>
                          <p className="text-xs">Aktifkan atau matikan penerimaan pesanan digital di halaman depan.</p>
                        </div>
                        <span className="text-green-700 font-bold uppercase text-xs flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-green-700 animate-pulse"></span>
                          Buka / Online
                        </span>
                      </div>

                      <div className="flex justify-between items-center border-b border-outline/10 pb-3">
                        <div>
                          <p className="font-bold text-on-surface">Reservasi Meja Instan</p>
                          <p className="text-xs">Konfirmasi otomatis tanpa persetujuan manual oleh Manager.</p>
                        </div>
                        <span className="text-primary font-bold uppercase text-xs">Manual (Manager)</span>
                      </div>

                      <div className="flex justify-between items-center pb-2">
                        <div>
                          <p className="font-bold text-on-surface">Pajak Restoran (PB1)</p>
                          <p className="text-xs">Nominal tarif pajak kuliner daerah Yogyakarta.</p>
                        </div>
                        <span className="font-bold text-primary">10% Default</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface p-6 border border-outline-variant/50 space-y-4">
                    <h3 className="font-display text-lg text-primary font-bold uppercase tracking-wide">Penyetelan Ulang Basis Data</h3>
                    <p className="text-xs leading-relaxed">Gunakan tombol di bawah untuk membersihkan penyimpanan lokal browser (localStorage) dan mengembalikan pesanan, status reservasi, dan daftar menu ke data mockup bawaan asal.</p>
                    
                    <button 
                      onClick={handleResetData}
                      className="bg-red-700 text-white px-6 py-3 font-label-lg uppercase tracking-wider text-xs hover:bg-red-800 transition-all cursor-pointer rounded"
                    >
                      Setel Ulang Semua Basis Data
                    </button>
                  </div>

                </div>
              )}

            </main>

          </div>

        </div>
      )}

    </div>
  );
}
