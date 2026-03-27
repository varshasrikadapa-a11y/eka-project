import { useState, useEffect } from 'react';

const initialDesigns = [
  {
    id: 1,
    name: 'Floral Lehenga',
    price: 4500,
    image: 'https://source.unsplash.com/300x400/?lehenga',
    description: 'Handcrafted floral lehenga with fine embroidery. Perfect for weddings.',
    measurements: false
  },
  {
    id: 2,
    name: 'Silk Saree',
    price: 3200,
    image: 'https://source.unsplash.com/300x400/?saree',
    description: 'Pure silk saree with traditional weave. Elegant and timeless.',
    measurements: false
  },
  {
    id: 3,
    name: 'Anarkali Suit',
    price: 2800,
    image: 'https://source.unsplash.com/300x400/?anarkali',
    description: 'Royal Anarkali with intricate embroidery. Festive celebration wear.',
    measurements: false
  },
  {
    id: 4,
    name: 'Sharara Set',
    price: 3800,
    image: 'https://source.unsplash.com/300x400/?sharara',
    description: 'Embroidered sharara set. Modern traditional fusion.',
    measurements: false
  },
  {
    id: 5,
    name: 'Kurti Palazzo',
    price: 1800,
    image: 'https://source.unsplash.com/300x400/?kurti',
    description: 'Printed kurti with palazzo. Comfortable daily wear.',
    measurements: false
  },
  {
    id: 6,
    name: 'Indo Western Gown',
    price: 5200,
    image: 'https://source.unsplash.com/300x400/?gown',
    description: 'Modern gown with Indian embroidery. Perfect for parties.',
    measurements: false
  }
];



function Navbar({ currentPage, onNavClick, searchQuery, onSearchChange }) {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="logo" onClick={() => onNavClick('home')}>
            eka
          </div>
          <div className="nav-links">
            <button className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`} onClick={() => onNavClick('home')}>
              Home
            </button>
            <button className={`nav-btn ${currentPage === 'seller-login' ? 'active' : ''}`} onClick={() => onNavClick('seller-login')}>
              Seller
            </button>
            <button className={`nav-btn ${currentPage === 'ai-preview' ? 'active' : ''}`} onClick={() => onNavClick('ai-preview')}>
              AI Preview
            </button>
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search designs..."
            value={searchQuery}
            onChange={onSearchChange}
          />
        </div>
      </div>
    </nav>
  );
}

function DesignCard({ design, onClick }) {
  return (
    <div className="card" onClick={() => onClick(design)}>
      <img src={design.image} alt={design.name} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{design.name}</h3>
        <p className="card-price">₹{design.price}</p>
      </div>
    </div>
  );
}

function BookingForm({ design, boutique, onBack, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    chest: '',
    waist: '',
    length: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.email) {
      onSubmit(formData);
      alert('Booking confirmed!');
      onBack();
    } else {
      alert('Please fill required fields');
    }
  };

  return (
    <div className="booking-page">
      <div className="container">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="booking-content">
<div>
            <h1 className="booking-title">Book {design.name}</h1>
            {boutique && (
              <div className="mb-8 p-6 bg-white rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold mb-4 text-maroon-700">Selected Boutique</h2>
                <img src={boutique.photo_url || 'https://via.placeholder.com/400x200?text=No+Image'} alt={boutique.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                <h3 className="text-xl font-bold">{boutique.name}</h3>
                <p className="text-gray-600 mb-2">{boutique.address}</p>
                <div className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {[1,2,3,4,5].map((star) => (
                      <span key={star} className={star <= Math.floor(boutique.rating) ? 'text-yellow-400' : 'text-gray-300'}>*</span>
                    ))}
                  </div>
                  <span>({boutique.rating})</span>
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Chest (inches)</label>
                <input
                  type="number"
                  name="chest"
                  value={formData.chest}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Waist (inches)</label>
                <input
                  type="number"
                  name="waist"
                  value={formData.waist}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Length (inches)</label>
                <input
                  type="number"
                  name="length"
                  value={formData.length}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="submit-button">Submit Booking</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function SellerLogin({ onLogin, onBack }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple demo login
    if (credentials.email && credentials.password) {
      onLogin();
    }
  };

  return (
    <div className="seller-page">
      <div className="container">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="seller-content">
          <h1 className="seller-title">Seller Login</h1>
          <form onSubmit={handleSubmit} className="seller-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              />
            </div>
            <button type="submit" className="submit-button">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function SellerUpload({ designs, onAddDesign, onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.price && formData.image) {
      onAddDesign({
        id: Date.now(),
        ...formData,
        price: parseInt(formData.price)
      });
      setFormData({ name: '', price: '', image: '', description: '' });
      alert('Design added successfully!');
    }
  };

  return (
    <div className="seller-upload">
      <div className="container">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="seller-content">
          <h1 className="seller-title">Upload New Design</h1>
          <form onSubmit={handleSubmit} className="seller-form">
            <div className="form-group">
              <label>Design Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price (₹)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://source.unsplash.com/300x400/?fashion"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="3"
              />
            </div>
            <button type="submit" className="submit-button">Upload Design</button>
          </form>
        </div>
      </div>
    </div>
  );
}

function AIPreview({ onBack }) {
  const [imagePreview, setImagePreview] = useState(null);
  const [file, setFile] = useState(null);

  const handleFileUpload = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="ai-page">
      <div className="container">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="ai-content">
          <h1 className="ai-title">AI Outfit Preview</h1>
          <p className="ai-subtitle">Upload your photo for AI styling analysis</p>
          
          <div className="ai-upload">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="file-input"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="file-label">
              Choose Image
            </label>
            
            {imagePreview && (
              <div className="ai-preview">
                <img src={imagePreview} alt="Preview" className="preview-image" />
                <div className="ai-placeholder">
                  <h3>AI Analysis</h3>
                  <p>AI will analyze how this outfit suits you and suggest perfect tailoring...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [selectedBoutique, setSelectedBoutique] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [designs, setDesigns] = useState(initialDesigns);
  const [sellerLoggedIn, setSellerLoggedIn] = useState(false);
  const [aiImage, setAiImage] = useState(null);
  const [boutiques, setBoutiques] = useState([]);
  const [loadingBoutiques, setLoadingBoutiques] = useState(true);
  const [boutiqueError, setBoutiqueError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/boutiques')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then(data => {
        console.log('Boutiques loaded:', data);
        setBoutiques(Array.isArray(data) ? data : []);
        setLoadingBoutiques(false);
      })
      .catch(err => {
        console.error('Failed to fetch boutiques:', err);
        setBoutiqueError(err.message);
        setBoutiques([]);
        setLoadingBoutiques(false);
      });
  }, []);

  const filteredDesigns = designs.filter((design) =>
    design.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDesignClick = (design) => {
    setSelectedDesign(design);
    setCurrentPage('detail');
  };

  const handleBookStitching = (formData) => {
    console.log('Booking:', formData);
    setCurrentPage('home');
  };

  const handleSellerLogin = () => {
    setSellerLoggedIn(true);
    setCurrentPage('seller-upload');
  };

  const handleAddDesign = (newDesign) => {
    setDesigns([newDesign, ...designs]);
  };

  const navClick = (page) => {
    setCurrentPage(page);
    setSelectedDesign(null);
  };

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavClick={navClick}
        searchQuery={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
      />

      {currentPage === 'home' && (
        <main className="main">
          <div className="container">
            <div className="hero">
              <h1 className="hero-title">eka Designs</h1>
              <p className="hero-subtitle">Premium boutique collection from Hyderabad</p>
            </div>
            <div className="grid">
              {filteredDesigns.map((design) => (
                <DesignCard
                  key={design.id}
                  design={design}
                  onClick={handleDesignClick}
                />
              ))}
            </div>
          </div>
        </main>
      )}

      {currentPage === 'detail' && selectedDesign && (
        <div className="detail-page">
          <div className="container">
            <button className="back-button" onClick={() => setCurrentPage('home')}>
              ← Back
            </button>
            
            <div className="detail-content">
              <img src={selectedDesign.image} alt={selectedDesign.name} className="detail-image" />
              <div className="detail-info">
                <h1 className="detail-title">{selectedDesign.name}</h1>
                <p className="detail-price">₹{selectedDesign.price}</p>
                <p className="detail-description">{selectedDesign.description}</p>
                <button 
                  className="book-button" 
                  onClick={() => setCurrentPage('booking')}
                >
                  Book Stitching
                </button>
              </div>
            </div>

            <div className="boutique-section">
              <h2 className="section-title">Hyderabad Boutiques</h2>
              <div className="boutique-grid">
{loadingBoutiques ? (
                  <div className="col-span-full text-center py-12 text-gray-500">Loading boutiques...</div>
                ) : boutiqueError ? (
                  <div className="col-span-full text-center py-12 text-red-500">
                    Failed to load boutiques: {boutiqueError}. <br />
                    Start backend with `npm run backend` and add API key.
                  </div>
                ) : boutiques.length === 0 ? (
                  <div className="col-span-full text-center py-12 text-gray-500">No boutiques available</div>
                ) : (
                  boutiques.map((boutique) => (
                    <div key={boutique.id} className="boutique-card hover:shadow-lg transform hover:-translate-y-1 transition-all p-6 rounded-xl bg-white shadow-md border border-gray-100 cursor-pointer" onClick={() => {
                      setSelectedBoutique(boutique);
                      setCurrentPage('booking');
                    }}>
                      <img src={boutique.photo_url || 'https://via.placeholder.com/400x200?text=No+Image'} alt={boutique.name} className="w-full h-48 object-cover rounded-lg mb-4" />
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{boutique.name}</h3>
                      <div className="flex items-center mb-2">
                        <div className="flex text-yellow-400">
                          {[1,2,3,4,5].map((star) => (
                            <span key={star} className={star <= Math.floor(boutique.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}>*</span>
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">({(boutique.rating || 0).toFixed(1)})</span>
                      </div>
                      <p className="text-gray-600 mb-4 line-clamp-2">{boutique.address}</p>
                      <button className="w-full bg-maroon-600 hover:bg-maroon-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors">Select Boutique</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === 'booking' && selectedDesign && (
<BookingForm
          design={selectedDesign}
          boutique={selectedBoutique}
          onBack={() => setCurrentPage('detail')}
          onSubmit={handleBookStitching}
        />
      )}

      {currentPage === 'seller-login' && (
        <SellerLogin
          onLogin={handleSellerLogin}
          onBack={() => setCurrentPage('home')}
        />
      )}

      {currentPage === 'seller-upload' && sellerLoggedIn && (
        <SellerUpload
          designs={designs}
          onAddDesign={handleAddDesign}
          onBack={() => setCurrentPage('seller-login')}
        />
      )}

      {currentPage === 'ai-preview' && (
        <AIPreview
          onBack={() => setCurrentPage('home')}
        />
      )}
    </div>
  );
}

export default App;

