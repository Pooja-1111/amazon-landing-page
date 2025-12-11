import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <header>
      <div class="logo">
        <h2>Amazon</h2>
      </div>
      <div class="address">
        <p>Delivery address to <br/>Chennai</p>
      </div>
      <div class="search">
        <select>
          <option>All</option>
        </select>
        <input type="text" placeholder="Search Amazon.in"></input>
        <button>Search</button>
      </div>
      <div class="action">
        <p>Hello, Pooja</p>
        <p>Return & Order</p>
        <p>Cart</p>
      </div>
    </header>
    
    <nav className="navbar">
      <div className="nav-left">
        <span className="nav">☰</span>
        <p>All</p>
      </div>
      <div className="main">
        <ul className="nav-links">
          <li>Fresh</li>
          <li>Best sellers</li>
          <li>Mobiles</li>
          <li>Today's Deals</li>
          <li>Customer Services</li>
          <li>Electronics</li>
          <li>Home & Kitchen</li>
        </ul>
      </div>
    </nav>
    <section className="hs">
      <div className="hd">
        <h2>Smartphone staring $6,000</h2>
        <p>Explore top deals amd latest smartphones</p>
        <button className="hb">Shop now</button>
      </div>
    </section>
    <section className="cs">
      <div className="container">
        <h3 className="title">Shop by category</h3>
        <div className="cg">
          <article className="cc">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFWYKGh7XS7mLvN-979p7Sxx3qBZvCGOqMzw&s" alt="smartphones"/>
            <p>Smartphones</p>
          </article>
          <article className="cc">
            <img src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mba13-skyblue-select-202503?wid=892&hei=820&fmt=jpeg&qlt=90&.v=M2RyY09CWXlTQUp1KzEveHR6VXNxcTQ1bzN1SitYTU83Mm9wbk1xa1lWN2h4SGtCQ2R3aStVaDRhL2VUV1NjdkJkRlpCNVhYU3AwTldRQldlSnpRa0lIV0Fmdk9rUlVsZ3hnNXZ3K3lEVlk" alt="Laptop"/>
            <p>Laptop</p>
          </article>
          <article className="cc">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbiS7sTLimpfG8TfMknAqQnRwDSJiEID4T4A&s" alt="Tablet"/>
            <p>Tablet</p>
          </article>
          <article className="cc">
            <img src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-select-202409-starlight_FV1_FMT_WHH?wid=752&hei=636&fmt=jpeg&qlt=90&.v=azQxRkVJKzd6V3J0aGNqWFhLMzBmdWd1NjlYUXFPTDZEK2xySGJScW1PSytTaXp0Y05FRjRISnRwR3l5VGs0Q3hlNzZ3SWpkT0t3aXZ0SHJqc3NzQnRlVUN5anBMYXArdTZxQXVZNFlaRkZBb011azFqSVlObURDVzdCOUVoMkhmbW94YnYxc1YvNXZ4emJGL0IxNFp3" alt="Headphone"/>
            <p>Headphone</p>
          </article>
        </div>
      </div>
    </section>
    </div>
  )
}

export default App