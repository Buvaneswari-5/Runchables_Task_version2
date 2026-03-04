import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

export default function CreateMessage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Track the queued job so we can show a confirmation banner
  const [queuedJob, setQueuedJob] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setQueuedJob(null);

    try {
      const res = await API.post("/api/messages", { subject, message });

      // API now returns 202 Accepted with a jobId (not 201 Created)
      // The message is queued — not saved yet
      setQueuedJob({
        jobId: res.data.jobId,
        subject,
      });

      setSubject("");
      setMessage("");
    } catch (err) {
      console.error(err);
      alert("Error queueing message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-8 px-4">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-6 text-white bg-gradient-to-r from-blue-600 to-purple-600">
          <h2 className="text-2xl font-bold">Create New Message</h2>
         
        </div>

       
        {queuedJob && (
          <div className="mx-6 mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📋</span>
              <div>
                <p className="font-semibold text-green-800">Message Queued!</p>
                <p className="text-sm text-green-700 mt-0.5">
                  <strong>"{queuedJob.subject}"</strong> has been added to the processing queue.
                </p>
                <p className="text-xs text-green-600 mt-1">
                  Job #{queuedJob.jobId} — the worker will save it to MongoDB in ~1.5s
                </p>
                <Link
                  to="/queue-monitor"
                  className="inline-block mt-2 text-xs font-medium text-green-700 underline hover:text-green-900"
                >
                  Watch it process live on Queue Monitor →
                </Link>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              placeholder="Enter message subject"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              rows="6"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Enter your message"
              className="w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-medium text-white
              bg-gradient-to-r from-blue-600 to-purple-600
              hover:from-blue-700 hover:to-purple-700
              disabled:opacity-50"
          >
            {loading ? "Queueing..." : "Queue Message"}
          </button>
        </form>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/database-messages"
          className="text-sm font-medium text-gray-600 hover:text-gray-800"
        >
          View Database Messages →
        </Link>
      </div>
    </div>
  );
}
