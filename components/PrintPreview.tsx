import React from 'react';
import { Student, ClassMetadata } from '../types';
import { Printer, Map as MapIcon, Shield } from 'lucide-react';

interface PrintPreviewProps {
  students: Student[];
  metadata: ClassMetadata;
}

export const PrintPreview: React.FC<PrintPreviewProps> = ({ students, metadata }) => {
  const printContent = (id: string) => {
    const content = document.getElementById(id);
    if (!content) return;
    
    // Create an iframe to print
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write('<html><head><title>In Ấn</title>');
      // Inject Tailwind CDN for print styles
      doc.write('<script src="https://cdn.tailwindcss.com"></script>');
      doc.write('<style>@media print { .no-print { display: none; } body { padding: 20px; -webkit-print-color-adjust: exact; } .page-break { break-inside: avoid; page-break-inside: avoid; } }</style>');
      doc.write('</head><body>');
      doc.write(content.innerHTML);
      doc.write('</body></html>');
      doc.close();
      
      // Wait for resources to load (esp. CDN)
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
        document.body.removeChild(iframe);
      }, 1000);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Printer className="w-5 h-5 text-indigo-600" />
          In Ấn & Xuất File
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => printContent('warrior-cards')}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Shield className="w-4 h-4" /> In Phiếu
          </button>
          <button 
             onClick={() => printContent('goal-map')}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <MapIcon className="w-4 h-4" /> In Bản Đồ
          </button>
        </div>
      </div>

      <div className="border rounded-lg bg-slate-50 p-4 overflow-hidden h-[500px] overflow-y-auto relative">
        <div className="absolute top-2 right-4 text-xs font-bold text-slate-400 uppercase tracking-widest pointer-events-none">Chế Độ Xem Trước</div>
        
        {/* Warrior Cards Section */}
        <div id="warrior-cards" className="space-y-8">
           <div className="hidden print:block mb-4 text-center">
             <h1 className="text-2xl font-bold">Phiếu Chiến Binh Lớp Học</h1>
             <p>{metadata.school} • {metadata.grade}</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-4">
            {students.map((s) => (
              <div key={s.id} className="page-break bg-white border-2 border-slate-800 rounded-lg p-4 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-slate-800 text-white text-xs px-2 py-1 rounded-bl-lg font-bold">
                  {s.score} ĐIỂM
                </div>
                <div className="flex items-center gap-3 mb-3 border-b border-slate-100 pb-2">
                   <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">🎓</div>
                   <div>
                     <div className="font-bold text-lg leading-tight">{s.name || 'Tên Học Sinh'}</div>
                     <div className="text-xs text-slate-500">{metadata.grade} • {metadata.teacher}</div>
                   </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">Điểm Mạnh</div>
                    <div className="bg-emerald-50 text-emerald-900 px-2 py-1 rounded border border-emerald-100">
                      {s.strength || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-1">Cần Cố Gắng</div>
                    <div className="bg-amber-50 text-amber-900 px-2 py-1 rounded border border-amber-100">
                      {s.challenge || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">Mục Tiêu Tuần</div>
                    <div className="bg-blue-50 text-blue-900 px-2 py-1 rounded border border-blue-100 italic">
                       "{s.weeklyGoal || 'Sẽ cố gắng hết sức!'}"
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Separator for preview logic, hidden in print if we print separately, but here we keep them in one DOM for simplicity unless printed by ID */}
        <div className="my-8 border-t-2 border-dashed border-slate-300"></div>

        {/* Goal Map Section */}
        <div id="goal-map" className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm print:border-none print:shadow-none">
          <h2 className="text-xl font-bold text-center mb-2">Bản Đồ Mục Tiêu 7 Ngày</h2>
          <p className="text-center text-slate-500 mb-6">{metadata.school} — {metadata.grade}</p>
          
          <div className="grid grid-cols-3 gap-6">
             <div className="border border-blue-200 rounded-lg p-4 bg-blue-50/50">
               <h3 className="font-bold text-blue-800 border-b border-blue-200 pb-2 mb-3">Mục Tiêu Học Tập</h3>
               <ul className="list-disc pl-4 space-y-2 text-sm text-blue-900">
                 {students.slice(0, 8).map(s => (
                   <li key={s.id}><span className="font-semibold">{s.name}:</span> {s.weeklyGoal || 'Học tập chăm chỉ'}</li>
                 ))}
                 {students.length > 8 && <li className="italic text-slate-400">...và {students.length - 8} bạn khác</li>}
               </ul>
             </div>

             <div className="border border-emerald-200 rounded-lg p-4 bg-emerald-50/50">
               <h3 className="font-bold text-emerald-800 border-b border-emerald-200 pb-2 mb-3">Kỹ Năng Xã Hội</h3>
               <ul className="list-disc pl-4 space-y-2 text-sm text-emerald-900">
                  {students.slice(0, 8).map(s => (
                   <li key={s.id}><span className="font-semibold">{s.name}:</span> {s.strength.includes('help') ? 'Giúp đỡ bạn' : 'Hòa đồng'}</li>
                 ))}
               </ul>
             </div>

             <div className="border border-amber-200 rounded-lg p-4 bg-amber-50/50">
               <h3 className="font-bold text-amber-800 border-b border-amber-200 pb-2 mb-3">Phát Triển Bản Thân</h3>
               <ul className="list-disc pl-4 space-y-2 text-sm text-amber-900">
                  {students.slice(0, 8).map(s => (
                   <li key={s.id}><span className="font-semibold">{s.name}:</span> Khắc phục: {s.challenge || 'Khó khăn'}</li>
                 ))}
               </ul>
             </div>
          </div>
          <div className="mt-8 text-center text-xs text-slate-400">Tạo bởi Ứng Dụng Quản Lý Lớp Học</div>
        </div>

      </div>
    </div>
  );
};