"use client";

import { useState } from "react";
import { FaShoppingCart, FaStar, FaPhone, FaEnvelope, FaMapMarkerAlt, FaSearch, FaTruck, FaDollarSign, FaAward, FaSprayCan, FaSoap, FaBroom, FaHandsWash, FaRecycle, FaShieldAlt } from "react-icons/fa";
import "../Styles/styles.css";

const laundryDetergents = [
  { 
    id: 1,
    name: "Tide Original Powder 2kg", 
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop", 
    description: "Powerful cleaning formula for all fabric types. Removes tough stains and keeps colors bright. Family size pack.", 
    price: "$12.99",
    rating: 4.8,
    category: "Powder"
  },
  { 
    id: 2,
    name: "Ariel Liquid Detergent 1.5L", 
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop", 
    description: "Concentrated liquid formula for deep cleaning. Perfect for pre-treating stains. Eco-friendly packaging.", 
    price: "$15.49",
    rating: 4.7,
    category: "Liquid"
  },
  { 
    id: 3,
    name: "Persil Bio Capsules 30 Pack", 
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop", 
    description: "3-in-1 capsules with built-in stain remover and fabric softener. Dissolves completely in cold water.", 
    price: "$18.99",
    rating: 4.9,
    category: "Capsules"
  },
  { 
    id: 4,
    name: "Surf Excel Easy Wash 1kg", 
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", 
    description: "Gentle on hands, tough on stains. Suitable for hand washing and machine wash. Budget-friendly option.", 
    price: "$8.99",
    rating: 4.5,
    category: "Powder"
  },
  { 
    id: 5,
    name: "Downy Fabric Softener 3L", 
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", 
    description: "Makes clothes softer, fresher, and helps reduce wrinkles. Long-lasting April Fresh scent.", 
    price: "$11.99",
    rating: 4.6,
    category: "Liquid"
  },
  { 
    id: 6,
    name: "Vanish Stain Remover Bar", 
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop", 
    description: "Powerful bar soap for pre-treating tough stains. Works on colors and whites. Portable and convenient.", 
    price: "$4.99",
    rating: 4.7,
    category: "Bar Soap"
  }
];

const dishDetergents = [
  { 
    id: 7,
    name: "Dawn Ultra Dishwashing Liquid 750ml", 
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop", 
    description: "Cuts through grease and grime. Gentle on hands with moisturizing formula. Concentrated formula.", 
    price: "$4.99",
    rating: 4.6,
    category: "Liquid"
  },
  { 
    id: 8,
    name: "Fairy Platinum Dishwasher Tablets 50pk", 
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", 
    description: "All-in-one dishwasher tablets with built-in rinse aid and salt function. Removes even 24h dried-on food.", 
    price: "$22.99",
    rating: 4.8,
    category: "Tablets"
  },
  { 
    id: 9,
    name: "Palmolive Antibacterial 500ml", 
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop", 
    description: "Kills 99.9% of bacteria while being gentle on skin. Fresh citrus scent. Dermatologically tested.", 
    price: "$3.49",
    rating: 4.4,
    category: "Liquid"
  },
  { 
    id: 10,
    name: "Sunlight Dishwashing Bar 400g", 
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop", 
    description: "Traditional bar soap for dishes. Cuts through grease effectively. Long-lasting and economical.", 
    price: "$2.99",
    rating: 4.3,
    category: "Bar Soap"
  }
];

const cleaningSupplies = [
  { 
    id: 11,
    name: "Dettol All-Purpose Cleaner 1L", 
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", 
    description: "Disinfects and cleans multiple surfaces. Kills 99.9% of germs and bacteria. Fresh pine scent.", 
    price: "$6.99",
    rating: 4.7,
    category: "Spray"
  },
  { 
    id: 12,
    name: "Jik Bleach Original 2L", 
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop", 
    description: "Powerful bleach for whitening and disinfecting. Kills germs and removes tough stains.", 
    price: "$4.99",
    rating: 4.5,
    category: "Bleach"
  },
  { 
    id: 13,
    name: "Harpic Toilet Cleaner 750ml", 
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop", 
    description: "Powerful toilet bowl cleaner. Removes limescale and kills 99.9% of germs. Fresh fragrance.", 
    price: "$5.49",
    rating: 4.6,
    category: "Toilet Cleaner"
  },
  { 
    id: 14,
    name: "Lysol Disinfectant Spray 400ml", 
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", 
    description: "Eliminates odors and kills 99.9% of viruses and bacteria on surfaces. Crisp linen scent.", 
    price: "$7.49",
    rating: 4.6,
    category: "Spray"
  },
  { 
    id: 15,
    name: "Flash Floor Cleaner 1L", 
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop", 
    description: "Powerful floor cleaner for all floor types. Leaves floors sparkling clean with fresh scent.", 
    price: "$6.49",
    rating: 4.4,
    category: "Floor Cleaner"
  }
];

const handWashSanitizers = [
  { 
    id: 16,
    name: "Dettol Hand Sanitizer 500ml", 
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop", 
    description: "Kills 99.9% of germs instantly. Moisturizing formula with aloe vera. Portable pump bottle.", 
    price: "$8.99",
    rating: 4.7,
    category: "Sanitizer"
  },
  { 
    id: 17,
    name: "Lifebuoy Antibacterial Hand Wash 250ml", 
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", 
    description: "Antibacterial hand wash with natural protection. Gentle on skin, tough on germs.", 
    price: "$3.99",
    rating: 4.5,
    category: "Hand Wash"
  }
];

const bulkRefills = [
  { 
    id: 18,
    name: "Eco-Friendly Detergent Refill 5L", 
    image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&h=400&fit=crop", 
    description: "Bulk liquid detergent refill. Eco-friendly packaging reduces plastic waste. Concentrated formula.", 
    price: "$29.99",
    rating: 4.8,
    category: "Refill"
  },
  { 
    id: 19,
    name: "Multi-Purpose Cleaner Refill 3L", 
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=400&fit=crop", 
    description: "Bulk refill for all-purpose cleaning. Biodegradable formula. Great value for money.", 
    price: "$19.99",
    rating: 4.6,
    category: "Refill"
  }
];

const DetergentsShop = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const shopData = {
    name: "CleanMax Detergents",
    tagline: "Your One-Stop Shop for Premium Cleaning Solutions",
    about: "We provide high-quality detergents and cleaning supplies for all your household needs. From laundry care to kitchen cleaning, we have everything to keep your home spotless.",
    email: "info@cleanmax.com",
    phone: "+1 (555) 123-4567",
    location: "123 Clean Street, Fresh City, FC 12345",
    
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price.replace('$', '')) * item.quantity), 0).toFixed(2);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const allProducts = [...laundryDetergents, ...dishDetergents, ...cleaningSupplies, ...handWashSanitizers, ...bulkRefills];

  const categories = [
    { id: 'laundry', name: 'Laundry', icon: FaSoap, products: laundryDetergents },
    { id: 'dishwashing', name: 'Dishwashing', icon: FaSprayCan, products: dishDetergents },
    { id: 'surface', name: 'Surface Cleaning', icon: FaBroom, products: cleaningSupplies },
    { id: 'hygiene', name: 'Hand Wash & Sanitizers', icon: FaHandsWash, products: handWashSanitizers },
    { id: 'bulk', name: 'Bulk & Refills', icon: FaRecycle, products: bulkRefills }
  ];

  const promotions = [
    { id: 1, title: 'Buy 2 Get 1 Free', description: 'On selected laundry detergents', bgColor: '#ff6b6b' },
    { id: 2, title: 'Bulk Orders Available', description: 'Save more with bulk purchases', bgColor: '#4ecdc4' },
    { id: 3, title: 'Free Delivery Over $50', description: 'Free shipping on orders above $50', bgColor: '#45b7d1' }
  ];

  const testimonials = [
    { id: 1, name: 'Sarah Johnson', rating: 5, comment: 'Amazing quality products! My clothes have never been cleaner.', location: 'New York' },
    { id: 2, name: 'Mike Chen', rating: 5, comment: 'Fast delivery and great prices. Highly recommend CleanMax!', location: 'California' },
    { id: 3, name: 'Emma Wilson', rating: 4, comment: 'Love the eco-friendly options. Great for the environment!', location: 'Texas' }
  ];

  const serviceFeatures = [
    { icon: FaTruck, title: 'Fast Delivery', description: 'Same day delivery available in select areas' },
    { icon: FaDollarSign, title: 'Affordable Prices', description: 'Best prices guaranteed with bulk discounts' },
    { icon: FaAward, title: 'Quality Products', description: 'Only trusted brands and premium quality items' },
    { icon: FaShieldAlt, title: 'Safe & Effective', description: 'All products are tested and certified safe' }
  ];
  
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesCategory = selectedCategory === "all";
    if (!matchesCategory) {
      const category = categories.find(cat => cat.id === selectedCategory);
      if (category) {
        matchesCategory = category.products.some(p => p.id === product.id);
      }
    }
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="detergents-shop">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">Premium Cleaning Solutions</h1>
          <p className="hero-subtitle">Transform your home with our wide range of high-quality detergents and cleaning supplies</p>
          <div className="hero-features">
            <div className="hero-feature">
              <FaShieldAlt className="hero-icon" />
              <span>99.9% Germ Protection</span>
            </div>
            <div className="hero-feature">
              <FaRecycle className="hero-icon" />
              <span>Eco-Friendly Options</span>
            </div>
            <div className="hero-feature">
              <FaTruck className="hero-icon" />
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop" alt="Cleaning products" />
        </div>
      </section>

      {/* Header */}
      <header className="shop-header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="shop-name">{shopData.name}</h1>
            <p className="shop-tagline">{shopData.tagline}</p>
          </div>
          <div className="cart-section">
            <div className="cart-icon">
              <FaShoppingCart />
              {getCartItemCount() > 0 && (
                <span className="cart-count">{getCartItemCount()}</span>
              )}
            </div>
            <div className="cart-total">${getCartTotal()}</div>
          </div>
        </div>
      </header>

      {/* Category Navigation */}
      <section className="category-nav">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.id} 
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <IconComponent className="category-icon" />
                <h3 className="category-name">{category.name}</h3>
                <p className="category-count">{category.products.length} items</p>
              </div>
            );
          })}
          <div 
            className={`category-card ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            <FaBroom className="category-icon" />
            <h3 className="category-name">All Products</h3>
            <p className="category-count">{allProducts.length} items</p>
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="promotions-section">
        <div className="promotions-grid">
          {promotions.map(promo => (
            <div key={promo.id} className="promo-card" style={{backgroundColor: promo.bgColor}}>
              <h3 className="promo-title">{promo.title}</h3>
              <p className="promo-description">{promo.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Search and Filter */}
      <section className="search-filter-section">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="category-filters">
          <button 
            className={selectedCategory === "all" ? "filter-btn active" : "filter-btn"}
            onClick={() => setSelectedCategory("all")}
          >
            All Products
          </button>
          {categories.map(category => (
            <button 
              key={category.id}
              className={selectedCategory === category.id ? "filter-btn active" : "filter-btn"}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <main className="shop-content">
        {/* About Section */}
        <section className="about-section">
          <h2 className="section-title">About Our Store</h2>
          <p className="about-text">{shopData.about}</p>
        </section>

        {/* Products Grid */}
        <section className="products-section">
          <h2 className="section-title">
            {selectedCategory === "all" ? "All Products" : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`}
            <span className="product-count">({filteredProducts.length} items)</span>
          </h2>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="product-category">{product.category}</div>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < Math.floor(product.rating) ? "star filled" : "star"} 
                      />
                    ))}
                    <span className="rating-text">({product.rating})</span>
                  </div>
                  <div className="product-footer">
                    <div className="product-price">{product.price}</div>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      <FaShoppingCart /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Service Features */}
        <section className="service-features">
          <h2 className="section-title">Why Choose CleanMax?</h2>
          <div className="features-grid">
            {serviceFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <IconComponent className="feature-icon" />
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Before/After Showcase */}
        <section className="before-after-section">
          <h2 className="section-title">See the Difference</h2>
          <div className="before-after-grid">
            <div className="before-after-card">
              <div className="before-after-images">
                <div className="before-image">
                  <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop" alt="Stained shirt" />
                  <span className="image-label">Before</span>
                </div>
                <div className="after-image">
                  <img src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=300&h=200&fit=crop" alt="Clean shirt" />
                  <span className="image-label">After</span>
                </div>
              </div>
              <h3>Tough Stain Removal</h3>
              <p>Our powerful stain removers tackle even the toughest stains</p>
            </div>
            <div className="before-after-card">
              <div className="before-after-images">
                <div className="before-image">
                  <img src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=200&fit=crop" alt="Dirty dishes" />
                  <span className="image-label">Before</span>
                </div>
                <div className="after-image">
                  <img src="https://images.unsplash.com/photo-1585421514738-01798e348b17?w=300&h=200&fit=crop" alt="Sparkling dishes" />
                  <span className="image-label">After</span>
                </div>
              </div>
              <h3>Sparkling Clean Dishes</h3>
              <p>Cut through grease and grime for spotless results</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials-section">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={i < testimonial.rating ? "star filled" : "star"} 
                    />
                  ))}
                </div>
                <p className="testimonial-comment">"{testimonial.comment}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span className="testimonial-location">{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div className="contact-details">
                <div className="contact-label">Email</div>
                <div className="contact-value">{shopData.email}</div>
              </div>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <div className="contact-details">
                <div className="contact-label">Phone</div>
                <div className="contact-value">{shopData.phone}</div>
              </div>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div className="contact-details">
                <div className="contact-label">Address</div>
                <div className="contact-value">{shopData.location}</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DetergentsShop;
