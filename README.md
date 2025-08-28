
# Crypto Dashboard

A modern, responsive cryptocurrency dashboard built with **Next.js 14**, **React**, and **TypeScript**, empowering users to track prices, market data, and manage their watchlist with intuitive search and advanced filtering.

***

## 🧰 Technologies Used

- **Next.js 14** — React framework for server & client rendering, file-based routing, built-in API routes, and optimized image handling.
- **React 18** — UI library for building component-based interactive user interfaces.
- **TypeScript** — Typed superset of JavaScript to catch errors early and improve developer experience.
- **Tailwind CSS v3** — Utility-first CSS framework for rapid styling with responsive and dark mode support.
- **shadcn/ui** — Modular, accessible, and customizable UI components built with Tailwind CSS.
- **Recharts** — Composable charting library used for financial data visualization (price and volume charts).
- **Axios** — HTTP client for API requests to CoinGecko.
- **React Hot Toast** — Notification system for user feedback (success, error, info).
- **lucide-react** — Icon set used for UI embellishments.

***

## ⚙️ Features

- **Real-time market data** for over 250 cryptocurrencies.
- **Search and filtering** by name, symbol, market capitalization, and price changes.
- **Advanced filtering UI** with range inputs, dropdowns, and quick filter buttons.
- **Detailed coin pages** showing price, rank, market cap, supply, and interactive charts.
- **Watchlist management** persisted in localStorage for easy access to favorite coins.
- **Responsive design** with mobile-first layouts and dark/light theme support.
- **Performance optimizations**: data fetching minimization, debouncing, code splitting.
- **Error handling and loading states**: skeleton loaders, toast notifications, retry options.

***

## 🗂 Project Structure

```
/app
 ├─ /coin/[id]                      # Dynamic coin detail pages
 ├─ /watchlist                     # User’s saved coins
 ├─ /components                    # UI components & custom hooks
 ├─ /utils                         # API clients, formatters, utilities
 ├─ /types                         # TypeScript interfaces & types
 ├─ /ui                           # shadcn/ui component wrappers
 ├─ layout.tsx                    # Root app layout and theme provider
 ├─ page.tsx                     # Home page with market overview & list
```

***

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn package manager

### Installation

```bash
git clone https://github.com/yourname/crypto-dashboard.git
cd crypto-dashboard
npm install
npm run dev
```

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_COINGECKO_API_KEY=your_api_key_here
```

***

## 📈 How It Works

- Uses **CoinGecko API** to fetch cryptocurrency prices and market data.
- Leverages **React hooks** (`useState`, `useEffect`, `useCallback`) to manage data fetching, loading/error states, and user interaction.
- Implements **debounced search** to minimize API calls and improve UX.
- Applies **filtering logic** based on search query, market cap range, and price change selection.
- Uses **shadcn/ui & Tailwind CSS** for consistent, accessible UI components.
- Incorporates **Recharts** to visualize price and volume trends.

***

## 💡 Development Practices

- Full **TypeScript** type safety for API data and component props.
- Reusable, pure React components.
- Centralized **formatter utility** for consistent currency, percentages, and supply display formatting.
- Uses **`cn` utility with clsx and tailwind-merge** for clean, conflict-free class names.
- State management without external libraries — relies on React hooks and context for simplicity.
- Accessibility and responsive design baked into styles and components.
- Notifications and feedback integrated using **react-hot-toast**.

***

## 🧪 Testing & Quality

- Code checked with **ESLint** and **Prettier** for style and formatting.
- Type safety enforced via TypeScript compiler.
- Manual testing for core user flows: searching, filtering, watchlist management, and chart interactions.

***

## Future Improvements

- Integrate **user authentication** to sync watchlists across devices.
- Introduce **server-side caching** to reduce API calls.
- Enhance charts with **candlestick and comparison views**.
- Implement **real-time updates** with WebSocket or push notifications.
- Expand **news and sentiment analysis** integration.

***

## 📝 License

MIT License. See LICENSE file for details.

***

## 🤝 Contribution

Feel free to fork and submit pull requests. Open issues for bugs or feature requests.

***

## 📞 Contact



***

**Thank you for checking out the Crypto Dashboard project!** 🚀

***


[8](https://gist.github.com/martensonbj/6bf2ec2ed55f5be723415ea73c4557c4)
[9](https://app.unpkg.com/react-component-template@0.1.10/files/README.md)
[10](https://karmanivero.us/react-component-npm-package-template/)
