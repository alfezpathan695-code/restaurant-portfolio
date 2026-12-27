import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';

export default function Menu() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    async function loadMenu() {
      try {
        const url = import.meta.env.VITE_STATIC_PREVIEW === 'true'
          ? `${import.meta.env.BASE_URL}menu.json`
          : '/api/menu';
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Could not load the menu.');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid menu response.');
        setItems(data);
      } catch (err) {
        if (err.name !== 'AbortError') setError('Menu unavailable right now. Please try again later.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadMenu();
    return () => controller.abort();
  }, []);

  return (
    <section className="section menu-section" id="menu">
      <Reveal className="section-heading heading-split">
        <div><p className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</p><h2>Made to be <em>remembered.</em></h2></div>
        <p>Thoughtful ingredients, familiar flavours, and a little unexpected magic on every plate.</p>
      </Reveal>
      {loading && <p className="feedback" role="status">Loading our favourites...</p>}
      {error && <p className="feedback error" role="alert">{error}</p>}
      {!loading && !error && items.length === 0 && <p className="feedback">Our menu is being refreshed. Please check back soon.</p>}
      <div className="menu-grid">
        {items.map((item, index) => (
          <Reveal as="article" className="dish-card" key={item.id} delay={index * 120}>
            <div className="dish-image"><img src={item.image} alt={item.name} loading="lazy" /><span>{item.category}</span></div>
            <div className="dish-content"><div className="dish-title"><h3>{item.name}</h3><strong>${item.price.toFixed(2)}</strong></div><p>{item.description}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
