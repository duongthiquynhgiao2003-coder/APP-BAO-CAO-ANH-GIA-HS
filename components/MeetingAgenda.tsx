
import React, { useEffect } from 'react';
import { X, Calendar, BookOpen, UserCheck, Star, MessageCircle, Flag, Settings } from 'lucide-react';
import { ClassMetadata } from '../types';

interface MeetingAgendaProps {
  metadata: ClassMetadata;
  onClose: () => void;
}

const IMAGES = {
  chungCake: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Food%20Drink/Cooked%20Rice.png", // Thay thế tạm bằng icon cơm cuộn/truyền thống hoặc vẽ CSS
  teacher: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Teacher%20Medium-Light%20Skin%20Tone.png",
  student: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Boy%20Medium-Light%20Skin%20Tone.png",
  cloud: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Cloud.png"
};

export const MeetingAgenda: React.FC<MeetingAgendaProps> = ({ metadata, onClose }) => {
  
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const agendaItems = [
    { text: "BÁO CÁO KẾT QUẢ VÀ HOẠT ĐỘNG GIÁO DỤC CỦA NHÀ TRƯỜNG", icon: <BookOpen className="w-5 h-5" /> },
    { text: "SƠ KẾT TÌNH HÌNH CỦA LỚP TRONG HỌC KỲ 1", icon: <Calendar className="w-5 h-5" /> },
    { text: "VINH DANH TUYÊN DƯƠNG", icon: <Star className="w-5 h-5" /> },
    { text: "KẾ HOẠCH CỦA LỚP TRONG HỌC KỲ 2", icon: <Settings className="w-5 h-5" /> },
    { text: "Ý KIẾN CỦA BAN PHỤ HUYNH", icon: <MessageCircle className="w-5 h-5" /> },
    { text: "TỔNG KẾT VÀ BẾ MẠC", icon: <Flag className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-[#FFF8E7] overflow-hidden flex items-center justify-center font-sans select-none">
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          @keyframes slide-in {
            from { opacity: 0; transform: translateX(-50px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .animate-float { animation: float 5s ease-in-out infinite; }
          .slide-in { animation: slide-in 0.8s ease-out forwards; }
          .vietnamese-red-pattern {
             background-image: radial-gradient(#d32f2f 0.5px, transparent 0.5px);
             background-size: 15px 15px;
          }
        `}
      </style>

      {/* Tet Background Elements */}
      <div className="absolute inset-y-0 left-0 w-48 bg-red-600 shadow-2xl z-0 flex flex-col items-center pt-20">
         <div className="w-24 h-24 bg-white/10 rounded-full blur-2xl absolute top-10"></div>
         {/* Traditional Red Pattern Overly */}
         <div className="absolute inset-0 vietnamese-red-pattern opacity-20"></div>
         <div className="relative z-10 space-y-12">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-16 h-16 border-4 border-yellow-400 rounded-full flex items-center justify-center text-yellow-400 font-black text-2xl rotate-45 opacity-40">
                福
              </div>
            ))}
         </div>
      </div>

      <div className="absolute top-10 left-60 z-10 slide-in">
        <div className="bg-orange-500 text-white px-8 py-4 rounded-full shadow-xl flex items-center gap-4 border-b-4 border-orange-700">
           <span className="text-4xl font-black tracking-tight uppercase">Nội dung cuộc họp</span>
        </div>
      </div>

      <button onClick={onClose} className="absolute top-10 right-10 z-20 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110">
        <X className="w-6 h-6" />
      </button>

      {/* Clouds Decorations */}
      <img src={IMAGES.cloud} className="absolute top-10 right-40 w-24 opacity-40 animate-float" style={{animationDelay: '1s'}} />
      <img src={IMAGES.cloud} className="absolute top-40 left-80 w-32 opacity-20 animate-float" />

      {/* Main Content Area */}
      <div className="ml-48 w-full max-w-6xl p-12 relative z-10 flex items-start gap-12">
        
        {/* Agenda List */}
        <div className="flex-1 space-y-6">
          {agendaItems.map((item, index) => (
            <div 
              key={index} 
              className="group flex items-center gap-6 slide-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* The "Bánh Chưng" icon - Styled CSS */}
              <div className="relative w-16 h-16 flex-shrink-0 flex items-center justify-center">
                 <div className="absolute inset-0 bg-green-700 rounded-lg rotate-12 group-hover:rotate-0 transition-transform shadow-md"></div>
                 <div className="absolute inset-0 bg-green-600 rounded-lg -rotate-3 group-hover:rotate-0 transition-transform border border-green-500"></div>
                 {/* Strings on Bánh Chưng */}
                 <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white/30 -translate-x-1/2"></div>
                 <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-white/30 -translate-y-1/2"></div>
                 {/* Red Label */}
                 <div className="absolute w-6 h-6 bg-red-600 rotate-45 border border-yellow-400 flex items-center justify-center">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                 </div>
              </div>

              <div className="flex-1 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border-l-8 border-orange-500 shadow-md group-hover:bg-white group-hover:shadow-xl group-hover:-translate-x-2 transition-all cursor-default">
                 <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">
                   {item.text}
                 </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Illustrations Area */}
        <div className="w-1/3 flex flex-col items-center justify-center relative">
           
           {/* Stamp/Watermark reproduction from image */}
           <div className="absolute -top-20 right-0 w-64 h-64 border-4 border-red-500/20 rounded-full flex flex-col items-center justify-center rotate-12 pointer-events-none">
              <div className="text-red-500/20 font-black text-xl uppercase">Nguyễn Thảo</div>
              <div className="text-red-500/20 font-bold text-sm">0949764193</div>
              <div className="flex gap-4 mt-2">
                 <span className="text-red-500/10 font-bold">2024</span>
                 <span className="text-red-500/10 font-bold">2025</span>
              </div>
           </div>

           <div className="relative">
              <div className="absolute -inset-10 bg-orange-200/30 rounded-full blur-3xl"></div>
              
              {/* Teacher & Student Characters */}
              <div className="flex items-end -space-x-10 relative z-10 animate-float">
                 <div className="w-48 h-48 bg-white/50 rounded-full p-4 shadow-2xl border-4 border-white flex items-center justify-center">
                    <img src={IMAGES.teacher} alt="Teacher" className="w-full h-full object-contain" />
                 </div>
                 <div className="w-32 h-32 bg-white/50 rounded-full p-3 shadow-2xl border-4 border-white flex items-center justify-center -mb-8">
                    <img src={IMAGES.student} alt="Student" className="w-full h-full object-contain" />
                 </div>
              </div>

              {/* Class Info Overlay */}
              <div className="mt-16 bg-white/90 p-6 rounded-3xl shadow-2xl border-2 border-orange-100 text-center relative z-20 max-w-xs">
                 <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Năm học 2024 - 2025</div>
                 <div className="text-2xl font-black text-indigo-900 mb-1">{metadata.grade || 'LỚP HỌC'}</div>
                 <div className="h-1 w-12 bg-orange-500 mx-auto rounded-full mb-3"></div>
                 <div className="text-sm font-bold text-slate-600">GV: {metadata.teacher || 'Chưa cập nhật'}</div>
              </div>
           </div>

        </div>
      </div>

      {/* Decorative Tet Branches (Simulation) */}
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
         <div className="absolute bottom-10 right-10 w-4 h-96 bg-amber-900 rotate-12 rounded-full"></div>
         <div className="absolute bottom-40 right-40 w-64 h-4 bg-amber-900 -rotate-12 rounded-full"></div>
      </div>

    </div>
  );
};
