# Multi-API Dashboard with React Query

A modern React application that demonstrates fetching and displaying data from 3 different public APIs using React Query (TanStack Query). The application showcases best practices for server-state management, caching, error handling, and responsive UI design.

## 🎯 Features

### Core Features
- ✅ **React Query Integration**: Efficient server-state management with automatic caching
- ✅ **3 Public APIs**: JSONPlaceholder (Posts), Fake Store API (Products), Random User API (Users)
- ✅ **Loading States**: Beautiful loading spinners while data is being fetched
- ✅ **Error Handling**: Graceful error messages for failed requests
- ✅ **Search & Filter**: Real-time search functionality for posts and products
- ✅ **Category Filter**: Filter products by category
- ✅ **Pagination**: Post pagination with previous/next navigation
- ✅ **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- ✅ **Responsive Design**: Mobile-first responsive layout
- ✅ **React Query DevTools**: Development tools for debugging queries
- ✅ **Professional Styling**: Modern CSS with smooth transitions and hover effects

### API Sections

#### 1. JSONPlaceholder Posts (📝)
- Displays paginated posts with titles and bodies
- Real-time search across post titles and content
- Shows post ID
- Pagination (5 posts per page)
- Smooth transitions and hover effects

#### 2. Fake Store Products (🛍️)
- Displays products in a responsive grid
- Product images with fallback styling
- Category, title, description, price, and ratings
- Search functionality across product titles
- Filter by product categories
- Price display with star ratings
- Smooth hover effects with scale animation

#### 3. Random User API (👥)
- Displays user cards with profile information
- User avatars with blue border styling
- Complete user information: email, phone, location, username
- Search by name, email, or country
- Refresh button to load new users
- Responsive grid layout

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TanStack Query v5** - Server-state management
- **React Query DevTools** - Development tools
- **Axios** - HTTP client for API calls
- **Lucide React** - Icon library
- **Modern CSS** - Custom styling with CSS variables
- **LocalStorage** - Theme persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation with dark mode toggle
│   ├── Common.jsx          # Shared UI components (loading, error, empty)
│   ├── Posts.jsx           # JSONPlaceholder posts component
│   ├── Products.jsx        # Fake Store products component
│   └── Users.jsx           # Random User API component
├── services/
│   ├── posts.js            # Posts API service
│   ├── products.js         # Products API service
│   └── users.js            # Users API service
├── hooks/
│   └── useTheme.js         # Dark mode theme hook
├── App.jsx                 # Main app with React Query provider
├── index.css               # Global styles
├── main.jsx                # React entry point
└── App.css                 # App styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:5174` (or another available port).

### Build for Production

```bash
npm run build
```

This generates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Styling

The application uses modern CSS with:
- **CSS Variables**: For theme colors and consistent styling
- **Dark Mode**: Full dark theme support with automatic persistence
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px
- **Smooth Transitions**: All color and state changes animated smoothly
- **Hover Effects**: Interactive elements with scale and shadow effects
- **Grid Layouts**: Responsive grid for products and users

## 🔧 React Query Configuration

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,        // 5 minutes
      gcTime: 1000 * 60 * 10,           // 10 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

### Key Features:
- **Automatic Caching**: Data is cached for 5 minutes
- **Garbage Collection**: Unused data is cleaned up after 10 minutes
- **Retry Logic**: Failed requests retry once
- **No Refetch on Focus**: Window focus doesn't trigger refetches
- **DevTools**: Access via React Query DevTools for debugging

## 🔍 Search & Filter Features

### Posts Search
- Search by post title or body content
- Real-time filtering
- Case-insensitive search

### Products Filter
- Search by product title
- Filter by product category
- Combine search and category filters

### Users Search
- Search by first name, last name, email, or country
- Real-time filtering
- Refresh button to load new users

## 🌙 Dark Mode

- **Toggle**: Click the moon/sun icon in the navbar
- **Persistence**: Theme preference saved to localStorage
- **Smooth Transitions**: All color changes animated smoothly
- **Full Coverage**: All UI elements properly styled for dark mode

## 📊 API Endpoints Used

1. **JSONPlaceholder**
   - Posts: `https://jsonplaceholder.typicode.com/posts`

2. **Fake Store API**
   - Products: `https://fakestoreapi.com/products`
   - Categories: `https://fakestoreapi.com/products/categories`
   - Products by Category: `https://fakestoreapi.com/products/category/{category}`

3. **Random User API**
   - Users: `https://randomuser.me/api/?results={count}`

## 🎯 Key React Query Concepts Demonstrated

1. **useQuery**: For fetching data (posts, products, users)
2. **Query Keys**: Proper query key structure for caching
3. **Dependent Queries**: Search functionality based on user input
4. **Automatic Refetching**: Queries refetch at appropriate intervals
5. **Error Handling**: Graceful error states
6. **Loading States**: UI feedback during data fetching
7. **DevTools**: Inspect query state and behavior

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above (3-column grids)
- **Tablet**: 768px - 1199px (2-column grids)
- **Mobile**: Below 768px (1-column layouts, vertical buttons)

## 🎨 Color Scheme

### Light Mode
- Primary: `#3b82f6` (Blue)
- Secondary: `#a855f7` (Purple)
- Accent: `#ec4899` (Pink)
- Background: `#ffffff`
- Text: `#1f2937`

### Dark Mode
- Background: `#111827`
- Text: `#f3f4f6`
- Borders: `#374151`

## 🚀 Performance Optimizations

1. **Query Caching**: Automatic caching prevents unnecessary API calls
2. **Lazy Evaluation**: Components only render when needed
3. **Memoization**: useMemo for filtered data
4. **Production Build**: Optimized bundle size (~90KB gzipped)
5. **No Refetch on Focus**: Prevents excessive API calls

## 🐛 Common Issues & Solutions

### Port Already in Use
If port 5173 is in use, Vite automatically tries the next available port.

### API Not Loading
- Check browser console for network errors
- Verify internet connection
- Check if APIs are accessible (they may have rate limits)

### Dark Mode Not Persisting
- Check if localStorage is enabled
- Clear browser cache and reload

## 📚 Learning Resources

- [React Query Documentation](https://tanstack.com/query/latest)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [API Documentation](https://jsonplaceholder.typicode.com/)

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a demonstration of modern React patterns and best practices with React Query.

---

**Happy Coding! 🎉**
