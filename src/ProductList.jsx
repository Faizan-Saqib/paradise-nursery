import React, { useState } from 'react';
import './ProductList.css';
import CartItem from './CartItem';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isItemInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://pixabay.com',
          description: 'Produces oxygen at night, improving air quality.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://pixabay.com',
          description: 'Filters formaldehyde and xylene from the air.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: 'https://pixabay.com',
          description: 'Removes mold spores and purifies indoor air.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image: 'https://pixabay.com',
          description: 'Adds humidity to the air and removes toxins.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image: 'https://pixabay.com',
          description: 'Easy to care for and effective at removing toxins.',
          cost: '$17',
        },
        {
          name: 'Aloe Vera',
          image: 'https://pixabay.com',
          description: 'Purifies the air and has healing gel for skin.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://unsplash.com',
          description: 'Calming scent, used in aromatherapy.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: 'https://unsplash.com',
          description: 'Sweet fragrance, promotes relaxation.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: 'https://pixabay.com',
          description: 'Invigorating scent, often used in cooking.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image: 'https://pixabay.com',
          description: 'Refreshing aroma, used in teas and cooking.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image: 'https://pixabay.com',
          description: 'Citrusy scent, relieves stress and promotes sleep.',
          cost: '$14',
        },
        {
          name: 'Hyacinth',
          image: 'https://pixabay.com',
          description: 'Beautiful flowering plant known for its rich fragrance.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: 'https://unsplash.com',
          description: 'Thrives in low light and requires minimal watering.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: 'https://pixabay.com',
          description: 'Tolerates neglect and grows well in various conditions.',
          cost: '$10',
        },
        {
          name: 'Cast Iron Plant',
          image: 'https://pixabay.com',
          description: 'Hardy plant that tolerates low light and neglect.',
          cost: '$20',
        },
        {
          name: 'Succulents',
          image: 'https://pixabay.com',
          description: 'Drought-tolerant plants with unique shapes and colors.',
          cost: '$18',
        },
        {
          name: 'Aglaonema',
          image: 'https://pixabay.com',
          description: 'Requires minimal care and adds color to indoor spaces.',
          cost: '$22',
        },
        {
          name: 'Jade Plant',
          image: 'https://pixabay.com',
          description: 'Long-lived succulent symbolizing good luck and prosperity.',
          cost: '$16',
        },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeNav = (e) => {
    e.preventDefault();
    setShowCart(false);
    onHomeClick();
  };

  const handlePlantsNav = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartNav = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <div className="navbar">
        <div className="tag">
          <div className="luxury">
            <img
              src="https://pixabay.com"
              alt="Paradise Nursery Logo"
            />
            <a href="#home" onClick={handleHomeNav}>
              <div>
                <h3 style={{ color: 'white', margin: 0 }}>Paradise Nursery</h3>
                <i style={{ color: 'white', fontSize: '0.9rem' }}>
                  Where Green Meets Serenity
                </i>
              </div>
            </a>
          </div>
        </div>

        <div className="nav-links">
          <a href="#home" onClick={handleHomeNav} className="nav-link-item">
            Home
          </a>
          <a href="#plants" onClick={handlePlantsNav} className="nav-link-item">
            Plants
          </a>
          <a href="#cart" onClick={handleCartNav} className="cart-icon-wrapper">
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 256 256"
              height="52"
              width="52"
            >
              <circle cx="80" cy="216" r="12" fill="white" />
              <circle cx="184" cy="216" r="12" fill="white" />
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#faf9f9"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="12"
              />
            </svg>
            <span className="cart_quantity_count">{totalCartQuantity}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <div key={index}>
              <h2 className="category-heading">{categoryObj.category}</h2>
              <div className="product-list">
                {categoryObj.plants.map((plant, plantIndex) => {
                  const added = isItemInCart(plant.name);
                  return (
                    <div className="product-card" key={plantIndex}>
                      <div className="product-badge">SALE</div>
                      <div>
                        <div className="product-title">{plant.name}</div>
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                        />
                        <div className="product-price">{plant.cost}</div>
                        <div className="product-description">
                          {plant.description}
                        </div>
                      </div>
                      <button
                        className={`product-button ${
                          added ? 'added-to-cart' : ''
                        }`}
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
