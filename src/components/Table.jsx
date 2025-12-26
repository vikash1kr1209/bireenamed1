
function Table({ columns, data, actions, loading = false, pagination = null }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="px-lg py-md text-left text-sm font-semibold text-gray-700 whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
              >
                {col.label}
              </th>
            ))}
            {actions && <th className="px-lg py-md text-left text-sm font-semibold text-gray-700">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-lg py-md text-center text-gray-500">
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-lg py-md text-center text-gray-500">
                No data found
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className={`border-b border-gray-100 transition-colors ${
                  rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-primary-50`}
              >
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-lg py-md text-sm text-gray-700 whitespace-nowrap">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions && (
                  <td className="px-lg py-md text-sm">
                    <div className="flex gap-sm">
                      {actions.map((action, actIdx) => (
                        <button
                          key={actIdx}
                          onClick={() => action.handler(row)}
                          className={`px-md py-sm rounded-lg font-medium text-sm transition-colors ${action.className || 'bg-primary-100 text-primary-600 hover:bg-primary-200'}`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {pagination && (
        <div className="bg-gray-50 px-lg py-md flex justify-between items-center border-t border-gray-200">
          <span className="text-sm text-gray-600">
            Page {pagination.current} of {pagination.total}
          </span>
          <div className="flex gap-sm">
            <button
              onClick={pagination.onPrevious}
              disabled={pagination.current === 1}
              className="px-md py-sm bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={pagination.onNext}
              disabled={pagination.current === pagination.total}
              className="px-md py-sm bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Table
