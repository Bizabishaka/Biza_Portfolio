export default function Card({ title, desc, icon: Icon, color }) {
  return (
    <div className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.03]">

      {/* ICON BADGE */}
      <div className="w-12 h-12 flex items-center justify-center rounded-xl 
                      bg-white/10 border border-white/20 backdrop-blur-md mb-4">

        <Icon className={`w-6 h-6 ${color} transition-transform duration-300 group-hover:scale-110`} />
      </div>

      {/* TITLE */}
      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      {/* DESC */}
      <p className="mt-2 text-white/80">
        {desc}
      </p>
    </div>
  );
}