// import React, { useState } from "react";
// import { Search } from "lucide-react";

// const TableComponent = ({
//   title = "Table",
//   columns = [],
//   data = [],
//   showSearch = true, // ✅ optional search
// }) => {
//   const [search, setSearch] = useState("");

//   // 🔍 Filter (only if search enabled)
//   const filteredData = showSearch
//     ? data.filter((row) =>
//         columns.some((col) =>
//           String(row[col.accessor] || "")
//             .toLowerCase()
//             .includes(search.toLowerCase())
//         )
//       )
//     : data;

//   return (
//     <div className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden">
      
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-gray-100 bg-gray-50">
//         <h2 className="text-lg font-semibold text-gray-800 tracking-wide">
//           {title}
//         </h2>

//         {showSearch && (
//           <div className="relative w-full md:w-72">
//             <Search
//               className="absolute left-3 top-2.5 text-gray-400"
//               size={18}
//             />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         )}
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">
          
//           {/* Head */}
//           <thead className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wider">
//             <tr className="text-left">
//               {columns.map((col, index) => (
//                 <th key={index} className="px-5 py-3 font-semibold">
//                   {col.header}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           {/* Body */}
//           <tbody className="text-gray-700">
//             {filteredData.map((row, rowIndex) => (
//               <tr
//                 key={row.id || rowIndex}
//                 className="border-b border-gray-100 hover:bg-indigo-50/40 transition"
//               >
//                 {columns.map((col, colIndex) => {
//                   const value = row[col.accessor];

//                   return (
//                     <td key={colIndex} className="px-5 py-4">
                      
//                       {/* Custom Render */}
//                       {col.render ? (
//                         col.render(value, row, rowIndex)
//                       ) : col.type === "badge" ? (
//                         <span
//                           className={`font-medium ${
//                             value > 0
//                               ? "text-green-600"
//                               : "text-red-500"
//                           }`}
//                         >
//                           {value > 0 ? "+" : ""}
//                           {value}%
//                         </span>
//                       ) : (
//                         value
//                       )}
//                     </td>
//                   );
//                 })}
//               </tr>
//             ))}

//             {filteredData.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={columns.length}
//                   className="text-center py-8 text-gray-400 text-sm"
//                 >
//                   No results found
//                 </td>
//               </tr>
//             )}
//           </tbody>

//         </table>
//       </div>
//     </div>
//   );
// };

// export default TableComponent; 



import React, { useState } from "react";
import { Search, Database } from "lucide-react";

const TableComponent = ({
  title = "Data_Log",
  columns = [],
  data = [],
  showSearch = true,
}) => {
  const [search, setSearch] = useState("");

  const filteredData = showSearch
    ? data.filter((row) =>
        columns.some((col) =>
          String(row[col.accessor] || "")
            .toLowerCase()
            .includes(search.toLowerCase())
        )
      )
    : data;

  return (
    <div className="bg-white/[0.02] backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
      
      {/* --- HEADER & SEARCH --- */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 border-b border-white/5 bg-white/[0.01]">
        <div className="flex items-center gap-3">
           <Database size={18} className="text-[#1fc7d4]" />
           <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/90 italic">
             {title}
           </h2>
        </div>

        {showSearch && (
          <div className="relative w-full md:w-80">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              size={16}
            />
            <input
              type="text"
              placeholder="FILTER_RECORDS..."
              className="w-full pl-11 pr-4 py-2.5 text-xs font-mono bg-black/40 border border-white/5 rounded-xl text-[#1fc7d4] placeholder:text-slate-600 outline-none focus:border-[#1fc7d4]/40 focus:ring-1 focus:ring-[#1fc7d4]/20 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* --- SCROLLABLE TABLE --- */}
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm text-left border-collapse">
          
          {/* THEAD */}
          <thead className="bg-white/[0.03] text-slate-500 uppercase">
            <tr>
              {columns.map((col, index) => (
                <th key={index} className="px-6 py-4 text-[12px] font-black tracking-widest border-b border-white/5">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          {/* TBODY */}
          <tbody className="text-slate-300">
            {filteredData.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                className="border-b border-white/[0.02] hover:bg-white/[0.03] transition-colors group"
              >
                {columns.map((col, colIndex) => {
                  const value = row[col.accessor];

                  return (
                    <td key={colIndex} className="px-6 py-4 group-hover:text-white transition-colors">
                      {/* Render Logic */}
                      {col.render ? (
                        col.render(value, row, rowIndex)
                      ) : col.type === "badge" ? (
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[12px] font-bold ${
                            value > 0
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {value > 0 ? "+" : ""}{value}%
                        </span>
                      ) : (
                        <span className="font-medium">{value || "---"}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Empty State */}
            {filteredData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-16"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                       <Database size={20} className="text-slate-600" />
                    </div>
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
                      Null_Results_Detected
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableComponent;