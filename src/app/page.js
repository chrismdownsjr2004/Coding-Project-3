export default function ResumePage() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">

      {/* HEADER */}
      <header className="bg-gray-900 text-white px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight mb-1">Christopher M. Downs</h1>
          <p className="text-gray-400 text-sm mb-4">
            Tampa, FL · chrismdownsjr@gmail.com · (727) 218-8443
          </p>
          <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
            Passionate University of South Florida, College of Business Finance major with
            experience in using business technology and systems to solve problems and provide
            excellent customer service. Seeking an internship in Finance/Banking to apply
            classroom knowledge, gain additional hands-on experience, and continue to develop
            business finance skills.
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-10">

        {/* EDUCATION */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 border-b border-gray-200 pb-2">
            Education
          </h2>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">University of South Florida</h3>
              <p className="text-gray-600 text-sm">Bachelor of Science in Finance · College of Business</p>
              <p className="text-gray-500 text-sm mt-1">Tampa, FL</p>
            </div>
            <span className="text-sm text-gray-400 whitespace-nowrap">In Progress</span>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 border-b border-gray-200 pb-2">
            Professional Experience
          </h2>
          <div className="space-y-7">

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Associate</h3>
                  <p className="text-gray-600 text-sm">University of South Florida · Tampa, FL</p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">Aug 2023 – Present</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-700 text-sm list-disc list-inside">
                <li>Registered, updated, and checked-in clients to the university gym.</li>
                <li>Provided training on equipment and ensured customer safety.</li>
                <li>Maintained all electronic and mechanical equipment.</li>
                <li>Handled customer service issues and escalation.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Summer Intern</h3>
                  <p className="text-gray-600 text-sm">MPIDING · Milwaukee, WI</p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">May 2025 – Aug 2025</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-700 text-sm list-disc list-inside">
                <li>Performed basic office duties as assigned.</li>
                <li>Assisted with manufacturing systems setup and monitoring.</li>
                <li>Completed various manual manufacturing duties as assigned.</li>
                <li>Managed daily responsibilities and projects.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Summer Intern</h3>
                  <p className="text-gray-600 text-sm">New Resources Consulting · Milwaukee, WI</p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">May 2023 – Aug 2023</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-700 text-sm list-disc list-inside">
                <li>Set up new laptop computers and required software.</li>
                <li>Developed company financial reports.</li>
                <li>Maintained and reported on time reporting systems.</li>
                <li>Developed an inventory system for company merchandise.</li>
                <li>Developed an inventory system for company assets.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Volunteer Instructor</h3>
                  <p className="text-gray-600 text-sm">Tran Tae Kwon Do · Largo, FL</p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">May 2022 – Aug 2022</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-700 text-sm list-disc list-inside">
                <li>Taught and mentored young Tae Kwon Do students.</li>
                <li>Supervised onsite and offsite group activities.</li>
                <li>Provided safety instruction on all activities.</li>
                <li>Provided safe transportation for students.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Team Staff / Interim Manager</h3>
                  <p className="text-gray-600 text-sm">Hungry Howie&apos;s · Largo, FL</p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">Jun 2021 – Apr 2023</span>
              </div>
              <ul className="mt-2 space-y-1 text-gray-700 text-sm list-disc list-inside">
                <li>Opened and closed the store as interim manager.</li>
                <li>Trained new employees on food preparation and systems.</li>
                <li>Handled point-of-sale transactions and managed store processes.</li>
                <li>Provided customer service and team leadership.</li>
              </ul>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-400 py-6 border-t border-gray-200">
        Christopher M. Downs · chrismdownsjr@gmail.com · (727) 218-8443
      </footer>

    </div>
  );
}