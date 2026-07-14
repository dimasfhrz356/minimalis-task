import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './store/auth';
import { CartProvider } from './store/cart';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  );
}
