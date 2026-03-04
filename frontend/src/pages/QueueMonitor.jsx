import { useEffect, useState, useRef } from "react";
import API from "../api/axios";



function StatCard({ label, count, color, icon }) {
  return (
    <div className={`rounded-xl p-5 text-white ${color} shadow-lg`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/70 text-sm font-medium">{label}</p>
          <p className="text-4xl font-bold mt-1">{count}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}



function PipelineStep({ icon, label, sublabel, active }) {
  return (
    <div className={`flex flex-col items-center text-center px-2 transition-all duration-500 ${active ? "scale-110" : ""}`}>
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-md border-4 transition-all duration-500 ${
          active
            ? "bg-green-500 border-green-300 animate-pulse"
            : "bg-white border-gray-200"
        }`}
      >
        {icon}
      </div>
      <p className={`text-xs font-bold mt-2 ${active ? "text-green-600" : "text-gray-600"}`}>
        {label}
      </p>
      <p className="text-xs text-gray-400">{sublabel}</p>
    </div>
  );
}

function Arrow({ active }) {
  return (
    <div className="flex items-center mt-0 pb-5">
      <div
        className={`h-1 w-8 md:w-12 transition-all duration-500 ${
          active ? "bg-green-400" : "bg-gray-200"
        }`}
      />
      <div
        className={`w-0 h-0 border-t-4 border-b-4 border-l-8 border-transparent transition-all duration-500 ${
          active ? "border-l-green-400" : "border-l-gray-200"
        }`}
      />
    </div>
  );
}



function EventItem({ event, isNew }) {
  const [highlight, setHighlight] = useState(isNew);

  useEffect(() => {
    if (isNew) {
      const t = setTimeout(() => setHighlight(false), 2000);
      return () => clearTimeout(t);
    }
  }, [isNew]);

  const icons = {
    connected: { icon: "🔌", bg: "bg-blue-50 border-blue-200", text: "text-blue-700" },
    "message.processed": { icon: "✅", bg: "bg-green-50 border-green-200", text: "text-green-700" },
    error: { icon: "❌", bg: "bg-red-50 border-red-200", text: "text-red-700" },
  };

  const style = icons[event.event] || { icon: "📡", bg: "bg-gray-50 border-gray-200", text: "text-gray-700" };

  return (
    <div
      className={`border rounded-lg p-3 transition-all duration-700 ${style.bg} ${
        highlight ? "ring-2 ring-green-400 shadow-md" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl">{style.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center">
            <span className={`text-xs font-bold uppercase tracking-wide ${style.text}`}>
              {event.event}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(event.timestamp).toLocaleTimeString()}
            </span>
          </div>
          {event.jobId && (
            <p className="text-xs text-gray-500 mt-0.5">Job #{event.jobId}</p>
          )}
          {event.data?.subject && (
            <p className="text-sm font-medium text-gray-800 mt-1">
              {event.data.subject}
            </p>
          )}
          {event.data?.message && (
            <p className="text-xs text-gray-500 truncate">{event.data.message}</p>
          )}
          {event.message && (
            <p className="text-xs text-gray-600 mt-0.5">{event.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}



export default function QueueMonitor() {
  const [stats, setStats] = useState({ waiting: 0, active: 0, completed: 0, failed: 0 });
  const [recentCompleted, setRecentCompleted] = useState([]);
  const [liveEvents, setLiveEvents] = useState([]);
  const [sseStatus, setSseStatus] = useState("connecting"); // connecting | connected | error
  const [pipelineActive, setPipelineActive] = useState(false);
  const [newEventIndex, setNewEventIndex] = useState(null);
  const eventSourceRef = useRef(null);
  const feedRef = useRef(null);


  const fetchStats = async () => {
    try {
      const res = await API.get("/api/queue/stats");
      setStats(res.data.stats);
      setRecentCompleted(res.data.recentCompleted || []);
    } catch (err) {
      console.error("Failed to fetch queue stats:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000); // poll stats every 5s
    return () => clearInterval(interval);
  }, []);



  useEffect(() => {
    const token = localStorage.getItem("token");
    const url = `http://localhost:5000/api/queue/events?token=${token}`;

    const es = new EventSource(url);
    eventSourceRef.current = es;

    es.onopen = () => {
      setSseStatus("connected");
    };

    es.onmessage = (e) => {
      try {
        const event = JSON.parse(e.data);

        setLiveEvents((prev) => {
          const updated = [{ ...event, _id: Date.now() }, ...prev].slice(0, 50);
          return updated;
        });
        setNewEventIndex(0);

        // Flash the pipeline diagram on a processed event
        if (event.event === "message.processed") {
          setPipelineActive(true);
          fetchStats(); // refresh stats immediately
          setTimeout(() => setPipelineActive(false), 3000);
        }

        // Scroll feed to top
        if (feedRef.current) feedRef.current.scrollTop = 0;
      } catch {
        // ignore parse errors
      }
    };

    es.onerror = () => {
      setSseStatus("error");
    };

    return () => {
      es.close();
    };
  }, []);

  const handleClearQueue = async () => {
    try {
      await API.delete("/api/queue/clear");
      fetchStats();
      alert("Queue history cleared!");
    } catch {
      alert("Failed to clear queue");
    }
  };

  const sseStatusStyle = {
    connecting: "bg-yellow-100 text-yellow-700 border-yellow-300",
    connected: "bg-green-100 text-green-700 border-green-300",
    error: "bg-red-100 text-red-700 border-red-300",
  }[sseStatus];

  const sseStatusDot = {
    connecting: "bg-yellow-400 animate-pulse",
    connected: "bg-green-500 animate-pulse",
    error: "bg-red-500",
  }[sseStatus];

  return (
    <div className="max-w-6xl mx-auto my-8 px-4 space-y-6">


      <div className="bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">Queue Monitor</h2>
          
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${sseStatusStyle}`}>
              <div className={`w-2 h-2 rounded-full ${sseStatusDot}`} />
              SSE {sseStatus}
            </div>
          </div>
        </div>

    
        <div className="p-6 bg-gray-50 border-b">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Processing Pipeline
          </p>
          <div className="flex items-center justify-center flex-wrap gap-1 overflow-x-auto">
            <PipelineStep icon="🖊️" label="Create"  active={pipelineActive} />
            <Arrow active={pipelineActive} />
            <PipelineStep icon="📋" label="Bull Queue"  active={pipelineActive} />
            <Arrow active={pipelineActive} />
            <PipelineStep icon="⚙️" label="Worker"  active={pipelineActive} />
            <Arrow active={pipelineActive} />
            <PipelineStep icon="🍃" label="MongoDB"  active={pipelineActive} />
            <Arrow active={pipelineActive} />
            <PipelineStep icon="📡" label="Pub/Sub"  active={pipelineActive} />
            <Arrow active={pipelineActive} />
            <PipelineStep icon="🔔" label="SSE"  active={pipelineActive} />
          </div>
          {pipelineActive && (
            <p className="text-center text-green-600 text-sm font-medium mt-3 animate-pulse">
              ✅ Message processed and delivered!
            </p>
          )}
        </div>
      </div>


      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Waiting" count={stats.waiting} color="bg-yellow-500" icon="⏳" />
        <StatCard label="Active" count={stats.active} color="bg-blue-500" icon="🔄" />
        <StatCard label="Completed" count={stats.completed} color="bg-green-500" icon="✅" />
        <StatCard label="Failed" count={stats.failed} color="bg-red-500" icon="❌" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


        <div className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <div>
              <h3 className="font-bold text-gray-800">Live Event Feed</h3>
              
            </div>
            <span className="text-xs text-gray-400">{liveEvents.length} events</span>
          </div>
          <div
            ref={feedRef}
            className="flex-1 overflow-y-auto p-4 space-y-2 max-h-96"
          >
            {liveEvents.length === 0 ? (
              <div className="text-center text-gray-400 py-12">
                <p className="text-4xl mb-3">📡</p>
                <p className="text-sm">Waiting for events...</p>
                <p className="text-xs mt-1">Create a message to see the pipeline in action</p>
              </div>
            ) : (
              liveEvents.map((event, i) => (
                <EventItem key={event._id} event={event} isNew={i === 0 && i === newEventIndex} />
              ))
            )}
          </div>
        </div>


        <div className="bg-white rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <div>
              <h3 className="font-bold text-gray-800">Recent Completed Jobs</h3>
              <p className="text-xs text-gray-400">Last 10 jobs processed by the worker</p>
            </div>
            <button
              onClick={handleClearQueue}
              className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition"
            >
              Clear History
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 max-h-96">
            {recentCompleted.length === 0 ? (
              <div className="text-center text-gray-400 py-12">
                <p className="text-4xl mb-3">📭</p>
                <p className="text-sm">No completed jobs yet</p>
              </div>
            ) : (
              recentCompleted.map((job) => (
                <div key={job.id} className="border rounded-lg p-3 bg-green-50 border-green-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-800 text-sm">{job.subject}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Job #{job.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-green-600 font-medium">✅ Done</p>
                      {job.duration && (
                        <p className="text-xs text-gray-400">{job.duration}ms</p>
                      )}
                    </div>
                  </div>
                  {job.finishedOn && (
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(job.finishedOn).toLocaleTimeString()}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      
    </div>
  );
}
