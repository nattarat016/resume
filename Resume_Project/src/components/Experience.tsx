type Job = {
  company: string;
  position: string;
  period: string;
  responsibilities: string[];
};

const jobs: Job[] = [
  {
    company: "ABC Tech Co., Ltd.",
    position: "Frontend Developer",
    period: "ม.ค. 2022 - ปัจจุบัน",
    responsibilities: [
      "พัฒนา UI ด้วย React และ Tailwind",
      "ออกแบบระบบและ component ให้ Responsive",
      "ทำงานร่วมกับทีม backend และ UX designer",
    ],
  },
];

export function Experience() {
  return (
    <section className="my-16 px-4">
      <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-8">
        ประสบการณ์ทำงาน
      </h2>
      <div className="space-y-6">
        {jobs.map((job, idx) => (
          <div key={idx} className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="border-l-4 border-pink-500 pl-4">
              <h3 className="text-xl font-bold text-white">{job.position}</h3>
              <p className="text-lg text-purple-300 mb-1">{job.company}</p>
              <p className="text-sm text-gray-400 mb-4">{job.period}</p>
            </div>
            <ul className="list-none space-y-2 text-gray-300">
              {job.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-pink-500 mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
