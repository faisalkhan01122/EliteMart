export default function ManageUsers() {
  return (
    <>
      <h2 className="text-xl font-bold mb-4">Users</h2>
      <table className="w-full border">
        <tr className="border-b">
          <th>Name</th>
          <th>Role</th>
        </tr>
        <tr>
          <td>John</td>
          <td>User</td>
        </tr>
      </table>
    </>
  );
}
