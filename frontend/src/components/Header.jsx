import { useState } from 'react';

const links = [
  ['About', '#about'], ['Menu', '#menu'], ['Specials', '#specials'],
  ['Events', '#events'], ['Chefs', '#chefs'], ['Gallery', '#gallery'], ['Contact', '#contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="logo" href="#home" onClick={() => setOpen(false)}>Zesty<span>Bites</span><small>FINE DINING</small></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        <span></span><span></span><span></span>
      </button>
      <nav id="navigation" className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#reservation" onClick={() => setOpen(false)}>Book a table <span>↗</span></a>
      </nav>
    </header>
  );
}
