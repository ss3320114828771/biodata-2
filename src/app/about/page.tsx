import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 perspective-1000">
      {/* Main 3D Container */}
      <div className="relative w-full max-w-5xl bg-white/5 backdrop-blur-xl border border-white/20 rounded-[40px] p-8 md:p-16 shadow-2xl transform transition-transform duration-700 hover:rotate-y-2 preserve-3d">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: 3D Image Frame */}
          <div className="relative group">
            {/* Multi-colored glowing aura behind image */}
            <div className="absolute -inset-1 bg-linear-to-r from-pink-600 via-purple-600 to-blue-600 rounded-[30px] blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            
            <div className="relative bg-black rounded-[30px] overflow-hidden aspect-square shadow-2xl">
              <Image 
                src="/sajid.jpeg" 
                alt="Sajid" 
                fill
                className="object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col space-y-6">
            <h2 className="text-5xl font-black bg-clip-text text-transparent bg-linear-to-r from-yellow-400 via-red-500 to-pink-500">
              About Me
            </h2>
            
            <p className="text-lg text-gray-200 leading-relaxed italic">
              "Building digital experiences with passion and precision."
            </p>

            <div className="space-y-4 text-gray-300">
              <p>
                Hello! I am a professional developer specializing in creating high-performance, 
                visually stunning web applications. By blending technical expertise with 
                creative design, I turn complex ideas into seamless digital realities.
              </p>
              <p>
                I focus on **Next.js**, **Tailwind CSS**, and **TypeScript** to build 
                scalable solutions that don't just work—they inspire.
              </p>
            </div>

            {/* Multi-colored Rounded Buttons Area */}
            <div className="flex flex-wrap gap-4 pt-6">
              <button className="bg-linear-to-br from-cyan-400 to-blue-600 text-white font-bold py-4 px-8 rounded-2xl hover:rounded-[35px] transition-all duration-300 shadow-lg hover:shadow-cyan-500/50">
                Download CV
              </button>
              
              <button className="bg-linear-to-br from-purple-500 to-indigo-700 text-white font-bold py-4 px-8 rounded-2xl hover:rounded-[35px] transition-all duration-300 shadow-lg hover:shadow-purple-500/50">
                My Skills
              </button>
            </div>
          </div>
          
        </div>

        {/* Decorative Floating Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>
    </div>
  );
}