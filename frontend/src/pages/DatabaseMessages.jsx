import { useEffect, useState } from "react";
import API from "../api/axios";

export default function DatabaseMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const res = await API.get("/api/messages");
    setMessages(res.data.data || res.data);
  };

  const pushToRedis = async () => {
    setLoading(true);
    try {
      await API.post("/api/push-to-redis");
      alert("Messages pushed to Redis!");
    } catch {
      alert("Error pushing to Redis");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-8 px-4">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-6 text-white bg-gradient-to-r from-green-600 to-teal-500">
          <h2 className="text-2xl font-bold">Database Messages</h2>
        
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500">{messages.length} messages found</p>
            <button
              onClick={pushToRedis}
              disabled={loading || messages.length === 0}
              className="px-5 py-2 rounded-lg text-white
                bg-gradient-to-r from-orange-500 to-red-500
                hover:from-orange-600 hover:to-red-600
                disabled:opacity-50"
            >
              {loading ? "Pushing..." : "Push to Redis"}
            </button>
          </div>

          {messages.length === 0 ? (
            <p className="text-center text-gray-500">No messages found in database</p>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg._id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <h3 className="font-semibold text-lg">{msg.subject}</h3>
                  <p className="text-gray-600">{msg.message}</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Created: {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
