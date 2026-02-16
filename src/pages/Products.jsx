import React, { useEffect, useState } from "react";
import "./Products.css";
import uf from "../assets/uy.png";
import houseImage from "../assets/house.png";

const Product = () => {
  const [uylar, setUylar] = useState([]);
  const [xonalar, setXonalar] = useState({});

  // API dan data olish
  useEffect(() => {
    fetch("https://698c128c21a248a27360636a.mockapi.io/house")
      .then((res) => res.json())
      .then((data) => {
        const faqat9ta = data.slice(0, 9);
        setUylar(faqat9ta);

        const xonaBoshlanish = {};
        faqat9ta.forEach((item) => {
          xonaBoshlanish[item.id] = item.rooms;
        });

        setXonalar(xonaBoshlanish);
      })
      .catch((err) => console.error(err));
  }, []);

  // xona qo‘shish
  const xonaQosh = (id) => {
    setXonalar({ ...xonalar, [id]: xonalar[id] + 1 });
  };

  // reset
  const xonaReset = (id) => {
    setXonalar({ ...xonalar, [id]: 0 });
  };

  return (
    <div>
      {/* Header */}
      <header className="product-bosh">
        <img src={uf} className="product-logo" alt="logo" />
      </header>

      {/* Asosiy section */}
      <section className="product-bolim">
        {/* 1 */}
        <h2 className="product-sarlavha">The Best Cities</h2>

        <div className="product-grid">
          {uylar.slice(0, 3).map((uy) => (
            <div className="product-card" key={uy.id}>
              <img src={houseImage} alt="house" className="product-card-img" />

              <div className="product-card-info">
                <h3 className="product-location">{uy.location}</h3>

                <p className="product-detail">
                  {xonalar[uy.id]} Rooms • {uy.size} sq ft
                </p>

                <div className="product-btn-box">
                  <button
                    className="psfdsdsszxhsxbshx"
                    onClick={() => xonaQosh(uy.id)}
                  >
                    Add Room
                  </button>

                  <button
                    className="product-btnreset-btn"
                    onClick={() => xonaReset(uy.id)}
                  >
                    Reset
                  </button>
                </div>

                <h4 className="product-price">${uy.price}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* 2 */}
        <h2 className="product-subtitle">California Houses</h2>

        <div className="product-grid">
          {uylar.slice(3, 6).map((uy) => (
            <div className="product-card" key={uy.id}>
              <img src={houseImage} alt="house" className="product-card-img" />

              <div className="product-card-info">
                <h3 className="product-location">{uy.location}</h3>

                <p className="product-detail">
                  {xonalar[uy.id]} Rooms • {uy.size} sq ft
                </p>

                <div className="product-btn-box">
                  <button
                    className="fdfdffssd"
                    onClick={() => xonaQosh(uy.id)}
                  >
                    Add Room
                  </button>

                  <button
                    className="bosilka"
                    onClick={() => xonaReset(uy.id)}
                  >
                    Reset
                  </button>
                </div>

                <h4 className="product-price">${uy.price}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* 3 */}
        <h2 className="product-subtitle">Miami Houses</h2>

        <div className="product-grid">
          {uylar.slice(6, 9).map((uy) => (
            <div className="product-card" key={uy.id}>
              <img src={houseImage} alt="house" className="product-card-img" />

              <div className="product-card-info">
                <h3 className="product-location">{uy.location}</h3>

                <p className="product-detail">
                  {xonalar[uy.id]} Rooms • {uy.size} sq ft
                </p>

                <div className="product-btn-box">
                  <button
                    className="non"
                    onClick={() => xonaQosh(uy.id)}
                  >
                    Add Room
                  </button>

                  <button
                    className="sdssdjdsds"
                    onClick={() => xonaReset(uy.id)}
                  >
                    Reset
                  </button>
                </div>

                <h4 className="product-price">${uy.price}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Product;

