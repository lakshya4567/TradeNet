import { useMemo, useState } from 'react'
import {
  ArrowDownUp, ArrowRight, ArrowUpRight, BadgeCheck, Bell, Bookmark,
  Camera, ChevronDown, CircleHelp, Compass, Gem, Grid2X2, Heart,
  Menu, Package, Plus, Search, ShieldCheck, SlidersHorizontal,
  Sparkles, Tag, Truck, Wallet, X
} from 'lucide-react'

type Listing = {
  id: number
  title: string
  category: string
  value: string
  condition: string
  location: string
  mode: string[]
  image: string
  seller: string
  initials: string
  featured?: boolean
}

const listings: Listing[] = [
  { id: 1, title: 'Mirrorless Camera Kit', category: 'Electronics', value: '₹42,000', condition: 'Like new', location: 'Pune, MH', mode: ['Exchange', 'Cash'], image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=85', seller: 'Aarav Mehta', initials: 'AM', featured: true },
  { id: 2, title: 'Minimal Oak Study Desk', category: 'Furniture', value: '₹8,500', condition: 'Good', location: 'Indore, MP', mode: ['Exchange', 'Product + cash'], image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85', seller: 'Studio North', initials: 'SN' },
  { id: 3, title: 'Acoustic Guitar', category: 'Music', value: '₹12,000', condition: 'Very good', location: 'Raipur, CG', mode: ['Exchange', 'Cash'], image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=900&q=85', seller: 'Ishita Rao', initials: 'IR' },
  { id: 4, title: 'Vintage Film Camera', category: 'Collectibles', value: '₹6,800', condition: 'Good', location: 'Jaipur, RJ', mode: ['Auction', 'Exchange'], image: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=900&q=85', seller: 'The Old Frame', initials: 'OF' },
  { id: 5, title: 'City Commuter Bicycle', category: 'Sports', value: '₹9,200', condition: 'Like new', location: 'Bhopal, MP', mode: ['Exchange', 'Cash'], image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=900&q=85', seller: 'Kabir S.', initials: 'KS' },
  { id: 6, title: 'Indoor Plant Collection', category: 'Home & Living', value: '₹2,400', condition: 'Excellent', location: 'Nagpur, MH', mode: ['Product + cash', 'Exchange'], image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=85', seller: 'Green Corner', initials: 'GC' },
]

const categories = ['All items', 'Electronics', 'Furniture', 'Vehicles', 'Home & Living', 'Books', 'Sports', 'Collectibles']
const modes = ['All ways to trade', 'Exchange', 'Cash', 'Product + cash', 'Auction']

function App() {
  const [activeCategory, setActiveCategory] = useState('All items')
  const [activeMode, setActiveMode] = useState('All ways to trade')
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<number[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [notice, setNotice] = useState('')

  const visibleListings = useMemo(() => listings.filter(item => {
    const categoryMatch = activeCategory === 'All items' || item.category === activeCategory
    const modeMatch = activeMode === 'All ways to trade' || item.mode.includes(activeMode)
    const queryMatch = (item.title + item.category + item.location + item.seller).toLowerCase().includes(query.toLowerCase())
    return categoryMatch && modeMatch && queryMatch
  }), [activeCategory, activeMode, query])

  const toggleSaved = (id: number) => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id])
  const announce = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="TradeNet home"><span className="brand-mark"><ArrowDownUp size={19}/></span><span>Trade<span className="brand-light">Net</span></span></a>
        <nav className={mobileMenu ? 'main-nav open' : 'main-nav'}>
          <a className="nav-link active" href="#explore" onClick={() => setMobileMenu(false)}>Explore</a>
          <a className="nav-link" href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
          <a className="nav-link" href="#trade-modes" onClick={() => setMobileMenu(false)}>Ways to trade</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button notification" aria-label="Notifications" onClick={() => announce('You are all caught up.')}><Bell size={19}/></button>
          <button className="login-button" onClick={() => announce('Account sign-in will be available in a future update.')}>Log in</button>
          <button className="join-button" onClick={() => announce('Account creation is coming soon.')}>Get started <ArrowUpRight size={16}/></button>
        </div>
        <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> A NEW WAY TO THINK ABOUT VALUE</div>
            <h1>Your assets.<br/><span>Your value.</span></h1>
            <p className="hero-description">Turn what you own into what you need. Exchange it, sell it, or combine it with something else. Your assets. Your value. More possibilities.</p>
            <div className="hero-actions">
              <a href="#explore" className="primary-cta">Explore marketplace <ArrowRight size={17}/></a>
              <a href="#how-it-works" className="text-cta">See how it works <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-proof"><div className="avatar-stack"><span>AM</span><span>IR</span><span>KS</span><b>+</b></div><span>A more flexible way to trade</span><span className="proof-separator"/> <ShieldCheck size={15}/> Built around choice</div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
            <div className="hero-glass-card main-visual-card">
              <div className="visual-topline"><span><span className="live-dot"/> YOUR NEXT OPPORTUNITY</span><span className="visual-menu">•••</span></div>
              <div className="visual-product-image"><img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=90" alt="Camera available to trade"/><div className="image-label"><Camera size={13}/> FEATURED FIND</div></div>
              <div className="visual-product-info"><div><span className="visual-category">ELECTRONICS · PUNE</span><h3>Mirrorless Camera Kit</h3></div><div className="visual-price">₹42,000</div></div>
              <div className="visual-trade-row"><span><ArrowDownUp size={15}/> Open to exchange</span><span className="verified-mini"><BadgeCheck size={14}/> Member verified</span></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><ArrowDownUp size={16}/></span><div><b>Trade your way</b><small>Not just cash</small></div></div>
            <div className="floating-note note-bottom"><span className="note-icon violet"><Gem size={16}/></span><div><b>Your value, your call</b><small>Offers are yours to agree</small></div></div>
            <div className="visual-sparkle sparkle-one">✳</div><div className="visual-sparkle sparkle-two">✦</div>
          </div>
          <div className="hero-bottom-line"><span>VALUE ISN'T ONE-SIZE-FITS-ALL</span><span className="hero-line"/><span>TRADE BEYOND CASH <ArrowDownUp size={13}/></span></div>
        </section>

        <section className="value-strip" id="trade-modes">
          <div className="value-intro"><span className="section-kicker">MORE THAN A MARKETPLACE</span><h2>One platform.<br/>More ways to move value.</h2></div>
          <div className="value-item"><span className="value-icon"><ArrowDownUp size={20}/></span><div><b>Direct exchange</b><p>Trade something you own for something you need.</p></div></div>
          <div className="value-item"><span className="value-icon"><Wallet size={20}/></span><div><b>Buy or sell</b><p>Keep it simple with a straightforward cash deal.</p></div></div>
          <div className="value-item"><span className="value-icon"><Plus size={20}/></span><div><b>Mix and match</b><p>Make an offer with a product and some cash.</p></div></div>
          <div className="value-item"><span className="value-icon"><Tag size={20}/></span><div><b>Auctions</b><p>Discover offers and let sellers choose.</p></div></div>
        </section>

        <section className="market-section" id="explore">
          <div className="market-heading"><div><span className="section-kicker">THE MARKETPLACE</span><h2>Find your next <span>something.</span></h2><p>Discover useful things. Find a better fit. Make a deal that works for you.</p></div><button className="sell-button" onClick={() => announce('Listing creation will be enabled when accounts are ready.')}><Plus size={17}/> List an item</button></div>
          <div className="search-panel">
            <div className="search-field"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, categories, or places..." aria-label="Search listings"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
            <button className={showFilters ? 'filter-button selected' : 'filter-button'} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={17}/> Filters <ChevronDown size={15}/></button>
          </div>
          {showFilters && <div className="filter-drawer"><span>SHOW ME</span>{modes.map(mode => <button key={mode} className={activeMode === mode ? 'mode-chip active' : 'mode-chip'} onClick={() => setActiveMode(mode)}>{mode}</button>)}</div>}
          <div className="category-row"><div className="category-scroll">{categories.map(category => <button key={category} className={activeCategory === category ? 'category-chip active' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><button className="view-all" onClick={() => {setActiveCategory('All items');setActiveMode('All ways to trade');setQuery('')}}><Grid2X2 size={15}/> Reset</button></div>
          <div className="results-meta"><span>{visibleListings.length} items to explore</span><button onClick={() => setActiveMode(activeMode === 'All ways to trade' ? 'Exchange' : 'All ways to trade')}> {activeMode === 'All ways to trade' ? 'Exchange-friendly' : 'All trade types'} <ArrowUpRight size={14}/></button></div>
          {visibleListings.length ? <div className="listing-grid">{visibleListings.map(item => <article className="listing-card" key={item.id}>
            <div className="listing-image"><img src={item.image} alt={item.title}/><span className="listing-condition">{item.condition}</span><button className={saved.includes(item.id) ? 'save-button saved' : 'save-button'} onClick={() => toggleSaved(item.id)} aria-label={saved.includes(item.id) ? 'Remove saved item' : 'Save item'}><Heart size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'}/></button></div>
            <div className="listing-content"><div className="listing-category">{item.category}<span>·</span>{item.location}</div><h3>{item.title}</h3><div className="listing-value-row"><strong>{item.value}</strong><span>Suggested value</span></div><div className="listing-footer"><div className="seller"><span className="seller-avatar">{item.initials}</span><span>{item.seller}</span></div><div className="listing-mode">{item.mode[0]}</div></div><button className="offer-link" onClick={() => announce('Sign in to contact the owner and make an offer.')}>View details <ArrowUpRight size={15}/></button></div>
          </article>)}</div> : <div className="empty-state"><Search size={25}/><h3>No matching items yet</h3><p>Try another search or choose a different category.</p><button onClick={() => {setQuery('');setActiveCategory('All items');setActiveMode('All ways to trade')}}>Clear filters</button></div>}
          <div className="browse-more"><span>More finds are added as the community grows.</span><button onClick={() => announce('You are viewing the current demo listings.')}>Explore all listings <ArrowRight size={16}/></button></div>
        </section>

        <section className="how-section" id="how-it-works"><div className="how-heading"><span className="section-kicker">SIMPLE BY DESIGN</span><h2>A better deal starts<br/>with <span>what you have.</span></h2><p>TradeNet gives you more than one way to reach an agreement.</p></div><div className="steps-grid"><div className="step-card"><span className="step-number">01</span><span className="step-icon"><Package size={21}/></span><h3>Bring what you own</h3><p>List an item with its details, condition and the value you have in mind.</p></div><div className="step-card"><span className="step-number">02</span><span className="step-icon"><Compass size={21}/></span><h3>Explore possibilities</h3><p>Find items to buy, exchange for, or make a mixed offer on.</p></div><div className="step-card"><span className="step-number">03</span><span className="step-icon"><ArrowDownUp size={21}/></span><h3>Agree on your deal</h3><p>Discuss the offer and agree on the value and terms together.</p></div><div className="step-card"><span className="step-number">04</span><span className="step-icon"><Truck size={21}/></span><h3>Make it happen</h3><p>Complete the transaction and arrange delivery where needed.</p></div></div></section>

        <section className="closing-cta"><div className="closing-orb"/><div><span className="section-kicker">YOUR ASSETS. YOUR VALUE.</span><h2>There's more than<br/>one way to make a deal.</h2><p>Discover a marketplace built for the way people actually trade.</p></div><a href="#explore" className="closing-button">Explore TradeNet <ArrowUpRight size={17}/></a><Sparkles className="closing-sparkle" size={28}/></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><ArrowDownUp size={17}/></span><span>Trade<span className="brand-light">Net</span></span></a><span className="footer-tagline">Your assets. Your value. More possibilities.</span><span className="footer-copy">© 2026 TradeNet. Built around possibility.</span><a className="footer-help" href="#how-it-works"><CircleHelp size={15}/> How it works</a></footer>
      {notice && <div className="toast"><ShieldCheck size={17}/>{notice}</div>}
    </div>
  )
}

export default App