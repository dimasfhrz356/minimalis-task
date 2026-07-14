import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ProductDetail } from './pages/ProductDetail';
import { Profile, Cart } from './pages/MiscPages';
import { ProtectedRoute } from './components/ProtectedRoute';
import { RequireAuth } from './components/RequireAuth';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <Home /> },
          { path: 'product/:id', element: <ProductDetail /> },
          { path: 'cart', element: <Cart /> },
          { path: 'profile', element: <Profile /> },
        ],
      }
    ]
  }
]);
