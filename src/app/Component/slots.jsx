'use client';
import React, { useState, useMemo } from "react";

const PROVIDERS = [
  "All",
  "JILI",
  "PG Soft",
  "Habanero",
  "Booongo",
  "SmartSoft",
  "Relax Gaming",
  "Red Tiger",
];

const MOCK_GAMES = [
  {
    id: 1,
    name: "Super Ace",
    provider: "JILI",
    tag: "HOT",
    img: "/images/slots/super-ace.png",
  },
  {
    id: 2,
    name: "Fortune Gems 500",
    provider: "JILI",
    tag: "NEW",
    img: "/images/slots/fortune-gems-500.png",
  },
  {
    id: 3,
    name: "Money Coming",
    provider: "JILI",
    tag: "HOT",
    img: "/images/slots/money-coming.png",
  },
  {
    id: 4,
    name: "Crazy777",
    provider: "JILI",
    tag: "HOT",
    img: "/images/slots/crazy777.png",
  },
  {
    id: 5,
    name: "Golden Empire",
    provider: "JILI",
    tag: "NEW",
    img: "/images/slots/golden-empire.png",
  },
  // ইচ্ছা মতো অনেকগুলো item add করো… 
];

// শুধু demo হিসেবে data বারবার repeat করলাম যাতে pagination দেখা যায়
const GAMES = Array.from({ length: 6 }, (_, i) =>
  MOCK_GAMES.map((g) => ({ ...g, id: `${g.id}-${i}` }))
).flat();

const PAGE_SIZE = 24;

const Slots = () => {
  const [activeProvider, setActiveProvider] = useState("JILI");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredGames = useMemo(() => {
    let list = GAMES;

    if (activeProvider !== "All") {
      list = list.filter((g) => g.provider === activeProvider);
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter((g) => g.name.toLowerCase().includes(q));
    }

    if (sortBy === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [activeProvider, searchTerm, sortBy]);

  const totalPages = Math.ceil(filteredGames.length / PAGE_SIZE) || 1;
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const currentGames = filteredGames.slice(startIndex, startIndex + PAGE_SIZE);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="slots-page">
      {/* top providers tabs */}
      <div className="slots-provider-bar">
        {PROVIDERS.map((p) => (
          <button
            key={p}
            className={
              "slots-provider-tab" + (p === activeProvider ? " active" : "")
            }
            onClick={() => {
              setActiveProvider(p);
              setCurrentPage(1);
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* filters row */}
      <div className="slots-filters">
        <div className="slots-filter-left">
          <label className="slots-label">
            Game search:
            <input
              type="text"
              className="slots-input"
              placeholder="Type game name…"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </label>
        </div>
        <div className="slots-filter-right">
          <label className="slots-label">
            Sort by:
            <select
              className="slots-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name-asc">Name A → Z</option>
              <option value="name-desc">Name Z → A</option>
            </select>
          </label>
        </div>
      </div>

      {/* grid */}
      <div className="slots-grid">
        {currentGames.map((game) => (
          <div key={game.id} className="slot-card">
            <div className="slot-card-image-wrapper">
              {/* image url গুলো তুমি নিজের project অনুযায়ী ঠিক করো */}
              <img
                src={game.img}
                alt={game.name}
                className="slot-card-image"
                onError={(e) => {
                  // fallback যদি image না থাকে
                  e.currentTarget.src =
                    "https://via.placeholder.com/150x150?text=Slot";
                }}
              />
              {game.tag && <span className="slot-tag">{game.tag}</span>}
            </div>
            <div className="slot-card-body">
              <div className="slot-name">{game.name}</div>
              <div className="slot-provider">{game.provider}</div>
              <button className="slot-play-btn">Play Now</button>
            </div>
          </div>
        ))}

        {currentGames.length === 0 && (
          <div className="slots-empty">No games found.</div>
        )}
      </div>

      {/* pagination */}
      <div className="slots-pagination">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => goToPage(currentPage - 1)}
        >
          ‹ Prev
        </button>

        {/* simple numeric pagination */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          // বেশি পেজ হলে condensed করতে পারো, আপাতত সব দেখাচ্ছি
          return (
            <button
              key={page}
              className={
                "page-number" + (page === currentPage ? " active" : "")
              }
              onClick={() => goToPage(page)}
            >
              {page}
            </button>
          );
        })}

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          Next ›
        </button>
      </div>
    </div>
  );
};

export default Slots;
