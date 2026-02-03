import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="text-center py-6">
          <h1 className="text-3xl font-bold mb-4">بسم اللہ الرحمٰن الرحیم</h1>
          <nav className="flex justify-center gap-6">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <a key={item} href={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                 className="px-6 py-2 rounded-full border border-white/30 backdrop-blur-md hover:bg-white hover:text-black transition-all">
                {item}
              </a>
            ))}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}