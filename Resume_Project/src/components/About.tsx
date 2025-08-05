export function About() {
  return (
    <section className="my-16 px-4">
      <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-6">
        เกี่ยวกับฉัน
      </h2>
      <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-xl shadow-xl">
        <p className="text-gray-300 leading-relaxed text-lg">
          ฉันเป็นนักพัฒนา Backend และ AI Developer ที่มีความหลงใหลในระบบเบื้องหลังและเทคโนโลยีปัญญาประดิษฐ์
  มีประสบการณ์ในการพัฒนา REST API, ระบบ RAG, LLM integration และ deployment ด้วย Python, Node.js และ Docker
        </p>
      </div>
    </section>
  );
}
