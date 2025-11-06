"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import jackets from "../data/jackets";

const sorters = {
  "editor-score": {
    label: "Curated Picks",
    sorter: (a, b) =>
      b.rating * b.ratingCount - a.rating * a.ratingCount || a.price - b.price,
  },
  "price-low": {
    label: "Price: Low to High",
    sorter: (a, b) => a.price - b.price,
  },
  "price-high": {
    label: "Price: High to Low",
    sorter: (a, b) => b.price - a.price,
  },
  "rating-high": {
    label: "Top Rated",
    sorter: (a, b) => b.rating - a.rating,
  },
  "discount-high": {
    label: "Biggest Savings",
    sorter: (a, b) => b.discountPercent - a.discountPercent,
  },
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function uniqueValuesFromList(list, accessor) {
  return Array.from(new Set(list.flatMap(accessor))).sort();
}

export default function Page() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("all");
  const [warmth, setWarmth] = useState("all");
  const [usageTag, setUsageTag] = useState("all");
  const [sortKey, setSortKey] = useState("editor-score");

  const brands = useMemo(
    () => ["all", ...uniqueValuesFromList(jackets, (item) => [item.brand])],
    []
  );

  const warmthLevels = useMemo(
    () => ["all", ...uniqueValuesFromList(jackets, (item) => [item.warmthLevel])],
    []
  );

  const usageTags = useMemo(
    () => ["all", ...uniqueValuesFromList(jackets, (item) => item.bestFor)],
    []
  );

  const filteredJackets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return jackets
      .filter((jacket) => jacket.price <= 2000)
      .filter((jacket) => (brand === "all" ? true : jacket.brand === brand))
      .filter((jacket) =>
        warmth === "all" ? true : jacket.warmthLevel === warmth
      )
      .filter((jacket) =>
        usageTag === "all" ? true : jacket.bestFor.includes(usageTag)
      )
      .filter((jacket) =>
        query.length === 0
          ? true
          : [jacket.name, jacket.brand, jacket.claim, jacket.material]
              .join(" ")
              .toLowerCase()
              .includes(query)
      )
      .sort(sorters[sortKey].sorter);
  }, [brand, warmth, usageTag, search, sortKey]);

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">INSIDER PICK</p>
          <h1>Top Winter Jackets under ₹2000 on Myntra</h1>
          <p className="lede">
            Curated selection of high-rated jackets that balance warmth, style,
            and budget. Filter by commuting style, climate, or use-case to find
            the perfect layer without crossing ₹2000.
          </p>
          <div className="hero-actions">
            <a
              href="#curated-list"
              className="primary-button"
              aria-label="Jump to curated jackets list"
            >
              Explore Jackets
            </a>
            <a
              className="secondary-link"
              href="https://www.myntra.com/men-jackets"
              target="_blank"
              rel="noopener noreferrer"
            >
              Full Myntra Jackets →
            </a>
          </div>
          <dl className="quick-stats">
            <div>
              <dt>Average Rating</dt>
              <dd>4.3 ★</dd>
            </div>
            <div>
              <dt>Price Cap</dt>
              <dd>₹2000</dd>
            </div>
            <div>
              <dt>Sources</dt>
              <dd>Myntra Listings, User Reviews</dd>
            </div>
          </dl>
        </div>
        <div className="hero-card">
          <p className="hero-card-title">Editor’s Hot Pick</p>
          <h2>{jackets[0].name}</h2>
          <p className="hero-card-copy">{jackets[0].claim}</p>
          <ul>
            {jackets[0].highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <a
            href={jackets[0].productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button compact"
          >
            View on Myntra
          </a>
        </div>
      </section>

      <section className="filters" aria-label="Filters">
        <div className="filter-group">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            placeholder="Search by name, feature, fabric..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="filter-group">
          <label htmlFor="brand">Brand</label>
          <select
            id="brand"
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
          >
            {brands.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All Brands" : option}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="warmth">Warmth Level</label>
          <select
            id="warmth"
            value={warmth}
            onChange={(event) => setWarmth(event.target.value)}
          >
            {warmthLevels.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All Warmth Levels" : option}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="usage">Best For</label>
          <select
            id="usage"
            value={usageTag}
            onChange={(event) => setUsageTag(event.target.value)}
          >
            {usageTags.map((option) => (
              <option key={option} value={option}>
                {option === "all" ? "All Use Cases" : option}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="sort">Sort By</label>
          <select
            id="sort"
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value)}
          >
            {Object.entries(sorters).map(([key, option]) => (
              <option key={key} value={key}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section id="curated-list" className="grid">
        {filteredJackets.length === 0 ? (
          <div className="empty-state">
            <h3>No jackets matched your filters</h3>
            <p>
              Try resetting the filters or searching with broader keywords to
              explore more Myntra picks.
            </p>
            <button
              className="primary-button compact"
              onClick={() => {
                setSearch("");
                setBrand("all");
                setWarmth("all");
                setUsageTag("all");
                setSortKey("editor-score");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredJackets.map((jacket) => (
            <article key={jacket.id} className="card">
              <div className="image-wrap">
                <Image
                  src={jacket.image}
                  alt={`${jacket.name} by ${jacket.brand}`}
                  width={350}
                  height={420}
                  className="card-image"
                  style={{ width: "100%", height: "auto" }}
                  sizes="(max-width: 768px) 100vw, 340px"
                />
                <span className="badge">{jacket.claim}</span>
              </div>
              <div className="card-body">
                <header>
                  <div className="brand-line">
                    <span className="brand">{jacket.brand}</span>
                    <span className="rating">
                      {jacket.rating.toFixed(1)} ★
                      <span className="rating-count">
                        ({jacket.ratingCount.toLocaleString("en-IN")})
                      </span>
                    </span>
                  </div>
                  <h3>{jacket.name}</h3>
                  <p className="material">{jacket.material}</p>
                </header>
                <div className="price-line">
                  <span className="price">
                    {currencyFormatter.format(jacket.price)}
                  </span>
                  <span className="strike">
                    {currencyFormatter.format(jacket.originalPrice)}
                  </span>
                  <span className="discount">-{jacket.discountPercent}%</span>
                </div>
                <p className="warmth">Warmth: {jacket.warmthLevel}</p>
                <div className="tags">
                  {jacket.bestFor.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <ul className="highlights">
                  {jacket.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="sizes">
                  <span>Available Sizes:</span>
                  <div className="size-grid">
                    {jacket.sizes.map((size) => (
                      <span key={size}>{size}</span>
                    ))}
                  </div>
                </div>
              </div>
              <footer className="card-footer">
                <a
                  href={jacket.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button block"
                >
                  View on Myntra
                </a>
                <span className="care">Care: {jacket.care}</span>
              </footer>
            </article>
          ))
        )}
      </section>

      <section className="guide">
        <h2>How to choose the right winter jacket under ₹2000</h2>
        <div className="guide-grid">
          <div>
            <h3>1. Prioritize insulation type</h3>
            <p>
              Polyfill and fleece-lined jackets offer dependable warmth without
              pushing the price up. For very cold climates, choose quilted or
              puffer fits with wind-blocking shells.
            </p>
          </div>
          <div>
            <h3>2. Check for layered compatibility</h3>
            <p>
              If you plan to layer with hoodies or thermals, opt for regular fit
              jackets. Slim fits work best when paired with lightweight base
              layers.
            </p>
          </div>
          <div>
            <h3>3. Look for functional features</h3>
            <p>
              Adjustable hoods, storm flaps, and inner pockets add day-to-day
              utility. Reflective details are handy for early morning or late
              evening commutes.
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <p>
          Prices and availability checked against Myntra listings. Final price
          may vary based on ongoing offers. Always verify on the product page
          before checkout.
        </p>
      </footer>
    </main>
  );
}
