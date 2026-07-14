import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../store/auth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Mail, Lock, User } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({ name: '', email: '', password: '' });

  const validate = () => {
    let valid = true;
    const newErrors = { name: '', email: '', password: '' };

    if (!form.name.trim()) {
      newErrors.name = 'Nama harus diisi';
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      newErrors.email = 'Format email tidak valid';
      valid = false;
    }

    if (form.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      login(form.name, form.email);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 rounded-[2rem] p-8 shadow-[0_40px_120px_rgba(15,23,42,0.08)] border border-slate-200">
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-slate-900 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-slate-200/80">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Selamat Datang</h1>
          <p className="text-slate-500 text-sm">Masuk untuk melihat katalog produk dan detailnya.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Nama Lengkap"
            placeholder="Nama Lengkap"
            icon={<User className="w-5 h-5" />}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={errors.name}
          />
          <Input
            label="Alamat Email"
            type="email"
            placeholder="email@contoh.com"
            icon={<Mail className="w-5 h-5" />}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock className="w-5 h-5" />}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />
          <Button type="submit" fullWidth className="mt-2">
            Masuk
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Masukkan informasi yang benar untuk melanjutkan. Sesi disimpan secara lokal untuk demo.
        </p>
      </div>
    </div>
  );
}
