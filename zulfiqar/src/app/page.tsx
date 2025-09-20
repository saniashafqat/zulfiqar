import React from 'react';

const HomePage = () => {
  return (
    <main>
      <h1>Welcome to our Fresh Vegetable Store</h1>
      <img src="/vegetable1.jpg" alt="Fresh Vegetables 1" style={{ width: '50%', maxWidth: 300 }} />
       <img src="/vegetable2.jpg" alt="Fresh Vegetables 2" style={{ width: '50%', maxWidth: 300, marginTop: 20 }} />
      <p>We provide daily fresh vegetables directly from farms to your home.</p>
    </main>
  );
};

export default HomePage;
