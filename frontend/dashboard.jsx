export default function Dashboard() {
  return (
    <div className="p-5 grid grid-cols-3 gap-4">
      <div className="bg-white shadow p-4 rounded-xl">
        🚑 Active: 3
      </div>
      <div className="bg-white shadow p-4 rounded-xl">
        ⏱ Avg Time: 6 min
      </div>
      <div className="bg-white shadow p-4 rounded-xl">
        🚦 Signals: Smart Active
      </div>
    </div>
  );
}