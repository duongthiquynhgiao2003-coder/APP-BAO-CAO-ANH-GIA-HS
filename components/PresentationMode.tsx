
import React, { useState, useEffect, useRef } from 'react';
import { Student, ClassMetadata, Awards } from '../types';
import { X, ChevronLeft, ChevronRight, Sparkles, Quote, Target, TrendingUp, AlertCircle, Medal, Star, PenTool, FileDown } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import html2canvas from 'html2canvas';
import { jsPDF } from "jspdf";

interface PresentationModeProps {
  students: Student[];
  metadata: ClassMetadata;
  awards: Awards;
  onClose: () => void;
}

const DEFAULT_IMAGES = {
  rocket: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Rocket.png",
  heart: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Sparkling%20Heart.png",
  bulb: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Light%20Bulb.png",
  biceps: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Flexed%20Biceps.png",
  trophy: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Trophy.png",
  books: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Books.png",
  star: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Star.png"
};

export const PresentationMode: React.FC<PresentationModeProps> = ({ students, metadata, awards, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aiComment, setAiComment] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const student = students[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  useEffect(() => {
    setAiComment("");
  }, [currentIndex]);

  const nextSlide = () => {
    if (currentIndex < students.length - 1) setCurrentIndex(c => c + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(c => c - 1);
  };

  const generateAiComment = async () => {
    if (!process.env.API_KEY) {
      setAiComment("Vui lòng cấu hình API_KEY để sử dụng tính năng này.");
      return;
    }

    setLoadingAi(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Bạn là giáo viên chủ nhiệm tiểu học. 
      Viết "Lời nhắn gửi phụ huynh" (khoảng 40-50 từ) cho học sinh: ${student.name}.
      Thông tin:
      - Điểm TB: ${student.score}
      - Điểm mạnh: ${student.strength}
      - Cần cố gắng: ${student.challenge}
      
      Giọng văn: Trang trọng, ấm áp, tin tưởng, nhấn mạnh sự phối hợp giữa gia đình và nhà trường.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      
      setAiComment(response.text || "Không thể tạo nhận xét lúc này.");
    } catch (error) {
      console.error(error);
      setAiComment("Lỗi kết nối AI. Vui lòng thử lại.");
    } finally {
      setLoadingAi(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      
      const cleanName = student.name.replace(/\s+/g, '_').normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      pdf.save(`Phieu_Chien_Binh_${cleanName}.pdf`);

    } catch (err) {
      console.error("PDF generation failed", err);
      alert("Lỗi khi tạo PDF. Vui lòng thử lại.");
    } finally {
      setIsDownloading(false);
    }
  };

  if (!student) return null;

  const awardsList = [];
  
  if (student.score >= 9) {
    awardsList.push({ 
      name: "Ngôi Sao Tiến Bộ", 
      image: awards.customImages?.winner || DEFAULT_IMAGES.rocket,
      isCustom: !!awards.customImages?.winner,
      gradient: "from-indigo-50 to-blue-100",
      border: "border-indigo-200",
      text: "text-indigo-700",
      animation: awards.customImages?.winner ? "" : "animate-rocket-fly" 
    });
  }

  if (student.strength.toLowerCase().includes("giúp") || student.strength.toLowerCase().includes("hòa đồng") || student.strength.toLowerCase().includes("tốt") || student.strength.toLowerCase().includes("ngoan")) {
    awardsList.push({ 
      name: "Ngôi Sao Tử Tế", 
      image: awards.customImages?.kindness || DEFAULT_IMAGES.heart,
      isCustom: !!awards.customImages?.kindness,
      gradient: "from-pink-50 to-rose-100",
      border: "border-pink-200",
      text: "text-pink-700",
      animation: awards.customImages?.kindness ? "" : "animate-heart-pulse"
    });
  }

  if (student.strength.toLowerCase().includes("sáng tạo") || student.weeklyGoal.toLowerCase().includes("ý tưởng") || student.strength.toLowerCase().includes("thông minh")) {
    awardsList.push({ 
      name: "Ngôi Sao Sáng Tạo", 
      image: awards.customImages?.creative || DEFAULT_IMAGES.bulb,
      isCustom: !!awards.customImages?.creative,
      gradient: "from-amber-50 to-yellow-100",
      border: "border-amber-200",
      text: "text-amber-700",
      animation: awards.customImages?.creative ? "" : "animate-bulb-swing"
    });
  }

  if (awardsList.length === 0 || student.strength.toLowerCase().includes("cố gắng") || student.strength.toLowerCase().includes("nỗ lực") || student.strength.toLowerCase().includes("chăm")) {
    awardsList.push({ 
      name: "Ngôi Sao Kiên Trì", 
      image: awards.customImages?.persistence || DEFAULT_IMAGES.biceps,
      isCustom: !!awards.customImages?.persistence,
      gradient: "from-emerald-50 to-green-100",
      border: "border-emerald-200",
      text: "text-emerald-700",
      animation: awards.customImages?.persistence ? "" : "animate-biceps-flex"
    });
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex items-center justify-center overflow-hidden font-sans">
      <style>
        {`
          @keyframes rocket-fly {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(1px, -3px) rotate(2deg); }
            50% { transform: translate(0px, -5px) rotate(0deg); }
            75% { transform: translate(-1px, -3px) rotate(-2deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
          }
          @keyframes heart-pulse {
            0%, 100% { transform: scale(1); filter: brightness(1); }
            50% { transform: scale(1.08); filter: brightness(1.1); }
          }
          @keyframes bulb-swing {
            0%, 100% { transform: rotate(-6deg); }
            50% { transform: rotate(6deg); }
          }
          @keyframes biceps-flex {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.1) rotate(-4deg); }
          }
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-rocket-fly { animation: rocket-fly 4s ease-in-out infinite; }
          .animate-heart-pulse { animation: heart-pulse 2.5s ease-in-out infinite; }
          .animate-bulb-swing { animation: bulb-swing 3s ease-in-out infinite; }
          .animate-biceps-flex { animation: biceps-flex 2s ease-in-out infinite; }
          .animate-float { animation: float-slow 4s ease-in-out infinite; }
          .animate-spin-slow { animation: spin-slow 15s linear infinite; }
          .img-3d {
            filter: drop-shadow(0 8px 12px rgba(0,0,0,0.15));
            backface-visibility: hidden;
            transform-style: preserve-3d;
          }
        `}
      </style>

      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900"></div>

      <div className="absolute top-6 right-6 z-50 flex gap-3">
         <button 
           onClick={handleDownloadPDF}
           disabled={isDownloading}
           className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-6 py-2.5 rounded-full font-bold shadow-lg hover:shadow-emerald-500/40 transition-all border border-white/20 transform hover:scale-105"
         >
           {isDownloading ? <span className="animate-spin">⏳</span> : <FileDown className="w-5 h-5" />}
           <span>{isDownloading ? 'Đang tạo...' : 'Tải PDF'}</span>
         </button>
         <button onClick={onClose} className="bg-white/10 hover:bg-red-500/90 text-white p-2.5 rounded-full backdrop-blur-md transition-all border border-white/20">
            <X className="w-6 h-6" />
         </button>
      </div>

      <button onClick={prevSlide} disabled={currentIndex === 0} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40 hover:text-white hover:bg-white/10 p-4 rounded-full disabled:opacity-0 transition-all z-50">
        <ChevronLeft className="w-16 h-16" />
      </button>

      <button onClick={nextSlide} disabled={currentIndex === students.length - 1} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40 hover:text-white hover:bg-white/10 p-4 rounded-full disabled:opacity-0 transition-all z-50">
        <ChevronRight className="w-16 h-16" />
      </button>

      <div className="relative h-[85vh] aspect-[1.414/1] bg-slate-200/40 p-1 rounded-[24px] shadow-2xl flex items-center justify-center">
        <div ref={cardRef} className="bg-white w-full h-full rounded-2xl overflow-hidden flex shadow-inner relative border-[12px] border-white">
          
          <div className="w-[32%] bg-gradient-to-b from-slate-50 to-indigo-50/40 border-r border-slate-200 flex flex-col p-6 relative z-10">
             <div className="text-center pb-4 border-b border-indigo-100 mb-5">
                 <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">TRƯỜNG TIỂU HỌC</div>
                 <div className="text-sm font-black text-indigo-800 uppercase tracking-tight truncate">{metadata.school || 'TÊN TRƯỜNG'}</div>
             </div>

             <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white flex items-center justify-center">
                   {student.avatarUrl ? (
                     <img src={student.avatarUrl} alt={student.name} className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-black">
                       {student.name.charAt(0)}
                     </div>
                   )}
                </div>
                <h1 className="text-2xl font-black text-slate-800 leading-tight mb-1">{student.name}</h1>
                <div className="text-sm font-bold text-slate-500">Lớp: {metadata.grade}</div>
             </div>

             <div className="bg-white rounded-2xl p-5 shadow-lg shadow-indigo-100/40 border border-slate-100 flex-1 flex flex-col relative overflow-hidden">
               <div className="flex items-center gap-2 mb-4 text-indigo-700 font-bold border-b border-indigo-50 pb-2">
                  <Medal className="w-5 h-5" />
                  <span className="text-sm tracking-tight">KẾT QUẢ TUẦN</span>
               </div>
               
               <div className="space-y-4 flex-1">
                  <ScoreRow label="Toán" score={student.math} color="bg-blue-500" />
                  <ScoreRow label="Văn" score={student.literature} color="bg-pink-500" />
                  <ScoreRow label="Anh" score={student.english} color="bg-orange-500" />
                  <ScoreRow label="KHTN" score={student.science} color="bg-emerald-500" />
               </div>

               <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-end">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Điểm TB</span>
                    <span className="text-4xl font-black text-indigo-600 leading-none">{student.score}</span>
               </div>
             </div>
          </div>

          <div className="w-[68%] p-8 bg-white relative z-10 flex flex-col h-full">
             <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-black text-slate-800 tracking-tighter mb-1">PHIẾU CHIẾN BINH</h2>
                  <p className="text-slate-500 text-sm font-medium">Khen tặng những nỗ lực tuyệt vời trong tuần!</p>
                </div>
                <div className="bg-yellow-100 p-2.5 rounded-full">
                   <Star className="w-8 h-8 text-yellow-500 fill-yellow-500 animate-spin-slow" />
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100">
                   <h3 className="flex items-center gap-2 text-emerald-700 font-bold uppercase text-[10px] tracking-widest mb-2">
                     <TrendingUp className="w-4 h-4" /> Điểm Mạnh
                   </h3>
                   <p className="text-slate-800 font-bold text-lg leading-snug">{student.strength || "—"}</p>
                </div>
                <div className="bg-amber-50/40 rounded-2xl p-5 border border-amber-100">
                   <h3 className="flex items-center gap-2 text-amber-700 font-bold uppercase text-[10px] tracking-widest mb-2">
                     <AlertCircle className="w-4 h-4" /> Cần Cố Gắng
                   </h3>
                   <p className="text-slate-800 font-bold text-lg leading-snug">{student.challenge || "—"}</p>
                </div>
             </div>

             <div className="bg-indigo-50/60 rounded-2xl p-6 border border-indigo-100 mb-6 relative overflow-hidden">
                <h3 className="text-indigo-800 font-bold uppercase text-[10px] tracking-widest mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4" /> Mục Tiêu Tuần Tới
                </h3>
                <div className="text-slate-800 text-2xl font-black italic border-l-4 border-indigo-400 pl-5 py-1">
                  "{student.weeklyGoal || 'Luôn cố gắng hết mình!'}"
                </div>
             </div>

             <div className="mb-6 flex-1">
                <h3 className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-4 border-b border-slate-100 pb-2">DANH HIỆU VINH DANH</h3>
                <div className="flex flex-wrap gap-5">
                   {awardsList.map((award, i) => (
                      <div key={i} className={`relative flex items-center gap-4 pr-7 pl-2 py-4 bg-gradient-to-r ${award.gradient} border ${award.border} rounded-3xl shadow-sm overflow-visible`}>
                         <div className={`relative w-16 h-16 -ml-5 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-white z-20`}>
                            <img 
                              src={award.image} 
                              alt={award.name} 
                              className={`w-14 h-14 object-contain img-3d ${award.animation} ${award.isCustom ? 'scale-125' : ''}`} 
                            />
                         </div>
                         <span className={`relative font-black ${award.text} text-base z-10 tracking-tighter uppercase`}>{award.name}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="mt-auto relative">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden ring-4 ring-slate-50/50">
                   <div className="bg-gradient-to-r from-amber-50 to-white px-5 py-3 border-b border-amber-100 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-amber-700">
                         <PenTool className="w-3.5 h-3.5" />
                         <span className="text-[10px] font-bold uppercase tracking-widest">Lời Nhắn Của Giáo Viên</span>
                      </div>
                      {!aiComment && (
                         <button
                            onClick={generateAiComment}
                            disabled={loadingAi}
                            className="px-4 py-1.5 bg-white border border-indigo-100 text-indigo-700 rounded-full text-[10px] font-black shadow-sm hover:bg-indigo-50 transition-all"
                         >
                            {loadingAi ? 'ĐANG VIẾT...' : 'DÙNG AI GỢI Ý'}
                         </button>
                      )}
                   </div>
                   <div className="p-6 bg-white min-h-[140px]">
                       <Quote className="absolute top-10 left-3 w-5 h-5 text-amber-200 opacity-40" />
                       <p className="text-slate-800 text-lg italic leading-8 relative z-10">
                         {aiComment || (loadingAi ? "AI đang chuẩn bị lời nhắn..." : <span className="text-slate-300">Giáo viên có thể viết tay hoặc dùng AI gợi ý tại đây...</span>)}
                       </p>
                   </div>
                   <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-end items-center gap-4">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ký tên</div>
                      <div className="font-black text-indigo-900 text-lg italic border-b-2 border-indigo-100 px-4 min-w-[140px] text-center">
                         {metadata.teacher}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-6 text-white/50 text-xs font-bold tracking-[0.2em] uppercase">
         Học sinh {currentIndex + 1} / {students.length} • Class Hero
      </div>
    </div>
  );
};

const ScoreRow = ({ label, score, color }: { label: string, score?: number, color: string }) => (
  <div className="flex items-center justify-between group py-0.5">
    <span className="text-slate-500 font-bold text-xs uppercase tracking-tight w-16">{label}</span>
    <div className="flex-1 flex items-center gap-3">
       <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${(score || 0) * 10}%` }}></div>
       </div>
       <span className="font-black text-slate-700 w-6 text-right text-xs">{score !== undefined ? score : '-'}</span>
    </div>
  </div>
);
