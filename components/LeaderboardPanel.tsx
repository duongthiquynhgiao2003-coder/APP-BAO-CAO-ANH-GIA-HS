
import React from 'react';
import { Student } from '../types';
import { Trophy, Medal, AlertCircle, TrendingUp, UserCheck, HeartPulse } from 'lucide-react';

interface LeaderboardPanelProps {
  students: Student[];
}

export const LeaderboardPanel: React.FC<LeaderboardPanelProps> = ({ students }) => {
  if (students.length === 0) return null;

  // Sắp xếp danh sách học sinh theo điểm giảm dần
  const sortedStudents = [...students].sort((a, b) => b.score - a.score);
  
  // Top 5 bạn xuất sắc
  const top5 = sortedStudents.slice(0, 5);
  
  // Các bạn cần cải thiện (điểm < 5 hoặc 3 bạn cuối bảng nếu tất cả đều >= 5)
  const lowScoring = students.filter(s => s.score < 5).sort((a, b) => a.score - b.score);
  const bottom3 = lowScoring.length > 0 ? lowScoring : sortedStudents.slice(-3).reverse();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* BẢNG VÀNG VINH DANH */}
      <div className="bg-white rounded-2xl shadow-sm border border-yellow-200 overflow-hidden">
        <div className="bg-gradient-to-r from-yellow-500 to-amber-600 p-4 flex items-center justify-between">
          <h2 className="text-white font-bold flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            TOP 5 CHIẾN BINH XUẤT SẮC
          </h2>
          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm font-medium">
            Học kỳ 1
          </span>
        </div>
        <div className="p-2">
          <div className="divide-y divide-slate-50">
            {top5.map((s, index) => (
              <div key={s.id} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors rounded-xl group">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black shadow-sm 
                      ${index === 0 ? 'bg-yellow-100 text-yellow-600 border-2 border-yellow-400' : 
                        index === 1 ? 'bg-slate-100 text-slate-500 border-2 border-slate-300' : 
                        index === 2 ? 'bg-orange-100 text-orange-600 border-2 border-orange-300' : 
                        'bg-indigo-50 text-indigo-500 border border-indigo-100'}`}
                    >
                      {index < 3 ? <Medal className="w-5 h-5" /> : index + 1}
                    </div>
                    {index === 0 && (
                       <div className="absolute -top-2 -left-1 rotate-[-20deg]">
                         <Trophy className="w-4 h-4 text-yellow-500" />
                       </div>
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{s.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                      {index === 0 ? 'Thủ khoa lớp' : index < 3 ? 'Bảng nhãn' : 'Học sinh giỏi'}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-indigo-600">{s.score}</div>
                  <div className="text-[10px] text-emerald-500 font-bold flex items-center gap-1 justify-end">
                    <TrendingUp className="w-3 h-3" /> TOP {index + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GÓC CẦN CỐ GẮNG */}
      <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 flex items-center justify-between">
          <h2 className="text-white font-bold flex items-center gap-2">
            <HeartPulse className="w-5 h-5" />
            GÓC NỖ LỰC & CẢI THIỆN
          </h2>
          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm font-medium">
            Cần hỗ trợ
          </span>
        </div>
        <div className="p-2">
          <div className="divide-y divide-slate-50">
            {bottom3.map((s, index) => (
              <div key={s.id} className="flex items-center justify-between p-3 hover:bg-orange-50/50 transition-colors rounded-xl group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-700">{s.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium max-w-[150px] truncate">
                      Hạn chế: {s.challenge || 'Chưa xác định'}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-orange-500">{s.score}</div>
                  <button className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold hover:bg-orange-200 transition-colors">
                    Lên kế hoạch
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
             <div className="text-xs text-blue-700 italic flex items-start gap-2">
                <UserCheck className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Lời khuyên:</strong> Nhóm này cần được kèm cặp thêm sau giờ học hoặc phân công các bạn trong Top 5 hỗ trợ (mô hình Đôi bạn cùng tiến).
                </span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
