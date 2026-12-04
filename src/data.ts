import type { Biodata } from './types'

export const biodata: Biodata = {
  name: 'Anif Fakturesa',
  role: 'Pelajar',
  location: 'Blitar, Indonesia',
  description:
    'Saya senang belajar hal baru, mencoba ide kreatif, dan mengembangkan kemampuan setiap hari.',
  email: 'fakturesaa@gmial.com',
  details: [
    { label: 'Nama lengkap', value: 'Anif Fakturesa Ravael' },
    { label: 'Asal', value: 'Blitar, Jawa Timur, Indonesia' },
    { label: 'Pendidikan', value: 'SMK PGRI Wlingi' },
  ],
  interests: ['Musik', 'Coding', 'Teknologi'],
  skills: [
    { name: 'PHP', note: 'Backend' },
    { name: 'SQL', note: 'Database' },
    { name: 'AI', note: 'Tools & Exploration' },
    { name: 'Laravel', note: 'Backend' },
    { name: 'React', note: 'Frontend' },
    { name: 'TypeScript', note: 'Frontend' },
  ],
  projects: [
    {
      name: 'Inventaris Barang',
      description:
        'Aplikasi manajemen inventaris barang untuk memudahkan pencatatan, pengelolaan, dan pemantauan stok secara terstruktur.',
      tags: ['WEB APP', 'BOOTSTRAP', 'DASHBOARD'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project1.png',
      imageAlt: 'Tampilan dashboard aplikasi Inventaris Barang',
    },
    {
      name: 'Hoax Guard',
      description:
        'Website untuk memeriksa hoaks melalui teks, tautan, atau gambar. Dibuat dengan bantuan AI Studio.',
      tags: ['PUBLIC', 'AI STUDIO'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project2.jpg',
      imageAlt: 'Tampilan halaman analisis Hoax Guard',
    },
    {
      name: 'Website Kelas',
      description:
        'Website kelas XIRPL1 yang dibuat bersama teman, dengan halaman Home, Gallery, Information, Members, dan Chat.',
      tags: ['WEB APP', 'SCHOOL'],
      image: 'https://portofolio-three-kappa-73.vercel.app/Project3.jpg',
      imageAlt: 'Halaman utama website kelas XIRPL1',
    },
  ],
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/Fakturesaa' },
    { name: 'Instagram', url: 'https://instagram.com/fakturesaa' },
  ],
}
