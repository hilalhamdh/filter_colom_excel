

// "use client";

// import { useState, useMemo } from 'react';
// import * as XLSX from 'xlsx';
// import { 
//   FileUp, Download, Check, Plus, FileSpreadsheet, 
//   Trash2, Search, Table as TableIcon, Calendar, X
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function ExcelFilterPage() {
//   const [data, setData] = useState([]);
//   const [columns, setColumns] = useState([]);
//   const [selectedColumns, setSelectedColumns] = useState({});
//   const [fileName, setFileName] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
  
//   const [dateColumn, setDateColumn] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFileName(file.name.replace(/\.[^/.]+$/, ""));

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const workbook = XLSX.read(event.target.result, { type: 'binary', cellDates: true });
//       const sheetName = workbook.SheetNames[0];
//       const sheet = workbook.Sheets[sheetName];
//       const parsedData = XLSX.utils.sheet_to_json(sheet);

//       if (parsedData.length > 0) {
//         const cols = Object.keys(parsedData[0]);
//         setData(parsedData);
//         setColumns(cols);
        
//         const foundDateCol = cols.find(c => 
//           c.toLowerCase().includes('date') || c.toLowerCase().includes('tanggal')
//         );
//         if (foundDateCol) setDateColumn(foundDateCol);

//         // Default: Semua kolom aktif
//         const initialSelection = {};
//         cols.forEach(col => initialSelection[col] = true);
//         setSelectedColumns(initialSelection);
//       }
//     };
//     reader.readAsBinaryString(file);
//   };

//   const toggleColumn = (col) => {
//     setSelectedColumns(prev => ({ ...prev, [col]: !prev[col] }));
//   };

//   const setAllColumns = (status) => {
//     const newSelection = {};
//     columns.forEach(col => newSelection[col] = status);
//     setSelectedColumns(newSelection);
//   };

//   const filteredRows = useMemo(() => {
//     return data.filter(row => {
//       const matchesSearch = Object.values(row).some(val => 
//         String(val).toLowerCase().includes(searchTerm.toLowerCase())
//       );

//       let matchesDate = true;
//       if (dateColumn && row[dateColumn]) {
//         const cellDate = new Date(row[dateColumn]);
//         if (startDate) matchesDate = matchesDate && cellDate >= new Date(startDate);
//         if (endDate) {
//           const end = new Date(endDate);
//           end.setHours(23, 59, 59);
//           matchesDate = matchesDate && cellDate <= end;
//         }
//       }
//       return matchesSearch && matchesDate;
//     });
//   }, [data, searchTerm, dateColumn, startDate, endDate]);

//   const downloadExcel = () => {
//     const exportData = filteredRows.map(row => {
//       let filteredRow = {};
//       columns.forEach(col => {
//         // HANYA ambil kolom yang statusnya TRUE
//         if (selectedColumns[col]) {
//           filteredRow[col] = row[col];
//         }
//       });
//       return filteredRow;
//     });

//     const worksheet = XLSX.utils.json_to_sheet(exportData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Filtered");
//     XLSX.writeFile(workbook, `${fileName}_filtered.xlsx`);
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20">
//       <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
//             <div className="bg-blue-600 p-1.5 rounded-lg text-white"><FileSpreadsheet size={20}/></div>
//             <span>Excel<span className="text-blue-600">Pro</span></span>
//           </div>
//           {data.length > 0 && (
//             <button onClick={() => setData([])} className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-sm font-medium transition-colors">
//               <Trash2 size={16} /> Ganti File
//             </button>
//           )}
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto p-6 md:p-8">
//         <AnimatePresence mode="wait">
//           {data.length === 0 ? (
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-20 text-center">
//               <div className="max-w-xl mx-auto border-2 border-dashed border-slate-300 rounded-[2.5rem] p-20 bg-white shadow-sm hover:border-blue-400 transition-all cursor-pointer relative group">
//                 <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
//                 <FileUp className="mx-auto text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={48} />
//                 <h2 className="text-xl font-bold mb-2 text-slate-800">Unggah Spreadsheet</h2>
//                 <p className="text-slate-400 text-sm">Klik untuk memilih atau seret file ke sini</p>
//               </div>
//             </motion.div>
//           ) : (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              
//               {/* Filter Panel */}
//               <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-6">
//                 <div className="md:col-span-2">
//                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Pencarian Umum</label>
//                   <div className="relative">
//                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//                     <input 
//                       type="text" placeholder="Cari data..." 
//                       className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
//                       value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                   </div>
//                 </div>

//                 <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <div className="flex flex-col">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block text-truncate">Dari Tanggal ({dateColumn || "N/A"})</label>
//                     <input type="date" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
//                   </div>
//                   <div className="flex flex-col">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block">Sampai Tanggal</label>
//                     <input type="date" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//                 {/* Column Sidebar */}
//                 <aside className="lg:col-span-1 space-y-4">
//                   <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
//                     <div className="flex justify-between items-center mb-4">
//                       <h3 className="font-bold text-slate-800 text-sm">Kolom</h3>
//                       <div className="flex gap-2">
//                         <button onClick={() => setAllColumns(true)} className="text-[10px] text-blue-600 font-bold hover:underline">Semua</button>
//                         <button onClick={() => setAllColumns(false)} className="text-[10px] text-slate-400 font-bold hover:underline">Kosongkan</button>
//                       </div>
//                     </div>
//                     <div className="space-y-1 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
//                       {columns.map(col => (
//                         <div 
//                           key={col} onClick={() => toggleColumn(col)}
//                           className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all border ${
//                             selectedColumns[col] ? "bg-blue-50 border-blue-100 text-blue-700 font-medium" : "bg-white border-transparent text-slate-400 hover:bg-slate-50 hover:text-slate-600"
//                           }`}
//                         >
//                           <span className="text-xs truncate">{col}</span>
//                           {selectedColumns[col] ? <Check size={14} /> : <Plus size={14} className="opacity-40" />}
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
//                     <p className="text-[10px] font-bold text-blue-400 uppercase mb-2 flex items-center gap-1"><Calendar size={12}/> Kolom Tanggal:</p>
//                     <select className="w-full bg-white border border-blue-200 rounded-lg text-xs p-2 outline-none" value={dateColumn} onChange={(e) => setDateColumn(e.target.value)}>
//                       <option value="">-- Pilih Kolom --</option>
//                       {columns.map(c => <option key={c} value={c}>{c}</option>)}
//                     </select>
//                   </div>
//                 </aside>

//                 {/* Table Preview */}
//                 <div className="lg:col-span-3 flex flex-col gap-4">
//                   <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
//                     <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
//                       <div className="flex items-center gap-2 font-bold text-slate-700 text-xs tracking-wider">
//                         <TableIcon size={16} className="text-blue-600" /> DATA TERPILIH
//                       </div>
//                       <span className="text-[10px] bg-blue-600 text-white px-3 py-1 rounded-full font-bold">
//                         {filteredRows.length} Baris
//                       </span>
//                     </div>
//                     <div className="overflow-x-auto">
//                       <table className="w-full text-left text-xs">
//                         <thead>
//                           <tr className="bg-white">
//                             {/* Header hanya muncul jika kolom diceklis */}
//                             {columns.map(col => selectedColumns[col] && (
//                               <th key={col} className="px-6 py-4 font-bold text-slate-400 uppercase border-b border-slate-100">{col}</th>
//                             ))}
//                           </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-50">
//                           {filteredRows.slice(0, 10).map((row, idx) => (
//                             <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
//                               {/* Sel hanya muncul jika kolom diceklis */}
//                               {columns.map(col => selectedColumns[col] && (
//                                 <td key={col} className="px-6 py-4 text-slate-600 whitespace-nowrap">
//                                   {row[col] instanceof Date ? row[col].toLocaleDateString('id-ID') : row[col]?.toString() || "-"}
//                                 </td>
//                               ))}
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>

//                   <button 
//                     onClick={downloadExcel}
//                     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98]"
//                   >
//                     <Download size={20} /> Ekspor Hasil Filter ({filteredRows.length} Baris)
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }


// "use client";

// import { useState, useMemo } from 'react';
// import * as XLSX from 'xlsx';
// import { 
//   FileUp, 
//   Download, 
//   Check, 
//   Plus, 
//   FileSpreadsheet, 
//   Trash2, 
//   Search, 
//   Table as TableIcon, 
//   ChevronDown, 
//   Filter, 
//   Calendar 
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function ExcelFilterPage() {
//   const [data, setData] = useState([]);
//   const [columns, setColumns] = useState([]);
//   const [selectedColumns, setSelectedColumns] = useState({});
//   const [fileName, setFileName] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
  
//   // State Filter Tanggal
//   const [dateColumn, setDateColumn] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   // State Filter SKPD
//   const [skpdColumn, setSkpdColumn] = useState("");
//   const [availableSkpd, setAvailableSkpd] = useState([]);
//   const [selectedSkpd, setSelectedSkpd] = useState("ALL");

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFileName(file.name.replace(/\.[^/.]+$/, ""));

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       // cellDates: true untuk menangani format tanggal Excel dengan benar
//       const workbook = XLSX.read(event.target.result, { type: 'binary', cellDates: true });
//       const sheetName = workbook.SheetNames[0];
//       const sheet = workbook.Sheets[sheetName];
//       const parsedData = XLSX.utils.sheet_to_json(sheet);

//       if (parsedData.length > 0) {
//         const cols = Object.keys(parsedData[0]);
//         setData(parsedData);
//         setColumns(cols);
        
//         // Auto-detect kolom Tanggal & SKPD
//         const foundDateCol = cols.find(c => c.toLowerCase().includes('date') || c.toLowerCase().includes('tanggal'));
//         const foundSkpdCol = cols.find(c => c.toLowerCase().includes('skpd') || c.toLowerCase().includes('opd'));
        
//         if (foundDateCol) setDateColumn(foundDateCol);
//         if (foundSkpdCol) {
//           setSkpdColumn(foundSkpdCol);
//           const uniqueSkpd = [...new Set(parsedData.map(item => item[foundSkpdCol]))].filter(Boolean).sort();
//           setAvailableSkpd(uniqueSkpd);
//         }

//         const initialSelection = {};
//         cols.forEach(col => initialSelection[col] = true);
//         setSelectedColumns(initialSelection);
//       }
//     };
//     reader.readAsBinaryString(file);
//   };

//   const filteredRows = useMemo(() => {
//     return data.filter(row => {
//       // 1. Filter Pencarian
//       const matchesSearch = Object.values(row).some(val => 
//         String(val).toLowerCase().includes(searchTerm.toLowerCase())
//       );

//       // 2. Filter Tanggal
//       let matchesDate = true;
//       if (dateColumn && row[dateColumn]) {
//         const cellDate = new Date(row[dateColumn]);
//         if (startDate) matchesDate = matchesDate && cellDate >= new Date(startDate);
//         if (endDate) {
//           const end = new Date(endDate);
//           end.setHours(23, 59, 59);
//           matchesDate = matchesDate && cellDate <= end;
//         }
//       }

//       // 3. Filter SKPD (Dropdown)
//       let matchesSkpd = true;
//       if (skpdColumn && selectedSkpd !== "ALL") {
//         matchesSkpd = String(row[skpdColumn]) === String(selectedSkpd);
//       }

//       return matchesSearch && matchesDate && matchesSkpd;
//     });
//   }, [data, searchTerm, dateColumn, startDate, endDate, skpdColumn, selectedSkpd]);

//   const downloadExcel = () => {
//     const exportData = filteredRows.map(row => {
//       let filteredRow = {};
//       columns.forEach(col => {
//         if (selectedColumns[col]) filteredRow[col] = row[col];
//       });
//       return filteredRow;
//     });

//     const worksheet = XLSX.utils.json_to_sheet(exportData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Filtered_Data");
//     XLSX.writeFile(workbook, `${fileName}_clean.xlsx`);
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-10">
//       {/* Navbar */}
//       <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
//             <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-lg shadow-blue-200">
//               <FileSpreadsheet size={20}/>
//             </div>
//             <span>Excel<span className="text-blue-600">Pure</span></span>
//           </div>
//           {data.length > 0 && (
//             <button 
//               onClick={() => window.location.reload()} 
//               className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-sm font-medium transition-colors"
//             >
//               <Trash2 size={16} /> Ganti File
//             </button>
//           )}
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto p-6 md:p-8">
//         <AnimatePresence mode="wait">
//           {data.length === 0 ? (
//             /* Upload State */
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-20 text-center">
//               <div className="max-w-xl mx-auto border-2 border-dashed border-slate-200 rounded-[2.5rem] p-20 bg-white shadow-sm hover:border-blue-400 transition-all cursor-pointer relative group">
//                 <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
//                 <FileUp className="mx-auto text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={48} />
//                 <h2 className="text-xl font-bold mb-2 text-slate-800">Unggah Spreadsheet</h2>
//                 <p className="text-slate-400 text-sm">Pilih file Excel untuk mulai menarik data SKPD</p>
//               </div>
//             </motion.div>
//           ) : (
//             /* Dashboard State */
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              
//               {/* Filter Panel */}
//               <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
//                   {/* Select SKPD */}
//                   <div className="space-y-2">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Filter size={12} className="text-blue-500" /> Pilih Kode SKPD
//                     </label>
//                     <div className="relative">
//                       <select 
//                         value={selectedSkpd} 
//                         onChange={(e) => setSelectedSkpd(e.target.value)}
//                         className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-blue-500/10 outline-none cursor-pointer pr-10"
//                       >
//                         <option value="ALL">Semua Kode SKPD</option>
//                         {availableSkpd.map(skpd => (
//                           <option key={skpd} value={skpd}>{skpd}</option>
//                         ))}
//                       </select>
//                       <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
//                     </div>
//                   </div>

//                   {/* Date Range */}
//                   <div className="md:col-span-2 space-y-2">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Calendar size={12} className="text-blue-500" /> Rentang Tanggal ({dateColumn || "Tidak terdeteksi"})
//                     </label>
//                     <div className="grid grid-cols-2 gap-4">
//                       <input type="date" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 shadow-inner" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
//                       <input type="date" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 shadow-inner" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
//                     </div>
//                   </div>

//                   {/* Full Search */}
//                   <div className="md:col-span-3 space-y-2 pt-2 border-t border-slate-50">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Search size={12} className="text-blue-500" /> Cari Semua Data
//                     </label>
//                     <input 
//                       type="text" placeholder="Cari nama, nip, uraian, dll..." 
//                       className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
//                       value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Workspace Layout */}
//               <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
//                 {/* Column Sidebar */}
//                 <aside className="lg:col-span-1 space-y-4">
//                   <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 sticky top-28">
//                     <div className="flex justify-between items-center mb-4">
//                       <h3 className="font-bold text-slate-800 text-xs uppercase tracking-tighter">Kolom Terpilih</h3>
//                       <button 
//                         onClick={() => { const s = {}; columns.forEach(c => s[c] = true); setSelectedColumns(s); }}
//                         className="text-[10px] text-blue-600 font-bold hover:bg-blue-50 px-2 py-1 rounded-lg"
//                       >
//                         RESET
//                       </button>
//                     </div>
//                     <div className="space-y-1 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
//                       {columns.map(col => (
//                         <div 
//                           key={col} onClick={() => setSelectedColumns(p => ({...p, [col]: !p[col]}))}
//                           className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all border ${
//                             selectedColumns[col] ? "bg-blue-50 border-blue-100 text-blue-700 font-medium" : "bg-white border-transparent text-slate-400"
//                           }`}
//                         >
//                           <span className="text-[11px] truncate">{col}</span>
//                           {selectedColumns[col] ? <Check size={14} /> : <Plus size={14} className="opacity-30" />}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </aside>

//                 {/* Table Preview & CTA */}
//                 <div className="lg:col-span-3 space-y-4">
//                   <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden min-h-[400px] flex flex-col">
//                     <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
//                       <div className="flex items-center gap-2 font-bold text-slate-700 text-[10px] tracking-widest">
//                         <TableIcon size={14} className="text-blue-600" /> PRATINJAU DATA
//                       </div>
//                       <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-md shadow-blue-100">
//                         {filteredRows.length} BARIS TERPILIH
//                       </div>
//                     </div>
                    
//                     <div className="overflow-x-auto flex-1">
//                       <table className="w-full text-left text-[11px]">
//                         <thead className="bg-slate-50/50">
//                           <tr>
//                             {columns.map(col => selectedColumns[col] && (
//                               <th key={col} className="px-6 py-4 font-bold text-slate-400 uppercase border-b border-slate-100 whitespace-nowrap">
//                                 {col}
//                               </th>
//                             ))}
//                           </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-50">
//                           {filteredRows.slice(0, 15).map((row, idx) => (
//                             <tr key={idx} className="hover:bg-blue-50/10 transition-colors">
//                               {columns.map(col => selectedColumns[col] && (
//                                 <td key={col} className="px-6 py-4 text-slate-600 whitespace-nowrap">
//                                   {row[col] instanceof Date 
//                                     ? row[col].toLocaleDateString('id-ID') 
//                                     : row[col]?.toString() || "-"}
//                                 </td>
//                               ))}
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
                    
//                     {filteredRows.length === 0 && (
//                       <div className="p-20 text-center text-slate-400 text-sm">
//                         Data tidak ditemukan. Coba ubah filter Anda.
//                       </div>
//                     )}
//                   </div>

//                   {/* Main Action Button */}
//                   <button 
//                     onClick={downloadExcel}
//                     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-[1.5rem] flex items-center justify-center gap-3 shadow-xl shadow-blue-500/30 transition-all active:scale-[0.98] group"
//                   >
//                     <Download size={22} className="group-hover:translate-y-0.5 transition-transform" /> 
//                     Unduh Data Terpilih ({filteredRows.length} Baris)
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }


// BAGUSS

// "use client";

// import { useState, useMemo } from 'react';
// import * as XLSX from 'xlsx';
// import { 
//   FileUp, 
//   Download, 
//   Check, 
//   Plus, 
//   FileSpreadsheet, 
//   Trash2, 
//   Search, 
//   Table as TableIcon, 
//   ChevronDown, 
//   Filter, 
//   Calendar,
//   Layers
// } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function ExcelFilterPage() {
//   const [data, setData] = useState([]);
//   const [columns, setColumns] = useState([]);
//   const [selectedColumns, setSelectedColumns] = useState({});
//   const [fileName, setFileName] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
  
//   const [dateColumn, setDateColumn] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const [skpdColumn, setSkpdColumn] = useState("");
//   const [availableSkpd, setAvailableSkpd] = useState([]);
//   const [selectedSkpd, setSelectedSkpd] = useState("ALL");

//   // State Baru: Filter Sub SKPD
//   const [subSkpdColumn, setSubSkpdColumn] = useState("");
//   const [availableSubSkpd, setAvailableSubSkpd] = useState([]);
//   const [selectedSubSkpd, setSelectedSubSkpd] = useState("ALL");

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFileName(file.name.replace(/\.[^/.]+$/, ""));

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const workbook = XLSX.read(event.target.result, { type: 'binary', cellDates: true });
//       const sheetName = workbook.SheetNames[0];
//       const sheet = workbook.Sheets[sheetName];
//       const parsedData = XLSX.utils.sheet_to_json(sheet);

//       if (parsedData.length > 0) {
//         const cols = Object.keys(parsedData[0]);
//         setData(parsedData);
//         setColumns(cols);
        
//         // Deteksi Kolom
//         const fDate = cols.find(c => c.toLowerCase().includes('date') || c.toLowerCase().includes('tanggal'));
//         const fSkpd = cols.find(c => c.toLowerCase().includes('skpd') || c.toLowerCase().includes('opd'));
//         const fSub = cols.find(c => c.toLowerCase().includes('sub') || c.toLowerCase().includes('bidang') || c.toLowerCase().includes('unit'));
        
//         if (fDate) setDateColumn(fDate);
        
//         if (fSkpd) {
//           setSkpdColumn(fSkpd);
//           setAvailableSkpd([...new Set(parsedData.map(item => item[fSkpd]))].filter(Boolean).sort());
//         }

//         if (fSub) {
//           setSubSkpdColumn(fSub);
//           setAvailableSubSkpd([...new Set(parsedData.map(item => item[fSub]))].filter(Boolean).sort());
//         }

//         const initialSelection = {};
//         cols.forEach(col => initialSelection[col] = true);
//         setSelectedColumns(initialSelection);
//       }
//     };
//     reader.readAsBinaryString(file);
//   };

//   const filteredRows = useMemo(() => {
//     return data.filter(row => {
//       const matchesSearch = Object.values(row).some(val => 
//         String(val).toLowerCase().includes(searchTerm.toLowerCase())
//       );

//       let matchesDate = true;
//       if (dateColumn && row[dateColumn]) {
//         const cellDate = new Date(row[dateColumn]);
//         if (startDate) matchesDate = matchesDate && cellDate >= new Date(startDate);
//         if (endDate) {
//           const end = new Date(endDate);
//           end.setHours(23, 59, 59);
//           matchesDate = matchesDate && cellDate <= end;
//         }
//       }

//       let matchesSkpd = selectedSkpd === "ALL" || String(row[skpdColumn]) === String(selectedSkpd);
//       let matchesSub = selectedSubSkpd === "ALL" || String(row[subSkpdColumn]) === String(selectedSubSkpd);

//       return matchesSearch && matchesDate && matchesSkpd && matchesSub;
//     });
//   }, [data, searchTerm, dateColumn, startDate, endDate, skpdColumn, selectedSkpd, subSkpdColumn, selectedSubSkpd]);

//   const downloadExcel = () => {
//     const exportData = filteredRows.map(row => {
//       let fRow = {};
//       columns.forEach(col => { if (selectedColumns[col]) fRow[col] = row[col]; });
//       return fRow;
//     });
//     const ws = XLSX.utils.json_to_sheet(exportData);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Filtered");
//     XLSX.writeFile(wb, `${fileName}_Filtered.xlsx`);
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-10">
//       <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
//         <div className="max-w-7xl mx-auto flex justify-between items-center">
//           <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
//             <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-lg shadow-blue-200"><FileSpreadsheet size={20}/></div>
//             <span>Excel<span className="text-blue-600">Pure</span></span>
//           </div>
//           {data.length > 0 && (
//             <button onClick={() => window.location.reload()} className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-sm font-medium transition-colors">
//               <Trash2 size={16} /> Ganti File
//             </button>
//           )}
//         </div>
//       </nav>

//       <div className="max-w-7xl mx-auto p-6 md:p-8">
//         <AnimatePresence mode="wait">
//           {data.length === 0 ? (
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-20 text-center">
//               <div className="max-w-xl mx-auto border-2 border-dashed border-slate-200 rounded-[2.5rem] p-20 bg-white hover:border-blue-400 transition-all cursor-pointer relative group">
//                 <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
//                 <FileUp className="mx-auto text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={48} />
//                 <h2 className="text-xl font-bold mb-2 text-slate-800">Unggah Data SKPD</h2>
//                 <p className="text-slate-400 text-sm font-medium">Klik untuk memilih file Excel</p>
//               </div>
//             </motion.div>
//           ) : (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              
//               {/* Filter Panel Multi-Dropdown */}
//               <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  
//                   {/* SKPD Utama */}
//                   <div className="space-y-2">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Filter size={12} className="text-blue-500" /> SKPD Utama
//                     </label>
//                     <div className="relative">
//                       <select value={selectedSkpd} onChange={(e) => setSelectedSkpd(e.target.value)}
//                         className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-blue-500/10 outline-none cursor-pointer pr-10">
//                         <option value="ALL">Semua SKPD</option>
//                         {availableSkpd.map(s => <option key={s} value={s}>{s}</option>)}
//                       </select>
//                       <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
//                     </div>
//                   </div>

//                   {/* Sub SKPD / Bidang */}
//                   <div className="space-y-2">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Layers size={12} className="text-emerald-500" /> Sub SKPD / Unit
//                     </label>
//                     <div className="relative">
//                       <select value={selectedSubSkpd} onChange={(e) => setSelectedSubSkpd(e.target.value)}
//                         className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-blue-500/10 outline-none cursor-pointer pr-10 ${!subSkpdColumn && 'opacity-50'}`}
//                         disabled={!subSkpdColumn}>
//                         <option value="ALL">{subSkpdColumn ? "Semua Sub SKPD" : "Kolom tidak ada"}</option>
//                         {availableSubSkpd.map(s => <option key={s} value={s}>{s}</option>)}
//                       </select>
//                       <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
//                     </div>
//                   </div>

//                   {/* Date Range */}
//                   <div className="lg:col-span-2 space-y-2">
//                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
//                       <Calendar size={12} className="text-orange-500" /> Rentang Tanggal
//                     </label>
//                     <div className="grid grid-cols-2 gap-4">
//                       <input type="date" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500/10 shadow-inner" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
//                       <input type="date" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-500/10 shadow-inner" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
//                     </div>
//                   </div>

//                   {/* Search Bar */}
//                   <div className="md:col-span-4 space-y-2">
//                     <input type="text" placeholder="Pencarian cepat nama atau keterangan..." 
//                       className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/10"
//                       value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
//                   </div>
//                 </div>
//               </div>

//               {/* Main Content */}
//               <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//                 <aside className="lg:col-span-1">
//                   <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 sticky top-28">
//                     <h3 className="font-bold text-slate-800 text-xs mb-4 uppercase tracking-tighter">Pilih Kolom</h3>
//                     <div className="space-y-1 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
//                       {columns.map(col => (
//                         <div key={col} onClick={() => setSelectedColumns(p => ({...p, [col]: !p[col]}))}
//                           className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer text-[11px] border transition-all ${selectedColumns[col] ? "bg-blue-50 border-blue-100 text-blue-700 font-medium" : "bg-white border-transparent text-slate-400"}`}>
//                           <span className="truncate">{col}</span>
//                           {selectedColumns[col] ? <Check size={14} /> : <Plus size={14} className="opacity-30" />}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </aside>

//                 <div className="lg:col-span-3 space-y-4">
//                   <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden min-h-[400px]">
//                     <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
//                       <div className="flex items-center gap-2 font-bold text-slate-700 text-[10px] tracking-widest uppercase">Pratinjau Data</div>
//                       <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold">{filteredRows.length} Baris</div>
//                     </div>
//                     <div className="overflow-x-auto">
//                       <table className="w-full text-left text-[11px]">
//                         <thead className="bg-slate-50/50">
//                           <tr>
//                             {columns.map(col => selectedColumns[col] && (
//                               <th key={col} className="px-6 py-4 font-bold text-slate-400 uppercase border-b border-slate-100 whitespace-nowrap">{col}</th>
//                             ))}
//                           </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-50 text-slate-600">
//                           {filteredRows.slice(0, 10).map((row, idx) => (
//                             <tr key={idx} className="hover:bg-blue-50/10">
//                               {columns.map(col => selectedColumns[col] && (
//                                 <td key={col} className="px-6 py-4 whitespace-nowrap">
//                                   {row[col] instanceof Date ? row[col].toLocaleDateString('id-ID') : row[col]?.toString() || "-"}
//                                 </td>
//                               ))}
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>

//                   <button onClick={downloadExcel}
//                     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-blue-500/30 transition-all active:scale-[0.98]">
//                     <Download size={22} /> Download Hasil ({filteredRows.length} Baris)
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { 
  FileUp, Download, Check, FileSpreadsheet, 
  Trash2, Search, Table as TableIcon, ChevronDown, 
  Filter, Calendar, Layers, ChevronUp, GripVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExcelFilterPage() {
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState({});
  const [fileName, setFileName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  const [dateColumn, setDateColumn] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [skpdColumn, setSkpdColumn] = useState("");
  const [availableSkpd, setAvailableSkpd] = useState([]);
  const [selectedSkpd, setSelectedSkpd] = useState("ALL");

  const [subSkpdColumn, setSubSkpdColumn] = useState("");
  const [availableSubSkpd, setAvailableSubSkpd] = useState([]);
  const [selectedSubSkpd, setSelectedSubSkpd] = useState("ALL");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name.replace(/\.[^/.]+$/, ""));

    const reader = new FileReader();
    reader.onload = (event) => {
      const workbook = XLSX.read(event.target.result, { type: 'binary', cellDates: true });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const parsedData = XLSX.utils.sheet_to_json(sheet);

      if (parsedData.length > 0) {
        const cols = Object.keys(parsedData[0]);
        setData(parsedData);
        setColumns(cols);
        
        const fDate = cols.find(c => c.toLowerCase().includes('date') || c.toLowerCase().includes('tanggal'));
        const fSkpd = cols.find(c => c.toLowerCase().includes('skpd') || c.toLowerCase().includes('opd'));
        const fSub = cols.find(c => c.toLowerCase().includes('sub') || c.toLowerCase().includes('bidang') || c.toLowerCase().includes('unit'));
        
        if (fDate) setDateColumn(fDate);
        if (fSkpd) {
          setSkpdColumn(fSkpd);
          setAvailableSkpd([...new Set(parsedData.map(item => item[fSkpd]))].filter(Boolean).sort());
        }
        if (fSub) {
          setSubSkpdColumn(fSub);
          setAvailableSubSkpd([...new Set(parsedData.map(item => item[fSub]))].filter(Boolean).sort());
        }

        const initialSelection = {};
        cols.forEach(col => initialSelection[col] = true);
        setSelectedColumns(initialSelection);
      }
    };
    reader.readAsBinaryString(file);
  };

  const moveColumn = (index, direction) => {
    const newColumns = [...columns];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newColumns.length) return;
    [newColumns[index], newColumns[targetIndex]] = [newColumns[targetIndex], newColumns[index]];
    setColumns(newColumns);
  };

  const filteredRows = useMemo(() => {
    return data.filter(row => {
      const matchesSearch = Object.values(row).some(val => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );
      let matchesDate = true;
      if (dateColumn && row[dateColumn]) {
        const cellDate = new Date(row[dateColumn]);
        if (startDate) matchesDate = matchesDate && cellDate >= new Date(startDate);
        if (endDate) {
          const end = new Date(endDate);
          end.setHours(23, 59, 59);
          matchesDate = matchesDate && cellDate <= end;
        }
      }
      let matchesSkpd = selectedSkpd === "ALL" || String(row[skpdColumn]) === String(selectedSkpd);
      let matchesSub = selectedSubSkpd === "ALL" || String(row[subSkpdColumn]) === String(selectedSubSkpd);
      return matchesSearch && matchesDate && matchesSkpd && matchesSub;
    });
  }, [data, searchTerm, dateColumn, startDate, endDate, skpdColumn, selectedSkpd, subSkpdColumn, selectedSubSkpd]);

  const downloadExcel = () => {
    const exportData = filteredRows.map(row => {
      let fRow = {};
      columns.forEach(col => {
        if (selectedColumns[col]) fRow[col] = row[col];
      });
      return fRow;
    });
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Filtered");
    XLSX.writeFile(wb, `${fileName}_Urutan_Kustom.xlsx`);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 pb-10">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="bg-blue-600 p-2 rounded-lg text-white"><FileSpreadsheet size={20}/></div>
            <span>Excel<span className="text-blue-600">Pro</span></span>
          </div>
          {data.length > 0 && (
            <button onClick={() => window.location.reload()} className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2">
              <Trash2 size={16} /> Ganti File
            </button>
          )}
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {data.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-20 flex justify-center">
              <div className="w-full max-w-lg border-4 border-dashed border-slate-300 rounded-[3rem] p-16 bg-white hover:border-blue-500 transition-all cursor-pointer relative group text-center">
                <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                <FileUp className="mx-auto text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={60} />
                <h2 className="text-2xl font-black text-slate-800">Klik & Upload Excel</h2>
                <p className="text-slate-400 mt-2">Data SKPD akan diproses secara otomatis</p>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              
              {/* Filter Row */}
              <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Filter size={14}/> SKPD</label>
                  <select value={selectedSkpd} onChange={(e) => setSelectedSkpd(e.target.value)} className="w-full bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500">
                    <option value="ALL">Semua SKPD</option>
                    {availableSkpd.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Layers size={14}/> Sub SKPD</label>
                  <select value={selectedSubSkpd} onChange={(e) => setSelectedSubSkpd(e.target.value)} className="w-full bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500" disabled={!subSkpdColumn}>
                    <option value="ALL">Semua Sub SKPD</option>
                    {availableSubSkpd.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="lg:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-2"><Calendar size={14}/> Rentang Waktu</label>
                  <div className="flex gap-3">
                    <input type="date" className="w-full bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    <input type="date" className="w-full bg-slate-100 border-none rounded-2xl px-4 py-3 text-sm" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Panel Penyusun Kolom */}
                <div className="lg:col-span-4 bg-white rounded-[2rem] p-6 shadow-xl border border-slate-100 h-fit">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                    Urutan Kolom Excel
                    <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-500">Gunakan Panah Untuk Pindah</span>
                  </h3>
                  <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {columns.map((col, index) => (
                      <div key={col} className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${selectedColumns[col] ? "bg-blue-50 border-blue-200" : "bg-white border-slate-100 opacity-50"}`}>
                        <span className="text-[10px] font-bold text-blue-400 w-4">{index + 1}</span>
                        <input type="checkbox" checked={selectedColumns[col]} onChange={() => setSelectedColumns(p => ({...p, [col]: !p[col]}))} className="w-4 h-4 rounded text-blue-600 focus:ring-0" />
                        <span className="text-xs font-bold text-slate-700 flex-1 truncate">{col}</span>
                        
                        <div className="flex flex-col gap-1">
                          <button onClick={() => moveColumn(index, 'up')} disabled={index === 0} className="p-1 hover:bg-white rounded-md text-blue-600 disabled:text-slate-300">
                            <ChevronUp size={16} />
                          </button>
                          <button onClick={() => moveColumn(index, 'down')} disabled={index === columns.length - 1} className="p-1 hover:bg-white rounded-md text-blue-600 disabled:text-slate-300">
                            <ChevronDown size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preview & Download */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">
                    <div className="px-8 py-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                      <span className="text-xs font-black text-slate-400 uppercase">Preview Hasil</span>
                      <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold">{filteredRows.length} Baris</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="bg-slate-50/50">
                            {columns.map(col => selectedColumns[col] && (
                              <th key={col} className="px-6 py-5 font-bold text-slate-500 uppercase border-b border-slate-100 whitespace-nowrap">{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {filteredRows.slice(0, 10).map((row, idx) => (
                            <tr key={idx} className="hover:bg-blue-50/30 transition-colors">
                              {columns.map(col => selectedColumns[col] && (
                                <td key={col} className="px-6 py-4 whitespace-nowrap text-slate-600 font-medium">
                                  {row[col] instanceof Date ? row[col].toLocaleDateString('id-ID') : row[col]?.toString() || "-"}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <button onClick={downloadExcel} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-3xl flex items-center justify-center gap-4 shadow-2xl shadow-blue-500/40 transition-all hover:-translate-y-1 active:scale-95">
                    <Download size={24} />
                    <div className="text-left leading-tight">
                      <p className="text-lg">Download File Excel</p>
                      <p className="text-xs font-normal opacity-80">Sesuai urutan kolom yang Anda susun</p>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}