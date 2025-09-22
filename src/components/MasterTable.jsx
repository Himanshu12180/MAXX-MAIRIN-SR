export default function MasterTable({ data, fields, onEdit, onDelete }) {
  return (
    <table className="w-full text-left border-collapse bg-white rounded-xl shadow overflow-hidden">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3 border">#</th>
          {fields.map((f) => (
            <th key={f.name} className="p-3 border">{f.label}</th>
          ))}
          <th className="p-3 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={row._id || idx} className="hover:bg-gray-50">
            <td className="p-3 border">{idx + 1}</td>
            {fields.map((f) => (
              <td key={f.name} className="p-3 border">{row[f.name]}</td>
            ))}
            <td className="p-3 border flex gap-2">
              <button
                onClick={() => onEdit(row._id)}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(row._id)}
                className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
