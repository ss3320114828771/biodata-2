export default function Projects() {
  const natureImages = ['n1.jpeg', 'n2.jpeg', 'n3.jpeg']; // Place in /public

  return (
    <div className="max-w-6xl mx-auto p-10">
      <h2 className="text-4xl font-bold mb-10">Project Showcase</h2>
      
      {/* YouTube Section */}
      <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mb-16">
        <iframe 
          className="w-full h-full"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
          title="YouTube video player" 
          allowFullScreen
        ></iframe>
      </div>

      {/* Nature Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {natureImages.map((img, i) => (
          <div key={i} className="group relative h-64 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all" />
            <img src={img} alt="Nature" className="w-full h-full object-cover transform group-hover:scale-110 transition-duration-500" />
          </div>
        ))}
        <img src="/sss.jpeg" alt="Work" className="rounded-2xl object-cover h-64 w-full" />
      </div>
    </div>
  );
}