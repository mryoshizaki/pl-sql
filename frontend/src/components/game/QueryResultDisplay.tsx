'use client';

interface QueryResultDisplayProps {
  data?: Array<Record<string, any>>;
  message?: string;
  success?: boolean;
}

export default function QueryResultDisplay({
  data,
  message,
  success = true,
}: QueryResultDisplayProps) {
  if (!data && !message) return null;

  if (message) {
    return (
      <div className={`p-4 rounded-lg ${success ? 'bg-green-50 border-2 border-green-400' : 'bg-red-50 border-2 border-red-400'}`}>
        <p className={success ? 'text-green-800' : 'text-red-800'}>{message}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-300">
        <p className="text-gray-600 text-center">No results found</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  return (
    <div className="bg-white rounded-lg shadow-lg border-2 border-blue-400 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 flex items-center gap-2">
        <span className="text-xl">📊</span>
        <span className="font-bold">Query Results</span>
        <span className="ml-auto text-sm bg-white/20 px-2 py-1 rounded">
          {data.length} row{data.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-4 py-2 text-left font-semibold text-gray-700 border-b">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50 transition-colors">
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2 border-b text-gray-700">
                    {String(row[col] ?? 'NULL')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
