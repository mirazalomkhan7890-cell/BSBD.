const products = [
  { id: 1, name: 'নমুনা পণ্য ১', price: 499 },
  { id: 2, name: 'নমুনা পণ্য ২', price: 799 },
  { id: 3, name: 'নমুনা পণ্য ৩', price: 350 },
]

export default function Home() {
  return (
    <main>
      <header className="top">BSBD Brand Shop Bangladesh</header>
      <section className="hero">
        <h1>গেমিং শপের নতুন ঠিকানা</h1>
        <p>Free Fire, PUBG আর আরও অনেক কিছু</p>
      </section>
      <section className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <b>৳{p.price}</b>
          </div>
        ))}
      </section>
    </main>
  )
}
