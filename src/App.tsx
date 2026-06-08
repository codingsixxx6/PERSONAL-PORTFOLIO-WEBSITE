export default function PortfolioPage() {
  return (
    <>
      <div className="min-h-screen bg-slate-950 text-white">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">Farhan Riski</h1>

              <h2 className="text-2xl text-sky-400 mb-6">
                Full-Stack Web Developer
              </h2>

              <p className="text-slate-300 leading-relaxed mb-8">
                Building scalable and high-performance web solutions for your
                business needs.
              </p>

              <div className="flex gap-4">
                <button className="bg-sky-500 px-6 py-3 rounded-lg hover:bg-sky-600 transition">
                  View Portfolio
                </button>

                <button className="border border-slate-600 px-6 py-3 rounded-lg hover:bg-slate-800 transition">
                  Contact Me
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="/images/Farhan.png"
                alt="Profile"
                className="w-80 h-80 rounded-full object-cover border-4 border-sky-500"
              />
            </div>
          </div>
        </section>

        {/* About Me */}
        <section className="container mx-auto px-6 py-24">
          <h2 className="text-4xl font-bold mb-10">About Me</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-3">Brief Bio</h3>

              <p className="text-slate-300 leading-relaxed">
                I am a passionate Full-Stack Web Developer with experience
                building modern web applications. I enjoy solving problems,
                creating scalable systems, and delivering excellent user
                experiences.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Core Skills</h3>

              <p className="text-slate-300">
                JavaScript, TypeScript, Python, React, Tailwind CSS, Node.js,
                Express, PostgreSQL, MongoDB.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Key Values</h3>

              <ul className="list-disc ml-6 text-slate-300 space-y-2">
                <li>Attention to detail</li>
                <li>Clear communication</li>
                <li>On-time delivery</li>
                <li>Continuous learning</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="bg-slate-900 py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12">Skills</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-6">Front-End</h3>

                <ul className="space-y-2 text-slate-300">
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                  <li>TypeScript</li>
                  <li>React</li>
                  <li>Tailwind CSS</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-6">Back-End</h3>

                <ul className="space-y-2 text-slate-300">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Python</li>
                  <li>MongoDB</li>
                  <li>PostgreSQL</li>
                  <li>REST API</li>
                </ul>
              </div>

              <div className="bg-slate-800 p-8 rounded-xl">
                <h3 className="text-2xl font-semibold mb-6">DevOps & Tools</h3>

                <ul className="space-y-2 text-slate-300">
                  <li>Git</li>
                  <li>Docker</li>
                  <li>AWS</li>
                  <li>CI/CD</li>
                  <li>GitHub Actions</li>
                  <li>Jenkins</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="container mx-auto px-6 py-24">
          <h2 className="text-4xl font-bold mb-12">Portfolio</h2>

          <div className="bg-slate-900 rounded-2xl p-10">
            <img
              src="/images/project.png"
              alt="Project"
              className="rounded-xl mb-8"
            />

            <h3 className="text-3xl font-bold mb-4">
              E-Commerce Platform for NOVA Brand
            </h3>

            <p className="text-sky-400 mb-8">React • Node.js • MongoDB • AWS</p>

            <div className="space-y-6 text-slate-300">
              <div>
                <h4 className="font-semibold text-white mb-2">Situation</h4>

                <p>
                  NOVA would like a website to be developed based on the
                  reference above, featuring a modern, responsive design that
                  aligns with NOVA's brand identity.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Task</h4>

                <p>
                  Build both front-end and back-end systems and integrate
                  inventory and payment services.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Action</h4>

                <p>
                  Developed a responsive UI with React, built REST APIs using
                  Node.js and MongoDB, integrated AWS services, and implemented
                  CI/CD pipelines.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-2">Result</h4>

                <p>
                  Increased online sales by 35% in the first three months while
                  improving operational efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="bg-slate-900 py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12">Experience</h2>

            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-semibold">
                  Senior Full-Stack Developer - MBG Company
                </h3>

                <p className="text-sky-400 mb-4">2022 - Present</p>

                <ul className="list-disc ml-6 text-slate-300 space-y-2">
                  <li>Developed scalable web applications.</li>
                  <li>Built APIs and database architectures.</li>
                  <li>Collaborated with designers and QA teams.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold">
                  Freelance Web Developer
                </h3>

                <p className="text-sky-400 mb-4">2020 - 2022</p>

                <ul className="list-disc ml-6 text-slate-300 space-y-2">
                  <li>Delivered websites for multiple clients.</li>
                  <li>Implemented responsive UI and APIs.</li>
                  <li>Provided maintenance and support.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="container mx-auto px-6 py-24">
          <h2 className="text-4xl font-bold mb-12">Testimonials</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-8 rounded-2xl">
              <p className="text-slate-300 mb-6">
                "Excellent communication and outstanding technical skills.
                Delivered everything on schedule."
              </p>

              <h4 className="font-semibold">Elon Musk</h4>

              <p className="text-slate-400">Product Manager</p>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl">
              <p className="text-slate-300 mb-6">
                "Highly recommended. The final product exceeded expectations."
              </p>

              <h4 className="font-semibold">Steve Jobs</h4>

              <p className="text-slate-400">Business Owner</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-slate-900 py-24">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-4xl font-bold mb-12">Contact Me</h2>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-4"
              />

              <button className="bg-sky-500 px-8 py-3 rounded-lg hover:bg-sky-600 transition">
                Send Message
              </button>
            </form>

            <div className="mt-10 text-slate-300 space-y-2">
              <p>Email: johndoe@email.com</p>
              <p>LinkedIn: linkedin.com/in/johndoe</p>
              <p>GitHub: github.com/johndoe</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
