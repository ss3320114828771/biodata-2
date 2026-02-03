const socials = [
  { name: 'GitHub', color: 'bg-gray-800', link: '#' },
  { name: 'YouTube', color: 'bg-red-600', link: '#' },
  { name: 'WhatsApp', color: 'bg-green-500', link: '#' },
  { name: 'Facebook', color: 'bg-blue-600', link: '#' },
];

export default function Contact() {
  return (
    <div className="flex flex-col items-center py-20">
      <h2 className="text-5xl font-black mb-12">Get In Touch</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.link}
            className={`${social.color} px-10 py-5 rounded-2xl shadow-xl hover:-translate-y-2 transition-all flex items-center gap-3 font-bold text-xl`}
          >
            {social.name}
          </a>
        ))}
      </div>
    </div>
  );
}