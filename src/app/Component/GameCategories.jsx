// components/GameCategories.jsx
const categories = [
  {
    title: "Sports",
    description: "Football, cricket, basketball and more live & pre-match.",
  },
  {
    title: "Live Casino",
    description: "Real-time tables with cards, roulette and game shows.",
  },
  {
    title: "Slots",
    description: "Spin hundreds of themed slots with bonus features.",
  },
  {
    title: "Esports",
    description: "Bet on CS:GO, Valorant, Dota 2 and more.",
  },
];

export default function GameCategories() {
  return (
    <section className="section">
      <h2 className="section-title">Top Categories</h2>
      <div className="cards-grid">
        {categories.map((cat) => (
          <div key={cat.title} className="card">
            <h3>{cat.title}</h3>
            <p>{cat.description}</p>
            <button className="btn btn-small">Enter</button>
          </div>
        ))}
      </div>
    </section>
  );
}
