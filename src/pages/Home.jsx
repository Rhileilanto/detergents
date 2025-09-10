

import "../Styles/home.css";
import banner from "../images/pexels-shvetsa-5217899.jpg"; 

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <img src={banner} alt="Detergents Banner" className="hero-image" />
        <div className="hero-content">
          <h2>Say hello to a cleaner, fresher home 🧼</h2>
          <p>Quality detergents and cleaning products at affordable prices.</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
