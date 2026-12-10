'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

/* =========================================================
   ORIGINAL MENU DATA
   30 ITEMS × 4 CATEGORIES = 120 ITEMS
========================================================= */

const GENERATE_ITEMS = () => {
  const categories = [
    {
      name: 'Main courses',
      tags: [
        '🌾 Gluten Free',
        '⭐ Bestseller',
        '🔥 Chef Special',
        '🥗 Healthy',
        '🥩 Premium',
      ],
      basePrice: 18,
      prefix: [
        'Appetizer Platter',
        'Bruschetta Trio',
        'Vegetable Cream Soup',
        'Mushroom Chowder',
        'Grilled Salmon',
        'Ribeye Steak',
        'Alfredo Fettuccine',
        'Chicken Caesar Salad',
        'Pan-Seared Duck',
        'Risotto Milanese',
        'Beef Tenderloin',
        'Pork Tenderloin',
        'Seafood Paella',
        'Gourmet Burger',
        'Lamb Chops',
      ],
      imgs: [
        'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=400&auto=format&fit=crop',
      ],
    },

    {
      name: 'Pizza',
      tags: [
        '⭐ Bestseller',
        '🔥 Spicy',
        '🧀 Cheese Lover',
        '🍖 Smoky Flavor',
        '🌱 Vegetarian',
      ],
      basePrice: 15,
      prefix: [
        'Margherita Classica',
        'Pepperoni Supreme',
        'Quattro Formaggi',
        'BBQ Chicken Pizza',
        'Truffle Mushroom',
        'Veggie Delight',
        'Prosciutto e Funghi',
        'Hawaiian Tropical',
        'Calzone Meatballs',
        'Spicy Diavola',
        'Caprese Crust',
        'Bufala Mozzarella',
        'Four Seasons',
        'Salami Special',
        'Garlic White Pizza',
      ],
      imgs: [
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=400&auto=format&fit=crop',
      ],
    },

    {
      name: 'Desserts',
      tags: [
        '⭐ Bestseller',
        '🍫 Warm & Melted',
        '🍓 Berry Topping',
        '🍨 Cold Choice',
        '🍎 Homemade',
      ],
      basePrice: 7,
      prefix: [
        'Italian Tiramisu',
        'Chocolate Lava Cake',
        'New York Cheesecake',
        'Berry Pancake Stack',
        'Artisanal Gelato',
        'Apple Cinnamon Pie',
        'French Macarons Box',
        'Chocolate Brownie',
        'Creme Brulee',
        'Panna Cotta',
        'Lemon Tart',
        'Fruit Pavlova',
        'Churros & Dip',
        'Eclair Vanilla',
        'Baklava Deluxe',
      ],
      imgs: [
        'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1560008581-09826d1de69e?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?q=80&w=400&auto=format&fit=crop',
      ],
    },

    {
      name: 'Drinks',
      tags: [
        '🍓 Refreshing',
        '☕ Cold Brew',
        '🍊 Organic',
        '🍋 Chilled',
        '🥭 Fresh Fruit',
      ],
      basePrice: 4,
      prefix: [
        'Fresh Strawberry Mojito',
        'Caramel Macchiato',
        'Fresh Orange Juice',
        'Lemon Iced Tea',
        'Mango Smoothie',
        'Sparkling Lemonade',
        'Espresso Dark Roast',
        'Matcha Green Tea',
        'Berry Lemonade',
        'Iced Americano',
        'Passionfruit Soda',
        'Peach Iced Tea',
        'Cold Brew Coffee',
        'Coconut Water',
        'Pina Colada Mocktail',
      ],
      imgs: [
        'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1546173159-315724a31696?q=80&w=400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=400&auto=format&fit=crop',
      ],
    },
  ];

  let items = [];
  let idCounter = 1;

  categories.forEach((cat) => {
    for (let i = 1; i <= 30; i++) {
      const nameIndex = (i - 1) % cat.prefix.length;

      const variation =
        i > cat.prefix.length
          ? ` Vol. ${Math.ceil(i / cat.prefix.length)}`
          : '';

      const name =
        `${cat.prefix[nameIndex]}${variation}`;

      const tag =
        cat.tags[(i - 1) % cat.tags.length];

      const img =
        cat.imgs[(i - 1) % cat.imgs.length];

      const price = Number(
        (cat.basePrice + (i % 7) * 1.5).toFixed(2)
      );

      items.push({
        id: `generated-${idCounter++}`,
        name,
        tag,
        price,
        category: cat.name,
        img,
      });
    }
  });

  return items;
};

const ORIGINAL_MENU = GENERATE_ITEMS();

/* =========================================================
   MENU PAGE
========================================================= */

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] =
    useState('Main courses');

  const [menuItems, setMenuItems] =
    useState(ORIGINAL_MENU);

  const [cart, setCart] = useState([]);

  const [address, setAddress] =
    useState('123 Bistro St, Cityville');

  const [showAddressModal, setShowAddressModal] =
    useState(false);

  const [showAccountModal, setShowAccountModal] =
    useState(false);

  const [showCouponInput, setShowCouponInput] =
    useState(false);

  const [couponCode, setCouponCode] =
    useState('');

  const [discount, setDiscount] =
    useState(0);

  const [couponMessage, setCouponMessage] =
    useState('');

  const [showCheckoutModal, setShowCheckoutModal] =
    useState(false);

  const [orderType, setOrderType] =
    useState('Delivery');

  const [isSubmittingOrder, setIsSubmittingOrder] =
    useState(false);

  const [checkoutError, setCheckoutError] =
    useState('');

  /* =======================================================
     LOAD MONGODB MENU
     
     IMPORTANT:
     We KEEP the original 120 items.
     MongoDB items are ADDED to them.
  ======================================================= */

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/foods`
        );

        if (!response.ok) {
          return;
        }

        const result = await response.json();

        if (
          !result.success ||
          !Array.isArray(result.data)
        ) {
          return;
        }

        const apiItems = result.data.map((food) => ({
          id: food._id,
          name: food.name,
          tag: food.isBestseller
            ? '⭐ Bestseller'
            : food.category,
          price: Number(food.price),
          category: food.category,
          img:
            food.image ||
            'https://via.placeholder.com/300',
        }));

        setMenuItems((currentItems) => {
          const existingNames = new Set(
            currentItems.map((item) =>
              item.name.toLowerCase()
            )
          );

          const newItems = apiItems.filter(
            (item) =>
              !existingNames.has(
                item.name.toLowerCase()
              )
          );

          return [
            ...currentItems,
            ...newItems,
          ];
        });
      } catch (error) {
        console.log(
          'Using original menu:',
          error.message
        );
      }
    };

    loadMenu();
  }, []);

  /* =======================================================
     CART
  ======================================================= */

  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (i) => i.id === item.id
      );

      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id
            ? {
                ...i,
                qty: i.qty + 1,
              }
            : i
        );
      }

      return [
        ...prevCart,
        {
          ...item,
          qty: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty =
              item.qty + delta;

            return newQty > 0
              ? {
                  ...item,
                  qty: newQty,
                }
              : null;
          }

          return item;
        })
        .filter(Boolean)
    );
  };

  /* =======================================================
     PLACE ORDER
  ======================================================= */

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      return;
    }

    setIsSubmittingOrder(true);
    setCheckoutError('');

    try {
      const response = await fetch(
        `${API_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            orderNumber:
              `ORD-${Date.now()}`,

            tableNo:
              orderType === 'Delivery'
                ? address
                : orderType,

            items: cart.map((item) => ({
              name: item.name,
              quantity: item.qty,
              price: item.price,
            })),

            subtotal:
              Number(
                rawSubtotal.toFixed(2)
              ),

            tax: 0,

            total:
              Number(
                finalTotal.toFixed(2)
              ),

            status: 'Order Line',

            paymentMethod: 'Cash',
          }),
        }
      );

      const result =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            'Unable to place order'
        );
      }

      setShowCheckoutModal(true);
    } catch (error) {
      setCheckoutError(
        `${error.message}. Please start the backend and try again.`
      );
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  /* =======================================================
     COUPON
  ======================================================= */

  const handleApplyCoupon = (e) => {
    e.preventDefault();

    const code =
      couponCode.trim().toUpperCase();

    if (code === 'SAVE10') {
      setDiscount(0.1);
      setCouponMessage(
        '✅ 10% discount applied!'
      );
    } else if (code === 'BISTRO20') {
      setDiscount(0.2);
      setCouponMessage(
        '🎉 20% discount applied!'
      );
    } else {
      setDiscount(0);
      setCouponMessage(
        '❌ Invalid coupon code'
      );
    }
  };

  /* =======================================================
     CALCULATIONS
  ======================================================= */

  const rawSubtotal =
    cart.reduce(
      (total, item) =>
        total +
        item.price * item.qty,
      0
    );

  const discountAmount =
    rawSubtotal * discount;

  const finalTotal =
    Math.max(
      0,
      rawSubtotal -
        discountAmount
    );

  /* =======================================================
     CATEGORY FILTER
  ======================================================= */

  const categories = [
    'Main courses',
    'Pizza',
    'Desserts',
    'Drinks',
  ];

  const filteredItems =
    menuItems.filter(
      (item) =>
        item.category ===
        selectedCategory
    );

  /* =======================================================
     UI
  ======================================================= */

  return (
    <div
      style={{
        backgroundColor:
          '#fcfcfc',
        minHeight: '100vh',
        fontFamily:
          "'Inter', sans-serif",
        color: '#2c2c2c',
      }}
    >

      {/* NAVBAR */}

      <header
        style={{
          backgroundColor:
            '#e25822',
          padding:
            '16px 8%',
          display: 'flex',
          justifyContent:
            'space-between',
          alignItems: 'center',
          color: '#fff',
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration:
              'none',
            color: '#fff',
            display: 'flex',
            alignItems:
              'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontSize: '24px',
            }}
          >
            🏛️
          </span>

          <h2
            style={{
              fontSize:
                '1.6rem',
              margin: 0,
              fontWeight: 800,
              letterSpacing:
                '1px',
            }}
          >
            BISTRO
          </h2>
        </Link>

        <nav
          style={{
            display: 'flex',
            gap: '28px',
            alignItems:
              'center',
            fontSize: '14px',
          }}
        >
          <Link
            href="/"
            style={navLink}
          >
            Home
          </Link>

          <Link
            href="/aboutUs"
            style={navLink}
          >
            About us
          </Link>

          <Link
            href="/contact"
            style={navLink}
          >
            Contact
          </Link>

          <Link
            href="/menu"
            style={{
              backgroundColor:
                '#f7931e',
              color: '#fff',
              textDecoration:
                'none',
              padding:
                '8px 20px',
              borderRadius:
                '20px',
              fontWeight: 600,
            }}
          >
            Order online
          </Link>

          <button
            onClick={() =>
              setShowAccountModal(
                true
              )
            }
            style={{
              background:
                'none',
              border: 'none',
              cursor:
                'pointer',
              fontSize:
                '20px',
            }}
          >
            👤
          </button>
        </nav>
      </header>

      {/* HERO */}

      <section
        style={{
          backgroundColor:
            '#e25822',
          textAlign:
            'center',
          padding:
            '40px 20px 70px',
          color: '#fff',
        }}
      >
        <h1
          style={{
            fontSize:
              '3.5rem',
            fontWeight: 700,
            margin: 0,
            fontFamily:
              'serif',
          }}
        >
          Our menu
        </h1>
      </section>

      {/* MAIN */}

      <div
        style={{
          maxWidth:
            '1200px',
          margin:
            '-30px auto 60px',
          padding:
            '0 20px',
          display: 'flex',
          gap: '30px',
        }}
      >

        {/* LEFT */}

        <div
          style={{
            flex: 1,
          }}
        >

          {/* CATEGORY BUTTONS */}

          <div
            style={{
              display:
                'flex',
              gap: '12px',
              marginBottom:
                '20px',
              backgroundColor:
                '#fff',
              padding:
                '12px 20px',
              borderRadius:
                '30px',
              boxShadow:
                '0 4px 15px rgba(0,0,0,0.04)',
            }}
          >
            {categories.map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    setSelectedCategory(
                      cat
                    )
                  }
                  style={{
                    backgroundColor:
                      selectedCategory ===
                      cat
                        ? '#e25822'
                        : '#f5f5f5',
                    color:
                      selectedCategory ===
                      cat
                        ? '#fff'
                        : '#666',
                    border: 'none',
                    padding:
                      '10px 22px',
                    borderRadius:
                      '20px',
                    fontSize:
                      '13px',
                    fontWeight: 600,
                    cursor:
                      'pointer',
                  }}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* MENU GRID */}

          <div
            style={{
              display:
                'grid',
              gridTemplateColumns:
                'repeat(2, 1fr)',
              gap: '24px',
            }}
          >
            {filteredItems.map(
              (item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor:
                      '#fff',
                    borderRadius:
                      '18px',
                    overflow:
                      'hidden',
                    boxShadow:
                      '0 4px 20px rgba(0,0,0,0.05)',
                    textAlign:
                      'center',
                    paddingBottom:
                      '20px',
                  }}
                >
                  <img
                    src={
                      item.img
                    }
                    alt={
                      item.name
                    }
                    style={{
                      width:
                        '100%',
                      height:
                        '180px',
                      objectFit:
                        'cover',
                    }}
                  />

                  <div
                    style={{
                      padding:
                        '16px 16px 0',
                    }}
                  >
                    <h3
                      style={{
                        fontSize:
                          '15px',
                        fontWeight:
                          700,
                        margin:
                          '0 0 8px',
                      }}
                    >
                      {item.name}
                    </h3>

                    <span
                      style={{
                        fontSize:
                          '11px',
                        color:
                          '#888',
                        backgroundColor:
                          '#f9f9f9',
                        padding:
                          '4px 10px',
                        borderRadius:
                          '12px',
                        display:
                          'inline-block',
                        marginBottom:
                          '12px',
                      }}
                    >
                      {item.tag}
                    </span>

                    <div
                      style={{
                        fontSize:
                          '16px',
                        fontWeight:
                          800,
                        marginBottom:
                          '16px',
                      }}
                    >
                      ₹
                      {Number(
                        item.price
                      ).toFixed(
                        2
                      )}
                    </div>

                    <button
                      onClick={() =>
                        handleAddToCart(
                          item
                        )
                      }
                      style={{
                        backgroundColor:
                          '#e25822',
                        color:
                          '#fff',
                        border:
                          'none',
                        width:
                          '80%',
                        padding:
                          '10px 0',
                        borderRadius:
                          '20px',
                        fontWeight:
                          700,
                        cursor:
                          'pointer',
                      }}
                    >
                      Order now
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}

        <aside
          style={{
            width:
              '320px',
            display:
              'flex',
            flexDirection:
              'column',
            gap:
              '20px',
            position:
              'sticky',
            top:
              '20px',
            height:
              'fit-content',
          }}
        >

          {/* BISTRO */}

          <div
            style={{
              backgroundColor:
                '#fff',
              borderRadius:
                '18px',
              padding:
                '18px',
              boxShadow:
                '0 4px 15px rgba(0,0,0,0.04)',
            }}
          >
            <div
              style={{
                display:
                  'flex',
                justifyContent:
                  'space-between',
                alignItems:
                  'center',
              }}
            >
              <h3
                style={{
                  margin: 0,
                }}
              >
                Bistro
              </h3>

              <button
                onClick={() =>
                  setShowAccountModal(
                    true
                  )
                }
                style={{
                  background:
                    'none',
                  border:
                    'none',
                  color:
                    '#888',
                  cursor:
                    'pointer',
                }}
              >
                Account ▾
              </button>
            </div>

            <div
              style={{
                marginTop:
                  '10px',
                color:
                  '#2e7d32',
                fontWeight:
                  600,
                fontSize:
                  '12px',
              }}
            >
              ● Open now
            </div>
          </div>

          {/* DELIVERY */}

          <div
            style={{
              backgroundColor:
                '#fff',
              borderRadius:
                '18px',
              padding:
                '16px',
            }}
          >
            <select
              value={
                orderType
              }
              onChange={(e) =>
                setOrderType(
                  e.target
                    .value
                )
              }
              style={{
                width:
                  '100%',
                padding:
                  '10px',
                border:
                  '1px solid #eee',
                borderRadius:
                  '8px',
              }}
            >
              <option value="Delivery">
                🚗 Delivery
              </option>

              <option value="Pickup">
                🛍️ Pickup
              </option>
            </select>

            <div
              onClick={() =>
                setShowAddressModal(
                  true
                )
              }
              style={{
                marginTop:
                  '12px',
                color:
                  '#e25822',
                cursor:
                  'pointer',
                fontSize:
                  '12px',
              }}
            >
              📍 {address}
            </div>
          </div>

          {/* CART */}

          <div
            style={{
              backgroundColor:
                '#fff',
              borderRadius:
                '18px',
              padding:
                '20px',
            }}
          >
            <h3
              style={{
                marginTop:
                  0,
              }}
            >
              Your order
            </h3>

            {cart.length === 0 ? (
              <div
                style={{
                  textAlign:
                    'center',
                  padding:
                    '20px 0',
                }}
              >
                <div
                  style={{
                    fontSize:
                      '40px',
                  }}
                >
                  🛒
                </div>

                <p
                  style={{
                    color:
                      '#999',
                    fontSize:
                      '12px',
                  }}
                >
                  Cart is empty.
                  Add menu
                  items.
                </p>
              </div>
            ) : (
              <div
                style={{
                  maxHeight:
                    '220px',
                  overflowY:
                    'auto',
                }}
              >
                {cart.map(
                  (item) => (
                    <div
                      key={
                        item.id
                      }
                      style={{
                        display:
                          'flex',
                        justifyContent:
                          'space-between',
                        alignItems:
                          'center',
                        padding:
                          '8px 0',
                        borderBottom:
                          '1px solid #eee',
                      }}
                    >
                      <div
                        style={{
                          flex: 1,
                        }}
                      >
                        <div
                          style={{
                            fontWeight:
                              600,
                            fontSize:
                              '12px',
                          }}
                        >
                          {
                            item.name
                          }
                        </div>

                        <div
                          style={{
                            color:
                              '#e25822',
                            fontWeight:
                              700,
                          }}
                        >
                          ₹
                          {(
                            item.price *
                            item.qty
                          ).toFixed(
                            2
                          )}
                        </div>
                      </div>

                      <div
                        style={{
                          display:
                            'flex',
                          alignItems:
                            'center',
                          gap:
                            '6px',
                        }}
                      >
                        <button
                          onClick={() =>
                            handleUpdateQty(
                              item.id,
                              -1
                            )
                          }
                          style={
                            qtyButton
                          }
                        >
                          -
                        </button>

                        <span>
                          {
                            item.qty
                          }
                        </span>

                        <button
                          onClick={() =>
                            handleUpdateQty(
                              item.id,
                              1
                            )
                          }
                          style={
                            qtyButton
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            {/* TOTAL */}

            {cart.length > 0 && (
              <div
                style={{
                  borderTop:
                    '1px solid #eee',
                  marginTop:
                    '12px',
                  paddingTop:
                    '12px',
                }}
              >
                <div
                  style={
                    totalRow
                  }
                >
                  <span>
                    Subtotal:
                  </span>

                  <span>
                    ₹
                    {rawSubtotal.toFixed(
                      2
                    )}
                  </span>
                </div>

                {discount >
                  0 && (
                  <div
                    style={{
                      ...totalRow,
                      color:
                        '#2e7d32',
                    }}
                  >
                    <span>
                      Discount:
                    </span>

                    <span>
                      -₹
                      {discountAmount.toFixed(
                        2
                      )}
                    </span>
                  </div>
                )}

                <div
                  style={{
                    ...totalRow,
                    fontWeight:
                      800,
                    fontSize:
                      '16px',
                    marginTop:
                      '8px',
                  }}
                >
                  <span>
                    Total:
                  </span>

                  <span
                    style={{
                      color:
                        '#e25822',
                    }}
                  >
                    ₹
                    {finalTotal.toFixed(
                      2
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* CHECKOUT */}

            <button
              disabled={
                cart.length === 0
              }
              onClick={
                handlePlaceOrder
              }
              style={{
                marginTop:
                  '16px',
                width:
                  '100%',
                padding:
                  '12px',
                border:
                  'none',
                borderRadius:
                  '22px',
                backgroundColor:
                  cart.length >
                  0
                    ? '#e25822'
                    : '#ccc',
                color:
                  '#fff',
                fontWeight:
                  700,
                cursor:
                  cart.length >
                  0
                    ? 'pointer'
                    : 'not-allowed',
              }}
            >
              {isSubmittingOrder
                ? 'Placing order...'
                : 'Go to checkout ›'}
            </button>

            {checkoutError && (
              <p
                style={{
                  color:
                    '#d32f2f',
                  fontSize:
                    '11px',
                }}
              >
                {
                  checkoutError
                }
              </p>
            )}

            {/* COUPON */}

            <div
              style={{
                textAlign:
                  'center',
                marginTop:
                  '14px',
              }}
            >
              <button
                onClick={() =>
                  setShowCouponInput(
                    !showCouponInput
                  )
                }
                style={{
                  background:
                    'none',
                  border:
                    'none',
                  textDecoration:
                    'underline',
                  cursor:
                    'pointer',
                  color:
                    '#666',
                }}
              >
                I have a coupon
              </button>

              {showCouponInput && (
                <form
                  onSubmit={
                    handleApplyCoupon
                  }
                  style={{
                    display:
                      'flex',
                    gap:
                      '5px',
                    marginTop:
                      '10px',
                  }}
                >
                  <input
                    value={
                      couponCode
                    }
                    onChange={(
                      e
                    ) =>
                      setCouponCode(
                        e.target
                          .value
                      )
                    }
                    placeholder="SAVE10"
                    style={{
                      flex:
                        1,
                      padding:
                        '7px',
                      border:
                        '1px solid #ddd',
                      borderRadius:
                        '10px',
                    }}
                  />

                  <button
                    type="submit"
                    style={{
                      background:
                        '#e25822',
                      color:
                        '#fff',
                      border:
                        'none',
                      borderRadius:
                        '10px',
                      padding:
                        '7px 12px',
                    }}
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponMessage && (
                <p
                  style={{
                    fontSize:
                      '11px',
                    color:
                      discount >
                      0
                        ? '#2e7d32'
                        : '#d32f2f',
                  }}
                >
                  {
                    couponMessage
                  }
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* ADDRESS MODAL */}

      {showAddressModal && (
        <div
          style={
            modalOverlay
          }
        >
          <div
            style={
              modalBox
            }
          >
            <h3>
              Enter Delivery
              Address
            </h3>

            <input
              value={address}
              onChange={(e) =>
                setAddress(
                  e.target.value
                )
              }
              style={{
                width:
                  '100%',
                boxSizing:
                  'border-box',
                padding:
                  '10px',
                border:
                  '1px solid #ddd',
                borderRadius:
                  '8px',
                marginBottom:
                  '12px',
              }}
            />

            <button
              onClick={() =>
                setShowAddressModal(
                  false
                )
              }
              style={
                orangeButton
              }
            >
              Save Address
            </button>
          </div>
        </div>
      )}

      {/* ACCOUNT MODAL */}

      {showAccountModal && (
        <div
          style={
            modalOverlay
          }
        >
          <div
            style={
              modalBox
            }
          >
            <h3>
              User Account
            </h3>

            <p
              style={{
                color:
                  '#666',
                fontSize:
                  '13px',
              }}
            >
              Logged in as:
              <br />
              <strong>
                guest@yourbistro.com
              </strong>
            </p>

            <button
              onClick={() => {
                alert(
                  'Logged out successfully'
                );
                setShowAccountModal(
                  false
                );
              }}
              style={{
                ...orangeButton,
                background:
                  '#d32f2f',
              }}
            >
              Log Out
            </button>

            <button
              onClick={() =>
                setShowAccountModal(
                  false
                )
              }
              style={{
                background:
                  'none',
                border:
                  'none',
                marginTop:
                  '10px',
                cursor:
                  'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}

      {showCheckoutModal && (
        <div
          style={
            modalOverlay
          }
        >
          <div
            style={
              modalBox
            }
          >
            <div
              style={{
                fontSize:
                  '45px',
              }}
            >
              🎉
            </div>

            <h2>
              Order Placed!
            </h2>

            <p
              style={{
                color:
                  '#666',
                fontSize:
                  '13px',
              }}
            >
              Thank you for
              ordering via{' '}
              <strong>
                {orderType}
              </strong>
              .
            </p>

            <div
              style={{
                background:
                  '#f7f7f7',
                padding:
                  '12px',
                borderRadius:
                  '10px',
              }}
            >
              <div>
                <strong>
                  Items:
                </strong>{' '}
                {cart.reduce(
                  (total, item) =>
                    total +
                    item.qty,
                  0
                )}
              </div>

              <div>
                <strong>
                  Total:
                </strong>{' '}
                ₹
                {finalTotal.toFixed(
                  2
                )}
              </div>
            </div>

            <button
              onClick={() => {
                setCart([]);
                setShowCheckoutModal(
                  false
                );
                setCheckoutError(
                  ''
                );
                setDiscount(0);
                setCouponCode(
                  ''
                );
                setCouponMessage(
                  ''
                );
              }}
              style={
                orangeButton
              }
            >
              Back to Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   STYLES
========================================================= */

const navLink = {
  textDecoration: 'none',
  color: '#fff',
};

const qtyButton = {
  border: 'none',
  background: '#f0f0f0',
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const totalRow = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '13px',
  marginBottom: '5px',
};

const modalOverlay = {
  position: 'fixed',
  inset: 0,
  backgroundColor:
    'rgba(0,0,0,0.55)',
  display: 'flex',
  justifyContent:
    'center',
  alignItems:
    'center',
  zIndex: 1000,
};

const modalBox = {
  backgroundColor: '#fff',
  padding: '28px',
  borderRadius: '18px',
  width: '340px',
  maxWidth: '90%',
  textAlign: 'center',
};

const orangeButton = {
  width: '100%',
  padding: '12px',
  border: 'none',
  borderRadius: '22px',
  backgroundColor: '#e25822',
  color: '#fff',
  fontWeight: '700',
  cursor: 'pointer',
  marginTop: '10px',
};