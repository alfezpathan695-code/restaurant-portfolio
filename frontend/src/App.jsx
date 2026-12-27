import Header from './components/Header.jsx';
import Menu from './components/Menu.jsx';
import { Contact, Reservation } from './components/Forms.jsx';
import Reveal from './components/Reveal.jsx';

const gallery = [
  ['https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop', 'Restaurant dining table'],
  ['https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop', 'Restaurant interior'],
  ['https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', 'A beautifully plated meal'],
  ['https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop', 'Cocktails'],
];

export default function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero-content"><p className="eyebrow"><span className="line"></span> A TASTE WORTH SHARING</p><h1>Good food.<br /><em>Great stories.</em></h1><p>Gather around the table for honest flavours, thoughtful details, and moments that linger long after the last bite.</p><div className="hero-actions"><a className="button button-primary" href="#reservation">Reserve your table <span>↗</span></a><a className="text-link" href="#menu">Explore the menu <span>→</span></a></div></div>
          <div className="hero-bottom"><span>EST. 2015 &nbsp; / &nbsp; MADE WITH HEART</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
        </section>
        <div className="experience-strip"><span>SEASONAL INGREDIENTS</span><b>✳</b><span>THOUGHTFULLY CRAFTED</span><b>✳</b><span>ALWAYS WELCOME</span><b>✳</b><span>GOOD FOOD, GOOD COMPANY</span></div>
        <section className="section about-section" id="about">
          <Reveal className="about-visual" direction="left"><img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=900&auto=format&fit=crop" alt="Chef preparing food in the kitchen" loading="lazy" /><div className="image-note"><strong>10+</strong><span>YEARS OF<br />GOOD TASTE</span></div></Reveal>
          <Reveal className="about-copy" direction="right"><p className="eyebrow">OUR STORY</p><h2>A place for<br /><em>the good things.</em></h2><p>What started as a little experiment in 2015 grew into a place where people come together over food they love.</p><p>At ZestyBites, we believe the best memories are made around a table. Fresh ingredients, warm hospitality, and a little creative flair make every visit something special.</p><a href="#reservation" className="underlined-link">GET TO KNOW US <span>↗</span></a></Reveal>
        </section>
        <Menu />
        <section className="specials-section" id="specials"><Reveal direction="left"><p className="eyebrow">SOMETHING SPECIAL</p><h2>The signature<br /><em>Wagyu burger.</em></h2><p>Premium aged Wagyu beef, melted cheddar, caramelized onions and our secret house sauce, all tucked into a toasted brioche bun.</p><a href="#reservation" className="button button-outline">Make an evening of it <span>↗</span></a></Reveal><span className="special-label">THE CHEF'S<br />SPECIAL ★</span></section>
        <section className="section events-section" id="events"><Reveal className="section-heading"><p className="eyebrow">MAKE IT A MOMENT</p><h2>More reasons to <em>gather.</em></h2><p>There's always something worth celebrating.</p></Reveal><div className="events-grid"><Reveal as="article" direction="left"><span>01 / CELEBRATE</span><h3>Private parties</h3><p>From birthdays to corporate dinners, let us make your next gathering one to remember.</p><a href="#contact">PLAN YOUR EVENT ↗</a></Reveal><Reveal as="article" direction="right" delay={120}><span>02 / UNWIND</span><h3>Live music nights</h3><p>Settle in every Friday night for soulful acoustic performances and good company.</p><a href="#contact">GET IN TOUCH ↗</a></Reveal></div></section>
        <section className="section chefs-section" id="chefs"><Reveal className="section-heading"><p className="eyebrow">THE PEOPLE BEHIND THE PLATE</p><h2>Meet our <em>masters.</em></h2></Reveal><div className="chefs-grid"><Reveal as="article" direction="left"><img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=500&auto=format&fit=crop" alt="Chef Marco Silva" loading="lazy" /><div><h3>Marco Silva</h3><p>HEAD CHEF</p></div></Reveal><Reveal as="article" direction="right" delay={120}><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500&auto=format&fit=crop" alt="Chef Elena Rostova" loading="lazy" /><div><h3>Elena Rostova</h3><p>PASTRY EXPERT</p></div></Reveal></div></section>
        <Reservation />
        <section className="gallery-section" id="gallery"><Reveal className="section-heading"><p className="eyebrow">A LITTLE LOOK INSIDE</p><h2>Life at <em>ZestyBites.</em></h2></Reveal><div className="gallery-grid">{gallery.map(([src, alt], index) => <Reveal key={src} direction="zoom" delay={index * 100}><img src={src} alt={alt} loading="lazy" /></Reveal>)}</div></section>
        <Contact />
      </main>
      <footer><a className="logo" href="#home">Zesty<span>Bites</span></a><p>Good food. Great stories. Always.</p><small>© {new Date().getFullYear()} ZestyBites. A culinary portfolio project.</small></footer>
    </>
  );
}
