import { useEffect, useState } from "react";
import API from "../api/axios";

export default function RedisMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRedisMessages();
  }, []);

  const fetchRedisMessages = async () => {
    const res = await API.get("/api/redis/messages");
    setMessages(res.data.data || res.data);
  };

  const deleteRedis = async () => {
    setLoading(true);
    try {
      await API.delete("/api/redis/clear");
      setMessages([]);
      alert("Redis data deleted!");
    } catch {
      alert("Error deleting Redis data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-8 px-4">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-6 text-white bg-gradient-to-r from-purple-600 to-pink-500">
          <h2 className="text-2xl font-bold">Redis Messages</h2>
          
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500">{messages.length} messages in cache</p>
            <button
              onClick={deleteRedis}
              disabled={loading || messages.length === 0}
              className="px-5 py-2 rounded-lg text-white
                bg-gradient-to-r from-red-500 to-pink-500
                hover:from-red-600 hover:to-pink-600
                disabled:opacity-50"
            >
              {loading ? "Deleting..." : "Clear Redis Cache"}
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="text-center text-gray-500">
              <p>No messages found in Redis cache</p>
              <p className="text-sm mt-2">Push messages from database to see them here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className="p-4 rounded-lg border border-purple-200 bg-purple-50">
                  <h3 className="font-semibold text-purple-700">{msg.subject}</h3>
                  <p className="text-purple-800">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
