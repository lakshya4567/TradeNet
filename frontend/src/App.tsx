import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownUp, ArrowRight, ArrowUpRight, Bell, Bookmark,
  Camera, Check, ChevronDown, CircleHelp, Compass, Gem, Grid2X2, Heart,
  Menu, Package, Plus, Search, ShieldCheck, SlidersHorizontal,
  Sparkles, Tag, Truck, Wallet, X, MapPin, ArrowLeftRight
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
  const [savedOnly, setSavedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('recommended')
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null)

  const visibleListings = useMemo(() => listings.filter(item => {
    const categoryMatch = activeCategory === 'All items' || item.category === activeCategory
    const modeMatch = activeMode === 'All ways to trade' || item.mode.includes(activeMode)
    const queryMatch = (item.title + item.category + item.location + item.seller).toLowerCase().includes(query.toLowerCase())
    const savedMatch = !savedOnly || saved.includes(item.id)
    return categoryMatch && modeMatch && queryMatch && savedMatch
  }).sort((a, b) => sortBy === 'value-low' ? Number(a.value.replace(/[^0-9]/g, '')) - Number(b.value.replace(/[^0-9]/g, '')) : sortBy === 'value-high' ? Number(b.value.replace(/[^0-9]/g, '')) - Number(a.value.replace(/[^0-9]/g, '')) : a.id - b.id), [activeCategory, activeMode, query, savedOnly, saved, sortBy])

  useEffect(() => {
    const groups = [
      { selector: '.listing-card', direction: 'alternating' },
      { selector: '.step-card', direction: 'alternating' },
      { selector: '.value-item', direction: 'alternating' },
      { selector: '.hero-glass-card', direction: 'right' },
      { selector: '.floating-note', direction: 'alternating' },
      { selector: '.closing-cta', direction: 'left' },
      { selector: '.demo-notice, .search-panel, .browse-more', direction: 'up' }
    ] as const

    const animations = new Map<HTMLElement, Animation>()
    const observed: HTMLElement[] = []

    groups.forEach(group => {
      document.querySelectorAll<HTMLElement>(group.selector).forEach((element, index) => {
        const direction = group.direction === 'alternating'
          ? (index % 2 === 0 ? 'left' : 'right')
          : group.direction
        element.dataset.scrollDirection = direction
        observed.push(element)
      })
    })

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target as HTMLElement
        if (entry.isIntersecting) {
          animations.get(element)?.cancel()
          const direction = element.dataset.scrollDirection
          const offsetX = direction === 'left' ? -110 : direction === 'right' ? 110 : 0
          const offsetY = direction === 'up' ? 64 : 28
          const animation = element.animate(
            [
              { opacity: 0, transform: `translate3d(${offsetX}px, ${offsetY}px, 0) scale(.96)`, filter: 'blur(9px)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)', filter: 'blur(0)' }
            ],
            {
              duration: 1050,
              easing: 'cubic-bezier(.16, 1, .3, 1)',
              fill: 'both'
            }
          )
          animations.set(element, animation)
        } else {
          animations.get(element)?.cancel()
          animations.delete(element)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' })

    observed.forEach(element => observer.observe(element))
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }
  }, [visibleListings, showFilters])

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
            <div className="hero-proof"><span className="proof-check"><Check size={15}/></span><span>Multiple ways to make a deal</span><span className="proof-separator"/> <ShieldCheck size={15}/> You decide what works</div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
            <div className="hero-glass-card main-visual-card">
              <div className="visual-topline"><span><span className="live-dot"/> YOUR NEXT OPPORTUNITY</span><span className="visual-menu">•••</span></div>
              <div className="visual-product-image"><img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=90" alt="Camera available to trade"/><div className="image-label"><Camera size={13}/> FEATURED FIND</div></div>
              <div className="visual-product-info"><div><span className="visual-category">ELECTRONICS · PUNE</span><h3>Mirrorless Camera Kit</h3></div><div className="visual-price">₹42,000</div></div>
              <div className="visual-trade-row"><span><ArrowDownUp size={15}/> Open to exchange</span><span className="verified-mini"><ArrowLeftRight size={14}/> Flexible offers welcome</span></div>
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
          <div className="market-heading"><div><span className="section-kicker">THE MARKETPLACE</span><h2>Find your next <span>something.</span></h2><p>Discover useful things. Find a better fit. Make a deal that works for you.</p></div><button className="sell-button" onClick={() => announce('Listing creation is part of the next build phase.')}><Plus size={17}/> List an item</button></div>
          <div className="demo-notice"><span className="demo-notice-icon"><Sparkles size={15}/></span><span><b>Marketplace preview</b> — these sample listings show how TradeNet will work. Live listings are coming as the platform is built.</span></div>
          <div className="search-panel">
            <div className="search-field"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products, categories, or places..." aria-label="Search listings"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
            <button className={showFilters ? 'filter-button selected' : 'filter-button'} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={17}/> Filters <ChevronDown size={15}/></button>
          </div>
          {showFilters && <div className="filter-drawer"><span>SHOW ME</span>{modes.map(mode => <button key={mode} className={activeMode === mode ? 'mode-chip active' : 'mode-chip'} onClick={() => setActiveMode(mode)}>{mode}</button>)}</div>}
          <div className="category-row"><div className="category-scroll">{categories.map(category => <button key={category} className={activeCategory === category ? 'category-chip active' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><button className="view-all" onClick={() => {setActiveCategory('All items');setActiveMode('All ways to trade');setQuery('')}}><Grid2X2 size={15}/> Reset</button></div>
          <div className="results-meta"><span>{visibleListings.length} items to explore</span><div className="results-tools"><button className={savedOnly ? 'saved-filter active' : 'saved-filter'} onClick={() => setSavedOnly(!savedOnly)}><Heart size={14} fill={savedOnly ? 'currentColor' : 'none'}/> Saved ({saved.length})</button><label className="sort-control">Sort <select value={sortBy} onChange={e => setSortBy(e.target.value)}><option value="recommended">Recommended</option><option value="value-low">Value: low to high</option><option value="value-high">Value: high to low</option></select></label></div></div>
          {visibleListings.length ? <div className="listing-grid">{visibleListings.map(item => <article className="listing-card" key={item.id}>
            <div className="listing-image"><img src={item.image} alt={item.title}/><span className="listing-condition">{item.condition}</span><button className={saved.includes(item.id) ? 'save-button saved' : 'save-button'} onClick={() => toggleSaved(item.id)} aria-label={saved.includes(item.id) ? 'Remove saved item' : 'Save item'}><Heart size={17} fill={saved.includes(item.id) ? 'currentColor' : 'none'}/></button></div>
            <div className="listing-content"><div className="listing-category">{item.category}<span>·</span>{item.location}</div><h3>{item.title}</h3><div className="listing-value-row"><strong>{item.value}</strong><span>Suggested value</span></div><div className="listing-footer"><div className="seller"><span className="seller-avatar">{item.initials}</span><span>{item.seller}</span></div><div className="listing-mode">{item.mode[0]}</div></div><button className="offer-link" onClick={() => setSelectedListing(item)}>View item details <ArrowUpRight size={15}/></button></div>
          </article>)}</div> : <div className="empty-state"><Search size={25}/><h3>No matching items yet</h3><p>Try another search or choose a different category.</p><button onClick={() => {setQuery('');setActiveCategory('All items');setActiveMode('All ways to trade');setSavedOnly(false)}}>Clear filters</button></div>}
          <div className="browse-more"><span>More finds will appear as the TradeNet community grows.</span><button onClick={() => {setActiveCategory('All items');setActiveMode('All ways to trade');setSavedOnly(false);setQuery('')}}>Clear all filters <ArrowRight size={16}/></button></div>
        </section>

        <section className="how-section" id="how-it-works"><div className="how-heading"><span className="section-kicker">SIMPLE BY DESIGN</span><h2>A better deal starts<br/>with <span>what you have.</span></h2><p>TradeNet gives you more than one way to reach an agreement.</p></div><div className="steps-grid"><div className="step-card"><span className="step-number">01</span><span className="step-icon"><Package size={21}/></span><h3>Bring what you own</h3><p>List an item with its details, condition and the value you have in mind.</p></div><div className="step-card"><span className="step-number">02</span><span className="step-icon"><Compass size={21}/></span><h3>Explore possibilities</h3><p>Find items to buy, exchange for, or make a mixed offer on.</p></div><div className="step-card"><span className="step-number">03</span><span className="step-icon"><ArrowDownUp size={21}/></span><h3>Agree on your deal</h3><p>Discuss the offer and agree on the value and terms together.</p></div><div className="step-card"><span className="step-number">04</span><span className="step-icon"><Truck size={21}/></span><h3>Make it happen</h3><p>Complete the transaction and arrange delivery where needed.</p></div></div></section>

        <section className="closing-cta"><div className="closing-orb"/><div><span className="section-kicker">YOUR ASSETS. YOUR VALUE.</span><h2>There's more than<br/>one way to make a deal.</h2><p>Discover a marketplace built for the way people actually trade.</p></div><a href="#explore" className="closing-button">Explore TradeNet <ArrowUpRight size={17}/></a><Sparkles className="closing-sparkle" size={28}/></section>
      </main>

      {selectedListing && <div className="detail-backdrop" role="presentation" onClick={() => setSelectedListing(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={e => e.stopPropagation()}><button className="detail-close" aria-label="Close item details" onClick={() => setSelectedListing(null)}><X size={19}/></button><div className="detail-image"><img src={selectedListing.image} alt={selectedListing.title}/><span>{selectedListing.condition}</span></div><div className="detail-body"><span className="section-kicker">{selectedListing.category.toUpperCase()} · LISTING PREVIEW</span><h2 id="detail-title">{selectedListing.title}</h2><div className="detail-price">{selectedListing.value}<small>Owner's suggested value</small></div><p className="detail-description">The owner is open to discussing a deal. On TradeNet, the final value and terms are agreed between the people making the transaction.</p><div className="detail-facts"><span><MapPin size={15}/>{selectedListing.location}</span><span><Package size={15}/>{selectedListing.condition}</span></div><div className="detail-trade-options"><b>Ways the owner is open to trade</b><div>{selectedListing.mode.map(mode => <span key={mode}>{mode}</span>)}</div></div><div className="detail-seller"><span className="seller-avatar">{selectedListing.initials}</span><span><b>{selectedListing.seller}</b><small>Example marketplace profile</small></span></div><button className="detail-action" onClick={() => {setSelectedListing(null);announce('Offers will be available when TradeNet accounts are ready.')}}>Make an offer <ArrowUpRight size={17}/></button></div></section></div>}
      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><ArrowDownUp size={17}/></span><span>Trade<span className="brand-light">Net</span></span></a><span className="footer-tagline">Your assets. Your value. More possibilities.</span><span className="footer-copy">© 2026 TradeNet. Built around possibility.</span><a className="footer-help" href="#how-it-works"><CircleHelp size={15}/> How it works</a></footer>
      {notice && <div className="toast"><ShieldCheck size={17}/>{notice}</div>}
    </div>
  )
}

export default App