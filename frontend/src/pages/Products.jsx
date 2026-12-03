
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const selectedCategory = searchParams.get("category") || "All";

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        `${product.name} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, search, sortBy]);

  const changeCategory = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <main className="shop-page">
      <section className="shop-header">
        <span className="section-subtitle">OUR COLLECTION</span>
        <h1>Explore Our Products</h1>
        <p>Find your favorite products from our collection.</p>
      </section>

      <section className="shop-container">
        <div className="shop-toolbar">
          <div className="shop-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <div className="shop-sort">
            <SlidersHorizontal size={18} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default Sorting</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="shop-layout">
          <aside className="shop-sidebar">
            <h3>Categories</h3>

            <div className="shop-categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    selectedCategory === category ? "selected" : ""
                  }
                  onClick={() => changeCategory(category)}
                >
                  {category}
                  <span>
                    {category === "All"
                      ? products.length
                      : products.filter(
                          (p) => p.category === category
                        ).length}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div className="shop-results">
            <div className="shop-results-heading">
              <p>
                Showing <strong>{filteredProducts.length}</strong> products
              </p>
              {selectedCategory !== "All" && (
                <button
                  onClick={() => changeCategory("All")}
                  className="clear-filter"
                >
                  Clear Filter <X size={15} />
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-products">
                <Search size={38} />
                <h2>No products found</h2>
                <p>Try another search or select a different category.</p>
                <button
                  className="hero-btn"
                  onClick={() => {
                    setSearch("");
                    changeCategory("All");
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Products;
