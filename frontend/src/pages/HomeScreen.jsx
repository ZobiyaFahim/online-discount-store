import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Search, Home, User, Plus } from 'lucide-react';

const HomeScreen = ({ onNavigateToCart, onNavigateToAccount }) => {
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // 1. Static Categories Images Layout Data (🔴 Jaisa aapki image me h)
    const categoriesList = [
        { name: 'Grocery', img: '/image1.png' },
        { name: 'Vegetables', img: '/image2.png' },
        { name: 'Fruits', img: '/image3.png' },
        { name: 'Masala', img: '/image4.jpg' }
    ];

    // 2. Fallback Products (🔴 Jab tak aap Admin panel se add nahi kartin, ye image wale items show honge)
    const dummyProducts = [
        {
            _id: 'd1',
            name: 'Meat',
            description: 'This is product description\nThis is abc product description',
            unitPrice: 800,
            unitName: 'Kg',
            category: 'Meat',
            image: '/meat.png'
        },
        {
            _id: 'd2',
            name: 'Fish',
            description: 'This is product description\nThis is abc product description',
            unitPrice: 450,
            unitName: 'Kg',
            category: 'Masala',
            image: '/fish.png'
        },
        {
            _id: 'd3',
            name: 'beef',
            description: 'This is product description\nThis is abc product description',
            unitPrice: 450,
            unitName: 'Kg',
            category: 'Masala',
            image: '/beef.png'
        },
        {
            _id: 'd4',
            name: 'chiken',
            description: 'This is product description\nThis is abc product description',
            unitPrice: 450,
            unitName: 'Kg',
            category: 'Masala',
            image: '/chicken.jpg'
        }
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                // Agar database khali hai to dummy items chalayein taakay layout khali na dikhe
                if (response.data.length === 0) {
                    setProducts(dummyProducts);
                } else {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error("Backend offline, loading placeholder items instead.");
                setProducts(dummyProducts);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        let currentCart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItemIndex = currentCart.findIndex(item => item._id === product._id);
        
        if (existingItemIndex > -1) {
            currentCart[existingItemIndex].quantity += 1;
        } else {
            currentCart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(currentCart));
        alert(`${product.name} Added to Cart!`);
    };

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div style={styles.container}>
            {/* Top Fixed Branding Header */}
            <div style={styles.header}>
                <div>
                    <h1 style={styles.headerTitle}>SAYLANI WELFARE</h1>
                    <p style={styles.headerSubtitle}>ONLINE DISCOUNT STORE</p>
                </div>
                <div style={styles.cartIconContainer} onClick={onNavigateToCart}>
                    <ShoppingCart size={24} color="#333" />
                </div>
            </div>

            {/* Scrollable Area */}
            <div style={styles.scrollContent}>
                
                {/* 🔴 "Shop by Category" Heading with Underline */}
                <h3 style={styles.sectionTitle}>Shop by Category</h3>

                {/* 🔴 Image wale Cards Slider Section */}
                <div style={styles.categorySlider}>
                    <div 
                        style={{
                            ...styles.categoryCard, 
                            border: selectedCategory === 'All' ? '2px solid #1bc454' : '1px solid #e0e0e0'
                        }}
                        onClick={() => setSelectedCategory('All')}
                    >
                        <div style={styles.allCatIcon}>All</div>
                        <span style={styles.categoryName}>All Items</span>
                    </div>

                    {categoriesList.map((cat, index) => (
                        <div 
                            key={index} 
                            style={{
                                ...styles.categoryCard,
                                border: selectedCategory === cat.name ? '2px solid #1bc454' : '1px solid #e0e0e0'
                            }}
                            onClick={() => setSelectedCategory(cat.name)}
                        >
                            <img src={cat.img} alt={cat.name} style={styles.categoryImg} />
                            <span style={styles.categoryName}>{cat.name}</span>
                        </div>
                    ))}
                </div>

                {/* Vertical Dynamic Product List Cards (🔴 Meat & Fish Layout) */}
                <div style={styles.productList}>
                    {filteredProducts.map((product) => (
                        <div key={product._id} style={styles.productCard}>
                            {/* Product Image Layer */}
                            <img src={product.image} alt={product.name} style={styles.productImg} />
                            
                            {/* Product Content Info Middle Layer */}
                            <div style={styles.productDetails}>
                                <h4 style={styles.productName}>{product.name}</h4>
                                <div style={styles.descWrapper}>
                                    <p style={styles.productDesc}>This is product description</p>
                                    <p style={styles.productDesc}>This is abc product description</p>
                                </div>
                            </div>
                            
                            {/* Price and Add Button End Layer */}
                            <div style={styles.productAction}>
                                <p style={styles.productPrice}>Rs.{product.unitPrice} - per {product.unitName}</p>
                                <button style={styles.addBtn} onClick={() => handleAddToCart(product)}>
                                    <Plus size={20} color="#fff" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Fixed Navigation Bar */}
            <div style={styles.bottomNav}>
                <div style={styles.navItemActive}>
                    <Home size={22} color="#1bc454" />
                    <span style={{color: '#1bc454', fontSize: '11px', marginTop: '2px'}}>Home</span>
                </div>
                <div style={styles.navItem} onClick={onNavigateToCart}>
                    <ShoppingCart size={22} color="#666" />
                    <span style={{color: '#666', fontSize: '11px', marginTop: '2px'}}>Cart</span>
                </div>
                <div style={styles.navItem} onClick={onNavigateToAccount}>
                    <User size={22} color="#666" />
                    <span style={{color: '#666', fontSize: '11px', marginTop: '2px'}}>Account</span>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: '#ffffff',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        boxSizing: 'border-box',
        overflow: 'hidden'
    },
    header: {
        padding: '15px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #f5f5f5',
        backgroundColor: '#fff'
    },
    headerTitle: {
        color: '#1bc454',
        fontSize: '20px',
        fontWeight: '800',
        margin: '0',
        textAlign: 'left'
    },
    headerSubtitle: {
        color: '#024f9d',
        fontSize: '11px',
        fontWeight: '700',
        margin: '0',
        letterSpacing: '1px',
        textAlign: 'left'
    },
    cartIconContainer: {
        cursor: 'pointer'
    },
    scrollContent: {
        flex: 1,
        overflowY: 'auto',
        padding: '20px 15px 80px 15px',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#000',
        margin: '0 0 15px 5px',
        textAlign: 'left',
        textDecoration: 'underline', // 🔴 Image jaisa underline link effect
        textDecorationColor: '#024f9d',
    },
    categorySlider: {
        display: 'flex',
        gap: '12px',
        overflowX: 'auto',
        paddingBottom: '10px',
        marginBottom: '25px',
        scrollbarWidth: 'none', // Hide standard browser scrollbar
    },
    categoryCard: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '6px',
        borderRadius: '12px', // 🔴 Rounded outer green box border framework
        minWidth: '85px',
        cursor: 'pointer',
        backgroundColor: '#fff',
        transition: 'transform 0.1s'
    },
    categoryImg: {
        width: '75px',
        height: '55px',
        objectFit: 'contain',
        borderRadius: '8px',
        marginBottom: '6px'},
        allCatIcon: {width: '75px',height: '55px',backgroundColor: '#e8f9ed',borderRadius: '8px',display: 'flex',justifyContent: 'center',alignItems: 'center',color: '#1bc454',fontWeight: 'bold',fontSize: '14px',marginBottom: '6px'},
        categoryName: {fontSize: '12px',fontWeight: '600',color: '#1bc454' // 🔴 Dark green naming design layout
    },
    productList: {display: 'flex',flexDirection: 'column',gap: '15px'},
    productCard: {display: 'flex',alignItems: 'center',backgroundColor: '#fff',borderRadius: '20px',
     // 🔴 Highly rounded curve container edges
     padding: '12px',boxShadow: '0px 4px 20px rgba(0,0,0,0.06)', 
      // Elegant elevation card shadow
      border: '1px solid #f0f0f0'},
       productImg: {width: '110px',
        // Responsive wide styling dimension match
        height:  '85px',
        borderRadius: '16px',
        objectFit: 'cover'},
         productDetails: {flex: 1,
            paddingLeft: '15px',
            textAlign: 'left'},
         productName: {fontSize: '18px',
         fontWeight: 'bold',
         color: '#000',
         margin: '0 0 6px 0'},
         descWrapper: {display: 'flex',
         flexDirection: 'column',
         gap: '2px'},
         productDesc: {fontSize: '13px',
         color: '#b0b0b0',
         margin: '0',
        },
         // Extra lighter grey exact matching placeholder color lines 
         productAction: {display: 'flex',flexDirection: 'column',alignItems: 'flex-end',gap: '12px'},
         productPrice: {fontSize: '15px',fontWeight: 'bold',color: '#000',margin: '0'},
         addBtn: {backgroundColor: '#5cb85c',
          // 🔴 Flat bright grass green actionable selector button
          border: 'none',width: '55px',height: '35px',borderRadius: '12px',display: 'flex',justifyContent: 'center',alignItems: 'center',cursor: 'pointer',boxShadow: '0px 4px 10px rgba(92, 184, 92, 0.2)'},
          bottomNav: {position: 'fixed',bottom: 0,left: 0,right: 0,height: '65px',backgroundColor: '#fff',borderTop: '1px solid #f0f0f0',display: 'flex',justifyContent: 'space-around',alignItems: 'center',zIndex: 10},
          navItem: {display: 'flex',flexDirection: 'column',alignItems: 'center',cursor: 'pointer'},
          navItemActive: {display: 'flex',flexDirection: 'column',alignItems: 'center',cursor: 'pointer'}
        };
        export default HomeScreen;