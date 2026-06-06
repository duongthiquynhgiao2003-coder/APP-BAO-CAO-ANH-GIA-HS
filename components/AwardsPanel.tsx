
import React, { useState } from 'react';
import { Awards, Student } from '../types';
import { Trophy, Star, Sparkles, Loader2, RotateCcw } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface AwardsPanelProps {
  awards: Awards;
  autoMode: boolean;
  onToggleAuto: (val: boolean) => void;
  onSetCustomImage: (key: string, url: string | null) => void;
}

const DEFAULT_IMAGES = {
  winner: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Rocket.png",
  kindness: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Sparkling%20Heart.png",
  creative: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Light%20Bulb.png",
  persistence: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Flexed%20Biceps.png",
};

export const AwardsPanel: React.FC<AwardsPanelProps> = ({ awards, autoMode, onToggleAuto, onSetCustomImage }) => {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const generatePixarImage = async (key: string) => {
    if (!process.env.API_KEY) {
      alert("Thiếu API Key để tạo ảnh.");
      return;
    }

    setLoadingKey(key);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let specificPrompt = "";
      if (key === 'persistence') {
        specificPrompt = "A cute 3D Pixar-style golden star character wearing a bright red sweatband. The star looks very determined and is holding two tiny silver dumbbells, puffing its cheeks out in effort. Soft rounded aesthetic, professional studio lighting, vibrant colors, clay-like texture, 4k high quality render, bokeh background.";
      } else if (key === 'winner') {
        specificPrompt = "A 3D Pixar-style sleek rocket ship character with a big friendly smile and large expressive eyes. It is launching upwards leaving a trail of magical stardust and colorful sparkles. High gloss finish, vibrant blue and white colors, soft shadows, 4k render.";
      } else if (key === 'kindness') {
        specificPrompt = "A 3D Pixar-style translucent pink heart character with warm eyes and a sweet smile, holding a tiny soft white teddy bear. Glowing from within, soft lighting, plush materials, vibrant rose colors, 4k render.";
      } else {
        specificPrompt = "A 3D Pixar-style glowing light bulb character with tiny white gloves and sneakers, pointing upwards as if having a brilliant idea. Warm internal glow, clear glass texture, vibrant yellow, soft classroom-like background blur, 4k render.";
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: specificPrompt }] },
      });

      let imageUrl = "";
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        onSetCustomImage(key, imageUrl);
      }
    } catch (error) {
      console.error("Lỗi tạo ảnh:", error);
      alert("Không thể tạo ảnh lúc này. Vui lòng thử lại sau.");
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-full relative overflow-hidden">
      <div className="absolute -right-8 -top-8 text-yellow-100 opacity-20 pointer-events-none">
        <Star className="w-32 h-32 fill-current" />
      </div>

      <style>
        {`
          @keyframes pixar-float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(3deg); }
          }
          .animate-pixar-3d {
            animation: pixar-float 4s ease-in-out infinite;
            filter: drop-shadow(0 10px 15px rgba(0,0,0,0.15));
          }
          .award-card-glow {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .award-card-glow:hover {
            transform: translateY(-4px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
          }
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          .shimmer-loading {
            background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
          }
        `}
      </style>

      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-xl font-black text-slate-800 flex items-center gap-2 tracking-tight">
          <Trophy className="w-6 h-6 text-yellow-500 fill-yellow-100" />
          KHEN THƯỞNG TUẦN
        </h2>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-500 cursor-pointer hover:text-indigo-600 transition-colors uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
          <input
            type="checkbox"
            checked={autoMode}
            onChange={(e) => onToggleAuto(e.target.checked)}
            className="rounded text-indigo-600 focus:ring-indigo-500"
          />
          Tự Động
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 relative z-10">
        <AwardCard
          id="winner"
          imgSrc={awards.customImages?.winner || DEFAULT_IMAGES.winner}
          isCustom={!!awards.customImages?.winner}
          title="Ngôi Sao Tiến Bộ"
          student={awards.winner}
          description="Dẫn đầu bảng điểm tuần"
          gradient="from-blue-50 to-indigo-50"
          accentColor="text-indigo-600"
          borderColor="border-indigo-100"
          iconBg="bg-blue-100/50"
          isLoading={loadingKey === 'winner'}
          onGenerate={() => generatePixarImage('winner')}
          onReset={() => onSetCustomImage('winner', null)}
        />
        <AwardCard
          id="kindness"
          imgSrc={awards.customImages?.kindness || DEFAULT_IMAGES.kindness}
          isCustom={!!awards.customImages?.kindness}
          title="Ngôi Sao Tử Tế"
          student={awards.kindness}
          description="Luôn giúp đỡ bạn bè"
          gradient="from-rose-50 to-pink-50"
          accentColor="text-pink-600"
          borderColor="border-pink-100"
          iconBg="bg-rose-100/50"
          isLoading={loadingKey === 'kindness'}
          onGenerate={() => generatePixarImage('kindness')}
          onReset={() => onSetCustomImage('kindness', null)}
        />
        <AwardCard
          id="creative"
          imgSrc={awards.customImages?.creative || DEFAULT_IMAGES.creative}
          isCustom={!!awards.customImages?.creative}
          title="Ngôi Sao Sáng Tạo"
          student={awards.creative}
          description="Nhiều ý tưởng mới lạ"
          gradient="from-amber-50 to-orange-50"
          accentColor="text-amber-600"
          borderColor="border-amber-100"
          iconBg="bg-amber-100/50"
          isLoading={loadingKey === 'creative'}
          onGenerate={() => generatePixarImage('creative')}
          onReset={() => onSetCustomImage('creative', null)}
        />
        <AwardCard
          id="persistence"
          imgSrc={awards.customImages?.persistence || DEFAULT_IMAGES.persistence}
          isCustom={!!awards.customImages?.persistence}
          title="Ngôi Sao Kiên Trì"
          student={awards.persistence}
          description="Nỗ lực vượt bậc mỗi ngày"
          gradient="from-emerald-50 to-teal-50"
          accentColor="text-emerald-600"
          borderColor="border-emerald-100"
          iconBg="bg-emerald-100/50"
          isLoading={loadingKey === 'persistence'}
          onGenerate={() => generatePixarImage('persistence')}
          onReset={() => onSetCustomImage('persistence', null)}
        />
      </div>
    </div>
  );
};

interface AwardCardProps {
  id: string;
  imgSrc: string;
  isCustom: boolean;
  title: string;
  student?: Student;
  description: string;
  gradient: string;
  accentColor: string;
  borderColor: string;
  iconBg: string;
  isLoading: boolean;
  onGenerate: () => void;
  onReset: () => void;
}

const AwardCard: React.FC<AwardCardProps> = ({ 
  id, imgSrc, isCustom, title, student, description, gradient, accentColor, borderColor, iconBg, isLoading, onGenerate, onReset 
}) => (
  <div className={`award-card-glow group relative p-4 rounded-2xl border ${borderColor} bg-gradient-to-br ${gradient} overflow-hidden`}>
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:scale-150 transition-transform duration-700 bg-current ${accentColor}`}></div>
    
    <div className="flex items-center gap-5 relative z-10">
      <div className={`w-16 h-16 ${iconBg} bg-white rounded-2xl shadow-sm flex items-center justify-center p-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-500 border border-white/50 overflow-hidden`}>
        {isLoading ? (
          <div className="w-full h-full shimmer-loading flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
          </div>
        ) : (
          <img 
            src={imgSrc} 
            alt={title} 
            className={`w-full h-full object-contain ${isCustom ? 'scale-125' : 'animate-pixar-3d'}`} 
          />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className={`font-black ${accentColor} text-sm uppercase tracking-tight group-hover:translate-x-1 transition-transform`}>{title}</h3>
              {isCustom && <div className="px-1.5 py-0.5 bg-indigo-100 text-[8px] font-black text-indigo-600 rounded uppercase tracking-widest">AI</div>}
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest opacity-70 mb-2">{description}</p>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {isCustom && (
              <button 
                onClick={(e) => { e.stopPropagation(); onReset(); }}
                className="p-1.5 bg-white/80 hover:bg-white rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-all hover:rotate-[-45deg]"
                title="Khôi phục ảnh mặc định"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); onGenerate(); }}
              disabled={isLoading}
              className="p-1.5 bg-white/80 hover:bg-white rounded-full shadow-sm text-indigo-500 hover:text-indigo-600 transition-all hover:rotate-12 disabled:opacity-50"
              title="Tạo ảnh 3D Pixar bằng AI"
            >
              {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
        
        {student ? (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white border-2 border-white shadow-sm overflow-hidden flex-shrink-0 flex items-center justify-center text-[10px] font-black text-slate-400">
              {student.avatarUrl ? (
                <img src={student.avatarUrl} className="w-full h-full object-cover" />
              ) : (
                student.name.charAt(0)
              )}
            </div>
            <div className="flex-1 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/80 shadow-sm inline-flex items-center justify-between">
              <span className="text-sm font-black text-slate-800 truncate mr-2">{student.name}</span>
              <span className={`text-xs font-black ${accentColor}`}>{student.score}đ</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-[11px] text-slate-400 italic font-medium px-1">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-pulse"></div>
            Đang tìm kiếm...
          </div>
        )}
      </div>
    </div>
  </div>
);
