export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-4">About HireSense AI</h1>
      <p className="text-slate-600 leading-relaxed">
        HireSense AI is a job and internship board built around one idea: matching should be
        a conversation, not a keyword filter. Every listing is scored against a candidate&apos;s
        real skills and resume summary, with a short explanation of why it fits — and the
        platform can draft a tailored cover letter in seconds so applying takes minutes, not hours.
      </p>
      <p className="text-slate-600 leading-relaxed mt-4">
        The project was built as a full-stack demonstration of agentic AI: reasoning over
        structured and unstructured data, generating content grounded in real user context,
        and improving recommendations as a profile is filled out.
      </p>
    </div>
  );
}
