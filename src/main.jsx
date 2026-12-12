import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { categories, menu } from './menu.js';
import { STORAGE_KEY, changeQuantity, cleanCart, priceOf, rupees, summarizeCart } from './cart.js';
import './style.css';

function Icon({ name, size = 20 }) {
  const paths = {
    bag: 'M5 8h14l1 13H4L5 8z M8 10V6a4 4 0 0 1 8 0v4',
    search: 'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    arrow: 'M4 12h15 M13 6l6 6-6 6',
    star: 'M12 2l1.8 7.9 8.2 2.1-8.2 2.1L12 22l-1.8-7.9L2 12l8.2-2.1L12 2z',
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={paths[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
function Brand() {
  return <a className="brand" href="#top"><span className="brand-icon"><Icon name="star"/></span><span><span lang="ml" className="brand-ml">നാടൻ ഭക്ഷണം</span><small>THE MALABAR TABLE</small></span></a>;
}
function Photo({ variant, className = '' }) {
  return <div aria-hidden="true" className={'photo photo-' + (variant || 'placeholder') + ' ' + className}>
    {!variant && <span className="photo-mark"><Icon name="star" size={33}/></span>}
  </div>;
}
function DishCard({ dish, qty, onChange }) {
  return <article className="dish">
    <Photo variant={dish.photo}/>
    {dish.offer && <span className="offer-badge">SAVE {rupees(dish.price - dish.offer)}</span>}
    <div className="dish-body">
      <div className="dish-kind"><span className={dish.kind === 'Veg' ? 'dot veg' : 'dot'}/>{dish.kind} <span>·</span> {dish.category}</div>
      <h3>{dish.name}</h3>
      <p>{dish.description}</p>
      <div className="dish-bottom">
        <div className="price">{rupees(priceOf(dish))} {dish.offer && <del>{rupees(dish.price)}</del>}</div>
        {qty ? <Quantity name={dish.name} qty={qty} decrease={() => onChange(-1)} increase={() => onChange(1)}/>
          : <button className="add" onClick={() => onChange(1)} aria-label={'Add ' + dish.name}>Add <span aria-hidden="true">+</span></button>}
      </div>
    </div>
  </article>;
}
function Quantity({ name, qty, decrease, increase }) {
  return <div className="quantity">
    <button onClick={decrease} aria-label={'Remove one ' + name}>−</button><span aria-label={'Quantity ' + qty}>{qty}</span>
    <button onClick={increase} disabled={qty >= 99} aria-label={'Add one ' + name}>+</button>
  </div>;
}
function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [offers, setOffers] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [cart, setCart] = useState(() => {
    try { return cleanCart(JSON.parse(localStorage.getItem(STORAGE_KEY))); } catch { return {}; }
  });
  const dialog = useRef(null);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);
  const order = summarizeCart(cart);
  const visible = menu.filter(dish => (category === 'All' || dish.category === category)
    && (!offers || dish.offer)
    && (dish.name + ' ' + dish.kind + ' ' + dish.description).toLowerCase().includes(query.trim().toLowerCase()));
  function change(dish, qty) {
    setCart(current => changeQuantity(current, dish.id, qty));
  }
  function openCart() {
    setReceipt(null);
    if (!dialog.current.open) dialog.current.showModal();
  }
  function goToMenu(onlyOffers) {
    setCategory('All');
    setQuery('');
    setOffers(onlyOffers);
    document.getElementById('menu').scrollIntoView();
  }
  function confirmDemo() {
    if (!order.count) return;
    setReceipt(order);
    setCart({});
  }

  return <>
    <a className="skip" href="#menu">Skip to menu</a>
    <header className="header">
      <div className="frame header-inner"><Brand/>
        <nav aria-label="Primary"><button onClick={() => goToMenu(false)}>Menu</button><button onClick={() => goToMenu(true)}>Offers</button><a href="#about">Our kitchen</a></nav>
        <button className="cart-button" onClick={openCart}><Icon name="bag"/><span>Cart</span><b aria-live="polite">{order.count}</b></button>
      </div>
    </header>
    <main id="top">
      <section className="hero">
        <div className="frame hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><Icon name="star" size={15}/> KERALA KITCHEN <span/> MALABAR</p>
            <h1>Come hungry.<br/><em>Eat Malabar.</em></h1>
            <p className="lead">Kaima biriyani, smoky mandi, flaky porotta and the curries you always come back for.</p>
            <div className="hero-actions"><button className="primary" onClick={() => goToMenu(false)}>Explore the menu</button><button className="hero-link" onClick={() => goToMenu(true)}>See offers</button></div>
          </div>
          <div className="hero-art"><Photo variant="chicken" className="hero-photo"/><div className="hero-caption"><small>THE HOUSE SPECIAL</small><strong>Thalassery Chicken Biriyani</strong><span>{rupees(189)} <del>₹229</del></span></div></div>
        </div>
      </section>
      <div className="ribbon"><span>DUM BIRIYANI</span><i>✦</i><span>SMOKY MANDI</span><i>✦</i><span>FRESH BREADS</span><i>✦</i><span>COASTAL CURRIES</span></div>
      <section className="frame menu" id="menu">
        <div className="menu-head"><div><p className="eyebrow">THE MENU</p><h2>Pick a favourite.</h2><p>From the rice pot to the fry pan.</p></div>
          <label className="search"><Icon name="search"/><input type="search" aria-label="Search dishes" placeholder="Search dishes…" value={query} onChange={e => setQuery(e.target.value)}/></label>
        </div>
        <div className="filters" aria-label="Filter menu">
          {categories.map(([id, label]) => <button key={id} aria-pressed={id === category} onClick={() => setCategory(id)}>{label}</button>)}
          <button className="offer-toggle" aria-pressed={offers} onClick={() => setOffers(!offers)}>✦ Offers only</button>
        </div>
        <div className="result" aria-live="polite">{visible.length} {visible.length === 1 ? 'dish' : 'dishes'} <span>·</span> Sample prices in INR</div>
        {visible.length ? <div className="dish-grid">{visible.map(dish => <DishCard key={dish.id} dish={dish} qty={cart[dish.id]} onChange={qty => change(dish, qty)}/>)}</div>
          : <div className="empty"><p>No dishes match these filters.</p><button className="secondary" onClick={() => goToMenu(false)}>Show full menu</button></div>}
      </section>
      <section className="about" id="about"><div className="frame about-inner"><p className="eyebrow">OUR KITCHEN</p><h2>Big flavours.<br/><em>Simple pleasures.</em></h2><p>A React portfolio demo inspired by the Malabar table. Prices are examples. The cart works, but the site does not take payments or send real orders.</p></div></section>
    </main>
    <footer className="frame footer"><Brand/><span>Portfolio project by Adwaidh MT</span><a href="#top">Back to top</a></footer>
    <dialog ref={dialog} className="cart-dialog" aria-labelledby="cart-title" onClick={e => { if (e.target === e.currentTarget) dialog.current.close(); }}>
      <div className="cart-inner">
        <div className="cart-head"><div><p className="eyebrow">YOUR ORDER</p><h2 id="cart-title">{receipt ? 'Demo order ready' : 'Your cart'}</h2></div><button className="close" autoFocus aria-label="Close cart" onClick={() => dialog.current.close()}>×</button></div>
        {receipt ? <div className="receipt"><p>A demo order for {receipt.count} {receipt.count === 1 ? 'item' : 'items'} at <strong>{rupees(receipt.total)}</strong>.</p><p>No payment was taken and no order was sent.</p><button className="primary" onClick={() => dialog.current.close()}>Back to menu</button></div>
        : order.count ? <><ul className="cart-lines">{order.lines.map(({dish, qty, lineTotal}) => <li key={dish.id}><div><strong>{dish.name}</strong><small>{rupees(priceOf(dish))} each</small><Quantity name={dish.name} qty={qty} decrease={() => change(dish, -1)} increase={() => change(dish, 1)}/></div><b>{rupees(lineTotal)}</b></li>)}</ul>
          <div className="cart-summary">{order.savings > 0 && <p className="saving"><span>Offer savings</span><strong>{rupees(order.savings)}</strong></p>}<p className="total"><span>Total</span><strong>{rupees(order.total)}</strong></p><button className="primary" onClick={confirmDemo}>Confirm demo order</button><small>Demo only. No payment or delivery.</small></div></>
        : <div className="empty"><Icon name="bag" size={36}/><p>Your cart is empty.</p><button className="secondary" onClick={() => dialog.current.close()}>Browse menu</button></div>}
      </div>
    </dialog>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
