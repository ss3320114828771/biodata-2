import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 perspective-1000">
      <div className="relative group preserve-3d transition-transform duration-500 hover:rotate-y-12 hover:rotate-x-12">
        <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-2xl">
          <Image 
            src="/sajid.jpeg" 
            alt="Sajid" 
            width={200} height={200} 
            className="rounded-2xl mx-auto shadow-lg mb-6"
          />
          <h2 className="text-4xl font-extrabold text-center">Sajid's Portfolio</h2>
          <p className="text-center mt-4 text-white/80">Professional Developer & Creator</p>
          
          <div className="mt-8 flex gap-4 justify-center">
            <button className="bg-linear-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
              View Work
            </button>
            <button className="bg-linear-to-r from-blue-500 to-cyan-500 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}