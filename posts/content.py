"""Launch posts for Bazaar Buzz. Evergreen topics only, so nothing goes stale before posting.

Each post is a carousel: a cover slide, then content slides. `order` is the posting order;
Instagram shows newest first, so "Welcome" is posted last and lands top-left on the grid.
"""

HANDLE = "@bazaaar.buzz"

DISCLAIMER = ("For education only. Not investment advice. Bazaar Buzz is not registered with SEBI. "
              "Do your own research or consult a SEBI-registered adviser.")

CANDLE_SVG = """
<svg viewBox="0 0 600 560" width="600" height="560" xmlns="http://www.w3.org/2000/svg">
  <line x1="200" y1="40" x2="200" y2="520" stroke="#16C784" stroke-width="10" stroke-linecap="round"/>
  <rect x="140" y="140" width="120" height="260" rx="10" fill="#16C784"/>
  <g font-family="Avenir Next, Helvetica Neue, Arial" font-size="34" font-weight="600" fill="#F5F7FA">
    <line x1="215" y1="40" x2="330" y2="40" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="8 8"/>
    <text x="345" y="52">High</text>
    <line x1="270" y1="140" x2="330" y2="140" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="8 8"/>
    <text x="345" y="152">Close</text>
    <line x1="270" y1="400" x2="330" y2="400" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="8 8"/>
    <text x="345" y="412">Open</text>
    <line x1="215" y1="520" x2="330" y2="520" stroke="#FF9F1C" stroke-width="4" stroke-dasharray="8 8"/>
    <text x="345" y="532">Low</text>
  </g>
</svg>"""

POSTS = [
    {
        "order": 1, "slug": "market-hours", "tag": "BASICS",
        "title": "When is the Indian stock market open?",
        "subtitle": "Trading hours, the pre-open session and how the closing price is set",
        "slides": [
            {"heading": "Normal trading hours",
             "points": ["Monday to Friday", "9:15 AM to 3:30 PM (IST)", "Closed on weekends and exchange holidays"]},
            {"heading": "Pre-open session: 9:00 to 9:15 AM",
             "points": ["9:00 to 9:08: orders are placed, nothing trades yet",
                        "Then the exchange finds one fair opening price",
                        "This helps avoid wild price jumps right at the open"]},
            {"heading": "The closing price is NOT the last trade",
             "points": ["On NSE, it's the weighted average price of the last 30 minutes (3:00 to 3:30 PM)",
                        "That makes the close harder to manipulate with one big last-second trade"]},
            {"heading": "Save this 📌",
             "points": ["NSE and BSE publish their holiday list every year",
                        "Follow us and we'll remind you before every market holiday"]},
        ],
        "caption": ("Ever wondered why your stock 'closed' at a price nobody traded at? 🤔\n\n"
                    "Indian markets trade 9:15 AM to 3:30 PM, Monday to Friday. Before that there's a "
                    "15-minute pre-open session, and the closing price is an average of the last 30 minutes.\n\n"
                    "Swipe to learn how the market day actually works ➡️\n\n"
                    "Source: NSE (nseindia.com), market timings & closing price methodology."),
        "hashtags": "#stockmarketindia #sharemarket #nse #bse #stockmarketbasics #investingforbeginners #bazaarbuzz",
    },
    {
        "order": 2, "slug": "sensex-vs-nifty", "tag": "BASICS",
        "title": "Sensex vs Nifty 50: what's the difference?",
        "subtitle": "The two numbers you hear on the news every day, explained",
        "slides": [
            {"heading": "First: what's an index?",
             "points": ["A basket of big companies' stocks",
                        "Its value shows how the market is doing overall",
                        "Like a thermometer for the market"]},
            {"heading": "Sensex vs Nifty 50",
             "points": ["Sensex: BSE's index of 30 large companies",
                        "Nifty 50: NSE's index of 50 large companies",
                        "Sensex is older (1986), Nifty 50 came in 1996"]},
            {"heading": "Why they move together",
             "points": ["Many of the same giant companies are in both",
                        "Both give more weight to bigger companies (free-float market cap)",
                        "So most days, both go up or down together"]},
            {"heading": "\"Sensex up 500 points!\" 🤔",
             "points": ["Points sound big, but look at the % change",
                        "500 points at 80,000 is about 0.6%",
                        "% tells you the real size of the move"]},
        ],
        "caption": ("Sensex or Nifty, which one should you follow? Both! 📊\n\n"
                    "Sensex tracks 30 big companies on BSE; Nifty 50 tracks 50 on NSE. They usually move "
                    "together because the biggest companies are in both.\n\n"
                    "Pro tip: always look at the % change, not just points.\n\n"
                    "Source: BSE (bseindia.com), NSE Indices (niftyindices.com)."),
        "hashtags": "#sensex #nifty50 #stockmarketindia #sharemarket #indexfunds #stockmarketbasics #bazaarbuzz",
    },
    {
        "order": 3, "slug": "candlestick", "tag": "BASICS",
        "title": "How to read a candlestick in 30 seconds",
        "subtitle": "The building block of every stock chart",
        "slides": [
            {"heading": "One candle = one time period", "svg": CANDLE_SVG,
             "points": ["Could be 1 minute, 1 day or 1 week"]},
            {"heading": "Green vs red",
             "points": ["🟢 Green: price closed HIGHER than it opened",
                        "🔴 Red: price closed LOWER than it opened"]},
            {"heading": "Body vs wick",
             "points": ["Body: the distance between open and close",
                        "Wicks: the highest and lowest prices in that period",
                        "Long wick = price went there but got pushed back"]},
            {"heading": "Remember",
             "points": ["Candles show what already happened",
                        "Patterns are not predictions",
                        "Never trade on one candle alone"]},
        ],
        "caption": ("Charts look scary until you know this one thing 🕯️\n\n"
                    "Each candle shows 4 prices: open, high, low and close. Green = closed up, red = closed down.\n\n"
                    "Save this for when you open your first chart 📌"),
        "hashtags": "#candlestick #technicalanalysis #stockmarketindia #chartreading #sharemarket #learntrading #bazaarbuzz",
    },
    {
        "order": 4, "slug": "who-is-sebi", "tag": "SEBI",
        "title": "Who is SEBI and why should you care?",
        "subtitle": "The referee of India's share market",
        "slides": [
            {"heading": "SEBI in one line",
             "points": ["Securities and Exchange Board of India",
                        "India's market regulator, based in Mumbai",
                        "Set up in 1988, given legal powers by the SEBI Act, 1992"]},
            {"heading": "What SEBI does",
             "points": ["Protects investors like you",
                        "Makes rules for exchanges, brokers, mutual funds and IPOs",
                        "Investigates and punishes fraud and insider trading"]},
            {"heading": "Why its rules matter to you",
             "points": ["New SEBI rules can change F&O trading, IPO applications or mutual fund costs",
                        "We'll explain every important SEBI change in simple words"]},
            {"heading": "Got a complaint?",
             "points": ["SEBI's SCORES portal (scores.sebi.gov.in)",
                        "Use it for unresolved complaints against brokers and listed companies",
                        "Always complain to the broker or company first"]},
        ],
        "caption": ("Every game needs a referee. For India's share market, that's SEBI 🧑‍⚖️\n\n"
                    "SEBI makes the rules for brokers, IPOs and mutual funds, and goes after fraud. "
                    "When SEBI changes a rule, it can directly affect your money. We'll break down every big one.\n\n"
                    "Source: SEBI (sebi.gov.in)."),
        "hashtags": "#sebi #stockmarketindia #sharemarket #investorawareness #ipo #mutualfunds #bazaarbuzz",
    },
    {
        "order": 5, "slug": "cpi-inflation", "tag": "DATA",
        "title": "What is CPI inflation?",
        "subtitle": "The number that decides whether your EMI goes up or down",
        "slides": [
            {"heading": "CPI = Consumer Price Index",
             "points": ["Tracks the prices of a basket of things families buy",
                        "Food, fuel, rent, clothes, transport, health and more"]},
            {"heading": "Inflation in one example",
             "points": ["Basket cost ₹100 last year", "Same basket costs ₹105 today",
                        "→ Inflation = 5%"]},
            {"heading": "Who publishes it?",
             "points": ["The National Statistics Office (NSO), under the Ministry of Statistics (MoSPI)",
                        "Released every month"]},
            {"heading": "Why markets care",
             "points": ["RBI's target: keep CPI inflation at 4% (it can range from 2% to 6%)",
                        "High inflation → interest rates may stay high",
                        "Low inflation → room for rate cuts"]},
        ],
        "caption": ("Why does everything feel more expensive every year? That's inflation 📈\n\n"
                    "India measures it with the Consumer Price Index (CPI). RBI aims to keep it around 4%, "
                    "and that target drives interest rates, and with them your loans, FDs and the stock market.\n\n"
                    "We'll explain every new inflation number when it comes out. Follow so you don't miss it.\n\n"
                    "Source: MoSPI (mospi.gov.in), RBI (rbi.org.in)."),
        "hashtags": "#inflation #cpi #rbi #economy #stockmarketindia #personalfinance #bazaarbuzz",
    },
    {
        "order": 6, "slug": "repo-rate", "tag": "RBI",
        "title": "Repo rate, explained simply",
        "subtitle": "Why one RBI number changes your loan EMI",
        "slides": [
            {"heading": "What is the repo rate?",
             "points": ["The interest rate at which the RBI lends money to banks for a short time",
                        "Think of it as the 'base price' of money in India"]},
            {"heading": "Who decides it?",
             "points": ["The Monetary Policy Committee (MPC)",
                        "6 members: 3 from RBI, 3 appointed by the government",
                        "Meets at least 4 times a year, usually every 2 months"]},
            {"heading": "Cut ⬇️ vs hike ⬆️",
             "points": ["Cut: loans can get cheaper, EMIs may fall, FD rates may fall too",
                        "Hike: loans get costlier, FD rates may rise, helps cool inflation"]},
            {"heading": "Why markets care",
             "points": ["Cheaper borrowing can help company profits",
                        "Most sensitive sectors: banks, NBFCs, real estate, autos",
                        "We cover every MPC decision. Follow to stay updated"]},
        ],
        "caption": ("RBI changes one number and millions of EMIs change. That number is the repo rate 🏦\n\n"
                    "It's the rate at which RBI lends to banks. When it falls, loans usually get cheaper; "
                    "when it rises, loans get costlier and FD rates often go up.\n\n"
                    "Swipe to see who decides it and why the stock market watches it ➡️\n\n"
                    "Source: RBI (rbi.org.in), Monetary Policy Framework."),
        "hashtags": "#reporate #rbi #rbipolicy #emi #stockmarketindia #economy #bazaarbuzz",
    },
    {
        "order": 7, "slug": "gmp-not-guarantee", "tag": "IPO",
        "title": "IPO GMP is not a guarantee",
        "subtitle": "Why the 'grey market premium' can fool you",
        "slides": [
            {"heading": "What is GMP?",
             "points": ["Grey Market Premium: an unofficial price for IPO shares before they list",
                        "It's NOT regulated by SEBI or the stock exchanges"]},
            {"heading": "Why it can mislead",
             "points": ["No official data. Anyone can quote a number",
                        "It changes fast with hype and mood",
                        "Listing price can be far from GMP, up or down"]},
            {"heading": "Check these instead",
             "points": ["The RHP: business, financials and risks",
                        "Official subscription data on NSE/BSE",
                        "How it's priced compared to listed rivals (in the RHP)"]},
            {"heading": "Bottom line",
             "points": ["GMP is gossip, not data", "Read the RHP before you apply"]},
        ],
        "caption": ("\"GMP is ₹100, listing gain pakka!\" Not so fast 🚩\n\n"
                    "Grey Market Premium is unofficial and unregulated, and it often turns out wrong. "
                    "Official subscription data and the company's RHP tell you far more.\n\n"
                    "Save this before the next hot IPO 📌\n\n"
                    "Sources: SEBI investor awareness, NSE/BSE IPO pages."),
        "hashtags": "#ipo #gmp #ipoalert #stockmarketindia #sharemarket #investorawareness #bazaarbuzz",
    },
    {
        "order": 8, "slug": "how-ipo-works", "tag": "IPO",
        "title": "How an IPO works, step by step",
        "subtitle": "From SEBI filing to listing day",
        "slides": [
            {"heading": "1. Company files a DRHP",
             "points": ["Draft Red Herring Prospectus, filed with SEBI",
                        "Explains the business, finances, risks and use of money",
                        "Anyone can read it on the SEBI website"]},
            {"heading": "2. SEBI review → RHP",
             "points": ["SEBI reviews the draft and gives its observations",
                        "The company then files the RHP with the price band and dates"]},
            {"heading": "3. You apply",
             "points": ["The IPO is usually open for 3 working days",
                        "Apply through your broker app using UPI (ASBA)",
                        "Your money is blocked, not taken, until allotment"]},
            {"heading": "4. Allotment & listing",
             "points": ["Allotment is finalised after the IPO closes",
                        "Shares list on T+3: 3 working days after closing",
                        "Not allotted? The blocked money is released"]},
            {"heading": "Before you apply, check",
             "points": ["What does the company actually do?",
                        "Fresh issue (money goes to the company) or offer for sale (money goes to existing owners)?",
                        "The 'Risk Factors' section of the RHP"]},
        ],
        "caption": ("Applying for your first IPO? Here's the whole journey in 5 slides 🚀\n\n"
                    "DRHP → SEBI review → RHP → bidding → allotment → listing on T+3. "
                    "Your money is only blocked, not deducted, until you get shares.\n\n"
                    "We post every upcoming IPO with dates, price band and what the company does. Follow 🔔\n\n"
                    "Source: SEBI ICDR Regulations & T+3 listing circular (sebi.gov.in)."),
        "hashtags": "#ipo #ipoindia #upcomingipo #stockmarketindia #sharemarket #investingforbeginners #bazaarbuzz",
    },
    {
        "order": 9, "slug": "welcome", "tag": "START HERE",
        "title": "Welcome to Bazaar Buzz 📣",
        "subtitle": "India's share market, explained in plain words",
        "slides": [
            {"heading": "What you'll get here",
             "points": ["🔔 Every IPO: dates, price band and what the company does",
                        "🏦 RBI & SEBI decisions, made simple",
                        "📈 Inflation, Budget and big news that moves markets",
                        "⏱️ Daily market wrap in 60 seconds"]},
            {"heading": "What you WON'T get",
             "points": ["❌ Buy/sell tips", "❌ Target prices", "❌ 'Guaranteed returns'",
                        "✅ We explain. You decide."]},
            {"heading": "How we make content",
             "points": ["AI helps us create our videos and graphics",
                        "Every number comes from official sources: NSE, BSE, RBI, SEBI, MoSPI",
                        "Sources are listed in every caption"]},
            {"heading": "Join the buzz 🐝",
             "points": ["Follow + turn on notifications 🔔",
                        "Comment the topic you want us to explain next 👇"]},
        ],
        "caption": ("Namaste! 🙏 Welcome to Bazaar Buzz 📣\n\n"
                    "India's share market, explained in plain words: IPOs, RBI and SEBI updates, "
                    "inflation, the Budget and the news that moves your money.\n\n"
                    "No tips. No hype. Just facts from official sources.\n\n"
                    "👇 Comment what you want us to explain next!"),
        "hashtags": "#bazaarbuzz #stockmarketindia #sharemarket #ipo #rbi #sebi #investing",
    },
]
