export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20">

        <h1 className="text-6xl font-bold mb-6">
          InterviewMate AI
        </h1>

        <p className="text-xl text-gray-300 mb-8 max-w-3xl">
          AI-powered interview preparation platform for Bangladesh.
          Practice technical, HR, and company-specific interviews
          in Bangla and English.
        </p>

        <div className="flex gap-4 mb-16">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
            Start Mock Interview
          </button>

          <button className="border border-gray-500 px-6 py-3 rounded-lg">
            Upload CV
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h2 className="font-bold mb-2">
              Bangla + English
            </h2>
            <p>
              Supports bilingual interviews.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h2 className="font-bold mb-2">
              CV Analysis
            </h2>
            <p>
              Get ATS and skill-gap feedback.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h2 className="font-bold mb-2">
              Voice Interview
            </h2>
            <p>
              Speak naturally with AI.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h2 className="font-bold mb-2">
              Company Prep
            </h2>
            <p>
              Brain Station 23, BJIT, TigerIT and more.
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}