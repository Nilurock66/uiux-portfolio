import React, { useState, useEffect } from 'react';
import '../styles/Pocketful.css';

const PocketfulPrototype = () => {
    // Main routing state
    const [currentScreen, setCurrentScreen] = useState('splash');
    // Sub-routing state for stock details
    const [stockTab, setStockTab] = useState('overview'); // overview, financials, news
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (currentScreen === 'splash') {
            const timer = setTimeout(() => {
                setCurrentScreen('home');
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [currentScreen]);

    const navigate = (screen) => {
        setCurrentScreen(screen);
        if (screen === 'stock_detail') {
            setStockTab('overview');
        }
    };

    // -- Icon Helpers --
    const MenuIcon = ({ name, active }) => {
        const color = active ? "#2563eb" : "#9ca3af";
        if (name === 'home') return <svg width="24" height="24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
        if (name === 'discover') return <svg width="24" height="24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>;
        if (name === 'watchlist') return <svg width="24" height="24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>;
        if (name === 'learn') return <svg width="24" height="24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>;
        if (name === 'profile') return <svg width="24" height="24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
        return null;
    };

    const ChevronLeft = () => <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
    const SearchIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;

    // -- Screens --

    // 1. Splash Screen
    const renderSplash = () => (
        <div className="pf-screen pf-splash">
            <h1>Pocketful</h1>
            <p className="pf-p" style={{color: 'rgba(255,255,255,0.8)'}}>Your gentle guide to the market.</p>
        </div>
    );

    // 2. Home Screen
    const renderHome = () => (
        <div className="pf-screen">
            <div className="pf-header" style={{borderBottom: 'none'}}>
                <h1 className="pf-h1" style={{margin:0}}>Overview</h1>
                <div onClick={() => navigate('profile')} style={{width: 36, height: 36, borderRadius: '50%', background: '#e5e7eb', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent:'center', fontWeight:'bold'}}>N</div>
            </div>
            <div className="pf-content">
                <div className="pf-search-bar" onClick={() => navigate('search')}>
                    <SearchIcon />
                    <span>Search stocks, ETFs, indices...</span>
                </div>

                <h2 className="pf-h2">Market Mood</h2>
                <div className="pf-card" style={{background: 'linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%)', borderColor: '#a7f3d0'}}>
                    <div style={{display:'flex', alignItems:'center', gap: '8px', marginBottom: '8px'}}>
                        <div style={{width:12, height:12, borderRadius:'50%', background:'#10b981'}}></div>
                        <span className="pf-bold" style={{color: '#065f46'}}>Bullish</span>
                    </div>
                    <p className="pf-p">Markets are up today driven by strong tech sector earnings.</p>
                </div>

                <h2 className="pf-h2">Key Indices</h2>
                <div className="pf-grid-2">
                    <div className="pf-card">
                        <p className="pf-tiny">NIFTY 50</p>
                        <h3 className="pf-bold" style={{margin:'4px 0'}}>22,450.10</h3>
                        <span className="pf-tiny pf-text-green">+1.24%</span>
                    </div>
                    <div className="pf-card">
                        <p className="pf-tiny">SENSEX</p>
                        <h3 className="pf-bold" style={{margin:'4px 0'}}>73,882.50</h3>
                        <span className="pf-tiny pf-text-green">+1.15%</span>
                    </div>
                </div>

                <h2 className="pf-h2" style={{marginTop: '16px'}}>Top Movers</h2>
                <div className="pf-card" style={{padding: '0 16px'}}>
                    <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>RELIANCE</h4>
                            <span className="pf-tiny">Reliance Industries</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹2,950.20</h4>
                            <span className="pf-tiny pf-text-green">+2.4%</span>
                        </div>
                    </div>
                    <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>TCS</h4>
                            <span className="pf-tiny">Tata Consultancy</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹3,840.00</h4>
                            <span className="pf-tiny pf-text-red">-0.8%</span>
                        </div>
                    </div>
                    <div className="pf-stock-item" style={{borderBottom:'none'}} onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>HDFCBANK</h4>
                            <span className="pf-tiny">HDFC Bank Ltd.</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹1,430.50</h4>
                            <span className="pf-tiny pf-text-green">+1.1%</span>
                        </div>
                    </div>
                </div>
            </div>
            {renderBottomNav('home')}
        </div>
    );

    // 3. Discover Screen
    const renderDiscover = () => (
        <div className="pf-screen">
            <div className="pf-header">
                <h1 className="pf-h1" style={{margin:0}}>Discover</h1>
            </div>
            <div className="pf-content">
                <h2 className="pf-h2">Browse by Sector</h2>
                <div className="pf-grid-2">
                    <div className="pf-card" style={{textAlign:'center', padding:'24px 16px', background:'#eff6ff', borderColor:'#bfdbfe', cursor:'pointer'}} onClick={() => navigate('search')}>
                        <span style={{fontSize:'32px'}}>💻</span>
                        <h4 style={{margin:'12px 0 0 0'}}>Technology</h4>
                    </div>
                    <div className="pf-card" style={{textAlign:'center', padding:'24px 16px', background:'#fef3c7', borderColor:'#fde68a', cursor:'pointer'}} onClick={() => navigate('search')}>
                        <span style={{fontSize:'32px'}}>🏦</span>
                        <h4 style={{margin:'12px 0 0 0'}}>Banking</h4>
                    </div>
                    <div className="pf-card" style={{textAlign:'center', padding:'24px 16px', background:'#fce7f3', borderColor:'#fbcfe8', cursor:'pointer'}} onClick={() => navigate('search')}>
                        <span style={{fontSize:'32px'}}>💊</span>
                        <h4 style={{margin:'12px 0 0 0'}}>Healthcare</h4>
                    </div>
                    <div className="pf-card" style={{textAlign:'center', padding:'24px 16px', background:'#dcfce7', borderColor:'#bbf7d0', cursor:'pointer'}} onClick={() => navigate('search')}>
                        <span style={{fontSize:'32px'}}>⚡</span>
                        <h4 style={{margin:'12px 0 0 0'}}>Energy</h4>
                    </div>
                </div>

                <h2 className="pf-h2" style={{marginTop: '24px'}}>Investment Themes</h2>
                <div className="pf-card" style={{cursor:'pointer'}}>
                    <h3 style={{margin:'0 0 8px 0'}}>🌱 Green Energy Revolution</h3>
                    <p className="pf-tiny">Companies leading the transition to renewable energy sources.</p>
                </div>
                <div className="pf-card" style={{cursor:'pointer'}}>
                    <h3 style={{margin:'0 0 8px 0'}}>🤖 AI Adopters</h3>
                    <p className="pf-tiny">Tech giants and startups investing heavily in AI infrastructure.</p>
                </div>
            </div>
            {renderBottomNav('discover')}
        </div>
    );

    // 4. Search Screen
    const renderSearch = () => (
        <div className="pf-screen">
            <div className="pf-header" style={{gap: '12px', paddingBottom: '12px'}}>
                <button className="pf-header-back" onClick={() => navigate('home')}><ChevronLeft /></button>
                <input 
                    type="text" 
                    placeholder="Search companies..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{flex:1, padding:'10px 16px', borderRadius:'12px', border:'1px solid #d1d5db', outline:'none', fontSize:'16px'}}
                    autoFocus
                />
            </div>
            <div className="pf-content">
                <p className="pf-tiny" style={{marginBottom: '16px'}}>RECENT SEARCHES</p>
                <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                    <div className="pf-stock-item-left">
                        <h4>RELIANCE</h4>
                        <span className="pf-tiny">Reliance Industries</span>
                    </div>
                    <div className="pf-stock-item-right"><ChevronLeft style={{transform:'rotate(180deg)', color:'#9ca3af'}} /></div>
                </div>
                <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                    <div className="pf-stock-item-left">
                        <h4>INFY</h4>
                        <span className="pf-tiny">Infosys Ltd.</span>
                    </div>
                    <div className="pf-stock-item-right"><ChevronLeft style={{transform:'rotate(180deg)', color:'#9ca3af'}} /></div>
                </div>
                <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                    <div className="pf-stock-item-left">
                        <h4>ITC</h4>
                        <span className="pf-tiny">ITC Limited</span>
                    </div>
                    <div className="pf-stock-item-right"><ChevronLeft style={{transform:'rotate(180deg)', color:'#9ca3af'}} /></div>
                </div>
            </div>
        </div>
    );

    // 5, 6, 7. Stock Detail Screen (Overview, Financials, News)
    const renderStockDetail = () => (
        <div className="pf-screen">
            <div className="pf-header">
                <button className="pf-header-back" onClick={() => navigate('home')}><ChevronLeft /></button>
                <div style={{display:'flex', gap:'16px'}}>
                    <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                    <svg width="24" height="24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                </div>
            </div>
            
            <div className="pf-content" style={{paddingTop: 0}}>
                <div style={{paddingTop: '16px'}}>
                    <h1 className="pf-h1" style={{marginBottom: '4px'}}>Reliance Industries</h1>
                    <p className="pf-tiny" style={{marginBottom: '16px'}}>RELIANCE • NSE</p>
                    
                    <div style={{display:'flex', alignItems:'flex-end', gap:'12px'}}>
                        <span style={{fontSize:'32px', fontWeight:'700', color:'#111827'}}>₹2,950.20</span>
                        <span className="pf-text-green pf-bold" style={{marginBottom:'6px'}}>+68.40 (2.4%)</span>
                    </div>
                    
                    <div className="pf-chart">
                        {/* Fake chart graphic line using SVG */}
                        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100" style={{position:'absolute', bottom:0}}>
                            <path d="M0,80 Q10,70 20,85 T40,60 T60,40 T80,55 T100,20 L100,100 L0,100 Z" fill="rgba(37,99,235,0.1)" />
                            <path d="M0,80 Q10,70 20,85 T40,60 T60,40 T80,55 T100,20" fill="none" stroke="#2563eb" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Fake Chart Timeframes */}
                    <div style={{display:'flex', justifyContent:'space-between', marginBottom:'24px', padding:'0 16px'}}>
                        <span className="pf-tiny">1D</span>
                        <span className="pf-tiny">1W</span>
                        <span className="pf-tiny pf-bold" style={{color:'#2563eb', background:'#eff6ff', padding:'2px 8px', borderRadius:'8px'}}>1M</span>
                        <span className="pf-tiny">1Y</span>
                        <span className="pf-tiny">5Y</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="pf-tabs">
                    <div className={`pf-tab ${stockTab === 'overview' ? 'active' : ''}`} onClick={() => setStockTab('overview')}>Overview</div>
                    <div className={`pf-tab ${stockTab === 'financials' ? 'active' : ''}`} onClick={() => setStockTab('financials')}>Financials</div>
                    <div className={`pf-tab ${stockTab === 'news' ? 'active' : ''}`} onClick={() => setStockTab('news')}>News</div>
                </div>

                {/* TAB CONTENT: 5. Overview */}
                {stockTab === 'overview' && (
                    <div className="pf-tab-content">
                        <div className="pf-card">
                            <h3 className="pf-h2" style={{fontSize: '16px'}}>Key Stats</h3>
                            <div className="pf-card-row">
                                <span className="pf-tiny">Market Cap</span>
                                <span className="pf-bold" style={{fontSize:'14px'}}>₹19.86T</span>
                            </div>
                            <div className="pf-card-row">
                                <span className="pf-tiny">P/E Ratio</span>
                                <span className="pf-bold" style={{fontSize:'14px'}}>28.4</span>
                            </div>
                            <div className="pf-card-row">
                                <span className="pf-tiny">Dividend Yield</span>
                                <span className="pf-bold" style={{fontSize:'14px'}}>0.34%</span>
                            </div>
                            <div className="pf-card-row">
                                <span className="pf-tiny">52W High</span>
                                <span className="pf-bold" style={{fontSize:'14px'}}>₹3,024.00</span>
                            </div>
                        </div>

                        <h3 className="pf-h2" style={{marginTop:'24px', fontSize:'16px'}}>About Company</h3>
                        <p className="pf-p">Reliance Industries Limited is an Indian multinational conglomerate, headquartered in Mumbai. It has diverse businesses including energy, petrochemicals, natural gas, retail, telecommunications, mass media, and textiles.</p>
                        
                        <div style={{marginTop: '16px'}}>
                            <span className="pf-tag">Energy</span>
                            <span className="pf-tag">Large Cap</span>
                            <span className="pf-tag">Conglomerate</span>
                        </div>
                    </div>
                )}

                {/* TAB CONTENT: 6. Financials */}
                {stockTab === 'financials' && (
                    <div className="pf-tab-content">
                        <div className="pf-card">
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px'}}>
                                <h3 className="pf-h2" style={{fontSize: '16px', margin:0}}>Revenue & Profit</h3>
                                <span className="pf-tiny">Annual (₹ Cr)</span>
                            </div>
                            
                            {/* Fake Bar Chart */}
                            <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-around', height:'120px', borderBottom:'1px solid #e5e7eb', paddingBottom:'8px', marginBottom:'8px'}}>
                                <div style={{display:'flex', gap:'4px', alignItems:'flex-end'}}>
                                    <div style={{width:'16px', height:'60%', background:'#93c5fd', borderRadius:'2px 2px 0 0'}}></div>
                                    <div style={{width:'16px', height:'20%', background:'#2563eb', borderRadius:'2px 2px 0 0'}}></div>
                                </div>
                                <div style={{display:'flex', gap:'4px', alignItems:'flex-end'}}>
                                    <div style={{width:'16px', height:'75%', background:'#93c5fd', borderRadius:'2px 2px 0 0'}}></div>
                                    <div style={{width:'16px', height:'25%', background:'#2563eb', borderRadius:'2px 2px 0 0'}}></div>
                                </div>
                                <div style={{display:'flex', gap:'4px', alignItems:'flex-end'}}>
                                    <div style={{width:'16px', height:'90%', background:'#93c5fd', borderRadius:'2px 2px 0 0'}}></div>
                                    <div style={{width:'16px', height:'28%', background:'#2563eb', borderRadius:'2px 2px 0 0'}}></div>
                                </div>
                                <div style={{display:'flex', gap:'4px', alignItems:'flex-end'}}>
                                    <div style={{width:'16px', height:'100%', background:'#93c5fd', borderRadius:'2px 2px 0 0'}}></div>
                                    <div style={{width:'16px', height:'32%', background:'#2563eb', borderRadius:'2px 2px 0 0'}}></div>
                                </div>
                            </div>
                            <div style={{display:'flex', justifyContent:'space-around'}}>
                                <span className="pf-tiny">2020</span>
                                <span className="pf-tiny">2021</span>
                                <span className="pf-tiny">2022</span>
                                <span className="pf-tiny pf-bold">2023</span>
                            </div>
                            <div style={{display:'flex', justifyContent:'center', gap:'16px', marginTop:'16px'}}>
                                <div style={{display:'flex', alignItems:'center', gap:'4px'}}><div style={{width:8,height:8,background:'#93c5fd',borderRadius:'50%'}}></div><span className="pf-tiny">Revenue</span></div>
                                <div style={{display:'flex', alignItems:'center', gap:'4px'}}><div style={{width:8,height:8,background:'#2563eb',borderRadius:'50%'}}></div><span className="pf-tiny">Profit</span></div>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB CONTENT: 7. News */}
                {stockTab === 'news' && (
                    <div className="pf-tab-content">
                        <div className="pf-card" style={{display:'flex', gap:'12px', padding:'12px', cursor:'pointer'}}>
                            <div style={{width:'60px', height:'60px', background:'#e5e7eb', borderRadius:'8px', flexShrink:0}}></div>
                            <div>
                                <h4 style={{margin:'0 0 6px 0', fontSize:'14px', color:'#111827'}}>Reliance to invest $10B in green energy over next 3 years</h4>
                                <span className="pf-tiny">Reuters • 2 hours ago</span>
                            </div>
                        </div>
                        <div className="pf-card" style={{display:'flex', gap:'12px', padding:'12px', cursor:'pointer'}}>
                            <div style={{width:'60px', height:'60px', background:'#e5e7eb', borderRadius:'8px', flexShrink:0}}></div>
                            <div>
                                <h4 style={{margin:'0 0 6px 0', fontSize:'14px', color:'#111827'}}>Q3 Earnings: Retail and Jio drive growth for conglomerate</h4>
                                <span className="pf-tiny">Bloomberg • 1 day ago</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    // 8. Watchlist Screen
    const renderWatchlist = () => (
        <div className="pf-screen">
            <div className="pf-header">
                <h1 className="pf-h1" style={{margin:0}}>Watchlist</h1>
                <svg width="24" height="24" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </div>
            <div className="pf-content">
                <div className="pf-tabs">
                    <div className="pf-tab active">My Core Tech</div>
                    <div className="pf-tab">Banking</div>
                    <div className="pf-tab">Auto</div>
                </div>

                <div className="pf-card" style={{padding: '0 16px'}}>
                    <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>TCS</h4>
                            <span className="pf-tiny pf-text-red">-0.8%</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹3,840.00</h4>
                        </div>
                    </div>
                    <div className="pf-stock-item" onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>INFY</h4>
                            <span className="pf-tiny pf-text-green">+1.2%</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹1,650.30</h4>
                        </div>
                    </div>
                    <div className="pf-stock-item" style={{borderBottom:'none'}} onClick={() => navigate('stock_detail')}>
                        <div className="pf-stock-item-left">
                            <h4>WIPRO</h4>
                            <span className="pf-tiny pf-text-green">+0.4%</span>
                        </div>
                        <div className="pf-stock-item-right">
                            <h4>₹520.15</h4>
                        </div>
                    </div>
                </div>
            </div>
            {renderBottomNav('watchlist')}
        </div>
    );

    // 9. Learn Screen
    const renderLearn = () => (
        <div className="pf-screen">
            <div className="pf-header">
                <h1 className="pf-h1" style={{margin:0}}>Learn</h1>
            </div>
            <div className="pf-content">
                <div className="pf-card" style={{background:'#1e3a8a', color:'white', border:'none', position:'relative', overflow:'hidden'}}>
                    <div style={{position:'relative', zIndex:2}}>
                        <span className="pf-tiny" style={{color:'#93c5fd'}}>CRASH COURSE</span>
                        <h2 className="pf-h2" style={{color:'white', margin:'8px 0'}}>Stock Market 101</h2>
                        <p className="pf-p" style={{color:'#d1d5db', marginBottom:'16px'}}>Learn the absolute basics of investing.</p>
                        <button style={{background:'white', color:'#1e3a8a', border:'none', padding:'8px 16px', borderRadius:'20px', fontWeight:'600', cursor:'pointer'}}>Start Module</button>
                    </div>
                    <div style={{position:'absolute', right:'-20px', bottom:'-20px', fontSize:'120px', opacity:0.2, zIndex:1}}>📚</div>
                </div>

                <h2 className="pf-h2" style={{marginTop:'24px', fontSize:'16px'}}>Quick Reads</h2>
                
                <div className="pf-card" style={{display:'flex', alignItems:'center', gap:'12px', padding:'12px', cursor:'pointer'}}>
                    <div style={{width:'48px', height:'48px', background:'#fef3c7', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px'}}>📊</div>
                    <div>
                        <h4 style={{margin:'0 0 4px 0', fontSize:'14px', color:'#111827'}}>What is Market Cap?</h4>
                        <span className="pf-tiny">3 min read</span>
                    </div>
                </div>

                <div className="pf-card" style={{display:'flex', alignItems:'center', gap:'12px', padding:'12px', cursor:'pointer'}}>
                    <div style={{width:'48px', height:'48px', background:'#e0e7ff', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px'}}>⚖️</div>
                    <div>
                        <h4 style={{margin:'0 0 4px 0', fontSize:'14px', color:'#111827'}}>Understanding P/E Ratios</h4>
                        <span className="pf-tiny">4 min read</span>
                    </div>
                </div>
                
                <div className="pf-card" style={{display:'flex', alignItems:'center', gap:'12px', padding:'12px', cursor:'pointer'}}>
                    <div style={{width:'48px', height:'48px', background:'#dcfce7', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px'}}>💸</div>
                    <div>
                        <h4 style={{margin:'0 0 4px 0', fontSize:'14px', color:'#111827'}}>How Dividends Work</h4>
                        <span className="pf-tiny">2 min read</span>
                    </div>
                </div>
            </div>
            {renderBottomNav('learn')}
        </div>
    );

    // 10. Profile Screen
    const renderProfile = () => (
        <div className="pf-screen">
            <div className="pf-header" style={{borderBottom:'none'}}>
                <h1 className="pf-h1" style={{margin:0}}>Profile</h1>
            </div>
            <div className="pf-content">
                <div style={{display:'flex', alignItems:'center', gap:'16px', marginBottom:'32px'}}>
                    <div style={{width: 64, height: 64, borderRadius: '50%', background: '#2563eb', color:'white', display: 'flex', alignItems: 'center', justifyContent:'center', fontSize:'24px', fontWeight:'700'}}>N</div>
                    <div>
                        <h2 className="pf-h2" style={{margin:'0 0 4px 0'}}>Nilesh Kumar</h2>
                        <span className="pf-tiny">nilesh.kumar@example.com</span>
                    </div>
                </div>

                <h3 className="pf-tiny" style={{marginBottom:'12px'}}>APP PREFERENCES</h3>
                <div className="pf-card" style={{padding:'0 16px'}}>
                    <div className="pf-card-row">
                        <span style={{fontSize:'16px', fontWeight:500}}>Notifications</span>
                        <div style={{width:'40px', height:'24px', background:'#2563eb', borderRadius:'12px', position:'relative'}}><div style={{width:'20px',height:'20px',background:'white',borderRadius:'50%',position:'absolute',top:'2px',right:'2px'}}></div></div>
                    </div>
                    <div className="pf-card-row">
                        <span style={{fontSize:'16px', fontWeight:500}}>Dark Mode</span>
                        <div style={{width:'40px', height:'24px', background:'#e5e7eb', borderRadius:'12px', position:'relative'}}><div style={{width:'20px',height:'20px',background:'white',borderRadius:'50%',position:'absolute',top:'2px',left:'2px',boxShadow:'0 1px 2px rgba(0,0,0,0.1)'}}></div></div>
                    </div>
                </div>

                <h3 className="pf-tiny" style={{marginBottom:'12px', marginTop:'24px'}}>SUPPORT</h3>
                <div className="pf-card" style={{padding:'0 16px'}}>
                    <div className="pf-card-row">
                        <span style={{fontSize:'16px', fontWeight:500}}>Help Center</span>
                        <ChevronLeft style={{transform:'rotate(180deg)', color:'#9ca3af', width:'20px'}} />
                    </div>
                    <div className="pf-card-row">
                        <span style={{fontSize:'16px', fontWeight:500}}>Terms of Service</span>
                        <ChevronLeft style={{transform:'rotate(180deg)', color:'#9ca3af', width:'20px'}} />
                    </div>
                </div>
                
                <button style={{width:'100%', padding:'16px', background:'transparent', border:'none', color:'#ef4444', fontWeight:'600', fontSize:'16px', cursor:'pointer', marginTop:'16px'}}>Log Out</button>

            </div>
            {renderBottomNav('profile')}
        </div>
    );

    // Shared Bottom Navigation
    const renderBottomNav = (activeTab) => (
        <div className="pf-bottom-nav">
            <button className={`pf-nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}>
                <MenuIcon name="home" active={activeTab === 'home'} />
                <span className="pf-tiny" style={{color: activeTab==='home'?'#2563eb':'inherit'}}>Home</span>
            </button>
            <button className={`pf-nav-item ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => navigate('discover')}>
                <MenuIcon name="discover" active={activeTab === 'discover'} />
                <span className="pf-tiny" style={{color: activeTab==='discover'?'#2563eb':'inherit'}}>Discover</span>
            </button>
            <button className={`pf-nav-item ${activeTab === 'watchlist' ? 'active' : ''}`} onClick={() => navigate('watchlist')}>
                <MenuIcon name="watchlist" active={activeTab === 'watchlist'} />
                <span className="pf-tiny" style={{color: activeTab==='watchlist'?'#2563eb':'inherit'}}>Watchlist</span>
            </button>
            <button className={`pf-nav-item ${activeTab === 'learn' ? 'active' : ''}`} onClick={() => navigate('learn')}>
                <MenuIcon name="learn" active={activeTab === 'learn'} />
                <span className="pf-tiny" style={{color: activeTab==='learn'?'#2563eb':'inherit'}}>Learn</span>
            </button>
        </div>
    );

    return (
        <div className="pocketful-phone-frame">
            {currentScreen === 'splash' && renderSplash()}
            {currentScreen === 'home' && renderHome()}
            {currentScreen === 'discover' && renderDiscover()}
            {currentScreen === 'search' && renderSearch()}
            {currentScreen === 'stock_detail' && renderStockDetail()}
            {currentScreen === 'watchlist' && renderWatchlist()}
            {currentScreen === 'learn' && renderLearn()}
            {currentScreen === 'profile' && renderProfile()}
        </div>
    );
};

export default PocketfulPrototype;
