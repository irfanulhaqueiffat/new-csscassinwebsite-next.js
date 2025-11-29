// components/PromotionsSection.jsx
const promos = [
  {
    title: "Welcome Bonus 100%",
    text: "Get up to 10,000 credits on your first deposit (demo text).",
  },
  {
    title: "Weekly Cashback",
    text: "Receive a percentage of your net losses back every week.",
  },
  {
    title: "Accumulator Boost",
    text: "Boost your multi-bet winnings with extra percentages.",
  },
];

export default function PromotionsSection() {
  return (
    <section className="section">
      <h2 className="section-title">Promotions</h2>
      <div className="cards-grid promos-grid">
        {promos.map((promo) => (
          <div key={promo.title} className="card promo-card">
            <h3>{promo.title}</h3>
            <p>{promo.text}</p>
            <button className="btn btn-outline btn-small">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
