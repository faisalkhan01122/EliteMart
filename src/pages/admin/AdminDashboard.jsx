export default function AdminDashboard() {
  return (
    <>
      <h2 className="text-3xl font-bold mb-6">Admin Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Stat title="Users" value="1,200" />
        <Stat title="Vendors" value="45" />
        <Stat title="Orders" value="340" />
        <Stat title="Revenue" value="$52K" />
      </div>
    </>
  );
}

function Stat({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
