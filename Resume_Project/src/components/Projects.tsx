type Project = {
    title: string;
    description: string;
    link?: string;
};

const projects: Project[] = [
    {
        title: "Writer Assistant",
        description: "เว็บเขียนนิยายที่ใช้ AI ช่วยวิเคราะห์และแนะนำพล็อต พร้อมระบบ RAG สำหรับการค้นหาข้อมูล",
        link: "https://yourprojectlink.com",
    },
    {
        title: "Game AFK Bot",
        description: "ระบบช่วยเล่นเกม Roblox แบบอัตโนมัติ โดยใช้ Python และ Auto Clicker",
    },
];

export function Projects() {
    return (
        <section className="my-16 px-4">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-8">
                โปรเจกต์เด่น
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
                {projects.map((proj, idx) => (
                    <div key={idx} className="group bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300">
                        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-3">
                            {proj.title}
                        </h3>
                        <p className="text-gray-300 mb-4">{proj.description}</p>
                        {proj.link && (
                            <a
                                href={proj.link}
                                target="_blank"
                                className="inline-flex items-center text-pink-400 hover:text-pink-300 transition-colors"
                            >
                                ดูโปรเจกต์
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
