
import './App.css';
import Modal from './components/Modal';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Home from './components/Home';
import Featured from './components/Featured';
import Locations from './components/Locations';
import About from './components/About';
import Dashboard from './components/Dashboard';
import NotFound from './components/NotFound';
import SearchView from './components/SearchView';
import CheckOut from './components/CheckOut';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import { Routes, Route } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';






function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [clickedItems, setClickedItems] = useState([]);
  const [cart, setCart] = useState([]);

  // Declare modal state and handlers here:
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Sign and Login state
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);


    const handleLogin = async (credentials) => {
      try {
        const res = await axios.post('http://localhost:5050/api/auth/login', credentials);
        const { token, user } = res.data;

        localStorage.setItem('token', token);
        setUser(user);
      } catch (err) {
        alert('Login failed: ' + (err.response?.data?.error || err.message));
      }
    };
    
    useEffect(() => {
      const token = localStorage.getItem('token');
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        // Optionally fetch user profile to verify token
      }
    }, []);

    const handleSignup = async (data) => {
      try {
        const res = await axios.post('http://localhost:5050/api/auth/signup', data);
        const { token, user } = res.data;

        localStorage.setItem('token', token);
        setUser(user);
      } catch (err) {
        alert('Signup failed: ' + (err.response?.data?.error || err.message));
      }
    };

    // Fetch results whenever searchTerm changes and is not empty
    const fetchEbayResults = async (term) => {
      if (!term) {
        setSearchResults([]);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:5050/api/ebay-search?q=${encodeURIComponent(term)}`);
        setSearchResults(res.data.itemSummaries || []);
      } catch (err) {
        console.error('Error fetching eBay data', err);
      }
    };

  useEffect(() => {
    if (searchTerm.trim() !== '') {
      fetchEbayResults(searchTerm);
    }
  }, [searchTerm]);


  useEffect(() => {
    fetchTasks();
  }, []);


  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5050/api/tasks');
    setTasks(res.data);
  };

  
  const addTask = async () => {
  if (!title.trim()) {
    alert('Task title cannot be empty');
    return;
  }

  try {
    const res = await axios.post('http://localhost:5050/api/tasks', { title });
    setTasks([...tasks, res.data]);
    setTitle('');
  } catch (err) {
    console.error('Failed to add task:', err.response?.data || err.message);
  }
};

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5050/api/tasks/${id}`);
    setTasks(tasks.filter(task => task._id !== id));
  };

    // Cart state


  // const handleAddToCart = (item, quantity) => {
  //   setCart((prev) => {
  //     const exists = prev.find((i) => i.itemId === item.itemId);
  //     if (exists) {
  //       return prev.map((i) =>
  //         i.itemId === item.itemId ? { ...i, quantity: i.quantity + quantity } : i
  //       );
  //     }
  //     return [...prev, { ...item, quantity }];
  //   });
  // };

  
  
const userId = 'guest'; // Replace with actual user logic later

const handleAddToCart = async (item, quantity) => {
  try {
    await axios.post(`http://localhost:5050/api/cart/${userId}`, {
      item,
      quantity
    });

    // Optionally fetch cart again
    fetchCartFromDB();
  } catch (err) {
    console.error('Error adding to cart', err);
  }
};

const fetchCartFromDB = async () => {
  try {
    const res = await axios.get(`http://localhost:5050/api/cart/${userId}`);
    setCart(res.data.items || []);
  } catch (err) {
    console.error('Error fetching cart', err);
  }
};

const updateItemQuantity = async (itemId, action) => {
  console.log('Updating item', itemId, 'Action:', action);
  try {
    await axios.patch(`http://localhost:5050/api/cart/${userId}/item/${itemId}`, { action });
    fetchCartFromDB(); // Refresh cart from DB
  } catch (err) {
    console.error('Error updating item quantity', err);
  }
};

const clearCart = async () => {
  try {
    await axios.delete(`http://localhost:5050/api/cart/${userId}`);
    setCart([]); // Clear local state
  } catch (err) {
    console.error('Error clearing cart', err);
  }
};
useEffect(() => {
  fetchCartFromDB();
}, []);

  const handleModalClick = (item) => {
    console.log('Modal opening for', item);
    setSelectedItem(item);
    setModalOpen(true);
    setQuantity(1);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedItem(null);
  };

  
  const handleNewSearch = (keyword, results) => {
    console.log('handleNewSearch called with:', keyword, results);
    setRecentSearches(prev => {
      // Avoid duplicates, update or add new
      const filtered = prev.filter(s => s.keyword !== keyword);
      return [{ keyword, results }, ...filtered];
    });
  };
  
  const handleItemClick = (item) => {
    console.log('Item clicked', item)
    setClickedItems((prev) => {
      // Avoid duplicates
      if (prev.find((i) => i.itemId === item.itemId)) return prev;
      return [item, ...prev];
    });
  };

  return (

      
// brew tap mongodb/brew
// brew install mongodb-community@6.0
// brew services start mongodb-community@6.0



      <>
      


      <div>
        <h1>Task Manager</h1>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="task-input"/>
        <button onClick={addTask}>Add</button>
        <ul>
          {tasks.map(task => (
            <li key={task._id}>
              {task.title}
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      














    <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} user={user} setUser={setUser} />  

    
    <Routes>
      <Route path="/" exact element = {<Home />} />
      <Route path="/products" element={<Products onItemClick={handleItemClick} onAddToCart={handleAddToCart} onModalClick={handleModalClick}/>} />
      <Route path="/featured" element={<Featured onItemClick={handleItemClick} onAddToCart={handleAddToCart} onModalClick={handleModalClick}/>} />
      <Route path="/locations" element={<Locations />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={<Dashboard recentSearches={recentSearches} clickedItems={clickedItems} onAddToCart={handleAddToCart} onModalClick={handleModalClick} />} />
      <Route path="/*" element = {<NotFound />} />
      <Route path="/cart" element={<CheckOut cart={cart} onUpdateQty={updateItemQuantity} onClearCart={clearCart} />} />
      <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
      <Route path="/signup" element={<SignupForm onSignup={handleSignup} />} />
       <Route
          path="/search"
          element={
            <SearchView 
            keyword={searchTerm} 
            onSearchComplete={handleNewSearch}
            onItemClick={handleItemClick}
            onAddToCart={handleAddToCart} onModalClick={handleModalClick}
            />
          }
        />
    </Routes>

<Modal isOpen={modalOpen} onClose={closeModal}>
  {selectedItem && (
    <>
      <h2>{selectedItem.title}</h2>
      <img src={selectedItem.image?.imageUrl} alt={selectedItem.title} />
      <p>
        {selectedItem.price?.value} {selectedItem.price?.currency}
      </p>

      {/* Example quantity input */}
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border px-2 py-1 rounded mt-2"
      />

      <button
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => {
          handleAddToCart(selectedItem, quantity);
          closeModal();
        }}
      >
        Confirm Add to Cart
      </button>
    </>
  )}
</Modal>



    </>

  );
}

export default App;
