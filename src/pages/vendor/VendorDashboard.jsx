export default function VendorDashboard() {
  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Vendor Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Products" value="12" />
        <Card title="Orders" value="8" />
        <Card title="Revenue" value="$1,450" />
      </div>
    </>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}
