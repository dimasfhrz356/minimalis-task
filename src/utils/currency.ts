export function formatRupiah(value: number) {
  // Anggap nilai sumber dari DummyJSON adalah dalam USD; konversi ke IDR menggunakan kurs asumsi 1 USD = 15000 IDR
  const idr = Math.round(value * 15000);
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(idr);
}
