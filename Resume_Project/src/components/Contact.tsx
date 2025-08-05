export function Contact() {
  return (
    <section className="my-10 px-4">
      <h2 className="text-2xl font-semibold text-gray-800 mb-3">ติดต่อฉัน</h2>
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold">Email:</span> you@example.com</p>
        <p><span className="font-semibold">GitHub:</span> <a className="text-blue-600 hover:underline" href="https://github.com/yourusername">github.com/yourusername</a></p>
        <p><span className="font-semibold">LinkedIn:</span> <a className="text-blue-600 hover:underline" href="https://linkedin.com/in/yourname">linkedin.com/in/yourname</a></p>
      </div>
    </section>
  );
}
