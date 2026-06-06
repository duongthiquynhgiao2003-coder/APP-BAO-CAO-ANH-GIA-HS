
import React, { useState, useEffect } from "react";
import { ClassMetadata, Student, Awards } from './types';
import { ClassSettings } from './components/ClassSettings';
import { StudentManager } from './components/StudentManager';
import { AwardsPanel } from './components/AwardsPanel';
import { StatsPanel } from './components/StatsPanel';
import { LeaderboardPanel } from './components/LeaderboardPanel';
import { PrintPreview } from './components/PrintPreview';
import { PresentationMode } from './components/PresentationMode';
import { LayoutDashboard, Presentation } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function App() {
  const [metadata, setMetadata] = useState<ClassMetadata>({
    school: "",
    grade: "",
    teacher: ""
  });
  const [students, setStudents] = useState<Student[]>([]);
  const [autoAwards, setAutoAwards] = useState(true);
  const [awards, setAwards] = useState<Awards>({ customImages: {} });
  const [isPresenting, setIsPresenting] = useState(false);

  useEffect(() => {
    if (autoAwards) {
      computeAwards();
    }
  }, [students, autoAwards]);

  const addStudent = () => {
    const newStudent: Student = {
      id: Date.now(),
      name: "",
      strength: "",
      challenge: "",
      weeklyGoal: "",
      score: 0,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (id: number, patch: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const removeStudent = (id: number) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const setCustomAwardImage = (key: string, url: string | null) => {
    setAwards(prev => ({
      ...prev,
      customImages: {
        ...prev.customImages,
        [key]: url === null ? undefined : url
      }
    }));
  };

  const handleImportFile = async (file: File) => {
    const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
    
    if (isExcel) {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];
      
      if (!jsonData || jsonData.length === 0) return;

      let headerIndex = -1;
      for(let i=0; i<Math.min(jsonData.length, 5); i++) {
        const row = jsonData[i].map(c => String(c).toLowerCase());
        if (row.includes("họ và tên") || row.includes("họ tên")) {
          headerIndex = i;
          break;
        }
      }

      const rowsToProcess = headerIndex !== -1 ? jsonData.slice(headerIndex + 1) : jsonData;
      const headerRow = headerIndex !== -1 ? jsonData[headerIndex].map(h => String(h).toLowerCase().trim()) : [];
      
      const newStudents: Student[] = [];
      
      rowsToProcess.forEach(row => {
        if (!row || row.length < 1) return;

        const getVal = (idx: number) => {
          if (idx === -1 || idx >= row.length) return "";
          return String(row[idx] || "").trim();
        };

        const getNum = (idx: number) => {
           const val = parseFloat(getVal(idx).replace(',', '.'));
           return isNaN(val) ? undefined : val;
        }

        const idxName = headerRow.findIndex(h => h.includes("họ và tên") || h.includes("tên"));
        const idxLit = headerRow.findIndex(h => h.includes("ngữ văn") || h.includes("văn"));
        const idxMath = headerRow.findIndex(h => h.includes("toán"));
        const idxEng = headerRow.findIndex(h => h.includes("ngoại ngữ") || h.includes("tiếng anh"));
        const idxCivics = headerRow.findIndex(h => h.includes("gdcd"));
        const idxHistGeo = headerRow.findIndex(h => h.includes("lịch sử") || h.includes("địa lí"));
        const idxScience = headerRow.findIndex(h => h.includes("khoa học tự nhiên") || h.includes("khtn"));
        const idxTech = headerRow.findIndex(h => h.includes("công nghệ"));
        const idxIT = headerRow.findIndex(h => h.includes("tin học"));
        
        const idxStrength = headerRow.findIndex(h => h.includes("điểm mạnh"));
        const idxChallenge = headerRow.findIndex(h => h.includes("hạn chế"));
        const idxRemark = headerRow.findIndex(h => h.includes("nhận xét"));

        let name = getVal(idxName !== -1 ? idxName : 0);
        if (!name) return;

        const math = getNum(idxMath);
        const literature = getNum(idxLit);
        const english = getNum(idxEng);
        const science = getNum(idxScience);
        const history = getNum(idxHistGeo);
        const civics = getNum(idxCivics);
        const tech = getNum(idxTech);
        const it = getNum(idxIT);

        const scoreFields = [math, literature, english, science, history, civics, tech, it];
        const validScores = scoreFields.filter(s => s !== undefined) as number[];
        const avgScore = validScores.length > 0 
          ? Math.round((validScores.reduce((a, b) => a + b, 0) / validScores.length) * 10) / 10 
          : 0;

        newStudents.push({
          id: Date.now() + Math.random(),
          name: name,
          score: avgScore,
          strength: getVal(idxStrength !== -1 ? idxStrength : 15),
          challenge: getVal(idxChallenge !== -1 ? idxChallenge : 16),
          weeklyGoal: getVal(idxRemark !== -1 ? idxRemark : 17),
          math, literature, english, science, history
        });
      });
      
      setStudents(prev => [...prev, ...newStudents]);
    }
  };

  const handleDownloadTemplate = () => {
    const headers = [
      "Họ và tên", "Lớp", "Ngữ văn", "Toán", "Ngoại ngữ 1", "GDCD", 
      "Lịch sử & Địa lí", "Khoa học tự nhiên", "Công nghệ", "Tin học", 
      "GD Thể chất", "Âm nhạc", "Mỹ thuật", "HĐ trải nghiệm", "Xếp loại chung", 
      "Điểm mạnh", "Hạn chế", "Nhận xét"
    ];
    
    const sampleData = [
      ["Nguyễn Văn A", "6A", 8.5, 9, 8, 8.5, 8, 8.5, 7.5, 8, "Đ", "Đ", "Đ", "T", "Tốt", "Chăm chỉ, tiếp thu nhanh", "Cần tự tin hơn", "Học lực tốt, thái độ học tập nghiêm túc"],
      ["Trần Thị B", "6A", 7, 7.5, 7, 7.5, 7, 7, 6.5, 7, "Đ", "Đ", "Đ", "T", "Khá", "Có ý thức học tập", "Chưa mạnh dạn", "Cần cố gắng thêm để nâng cao kết quả"]
    ];
    
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleData]);
    
    ws['!cols'] = [
      { wch: 20 }, { wch: 8 }, { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 10 },
      { wch: 15 }, { wch: 18 }, { wch: 12 }, { wch: 10 }, { wch: 12 }, { wch: 10 },
      { wch: 10 }, { wch: 15 }, { wch: 15 }, { wch: 25 }, { wch: 20 }, { wch: 35 }
    ];
    
    XLSX.utils.book_append_sheet(wb, ws, "Bảng Điểm Mẫu");
    XLSX.writeFile(wb, "Mau_Bang_Diem_Hoc_Sinh.xlsx");
  };

  const handleExportCSV = () => {
    const header = ["name", "score", "strength", "challenge", "weeklyGoal"];
    const rows = students.map((s) => [s.name, s.score, s.strength, s.challenge, s.weeklyGoal].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Du_Lieu_Lop_Hoc.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify({ metadata, students }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Sao_Luu_Du_Lieu.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const computeAwards = () => {
    if (!students.length) {
      setAwards(prev => ({ ...prev, winner: undefined, kindness: undefined, creative: undefined, persistence: undefined }));
      return;
    }
    const sortedByScore = [...students].sort((a, b) => b.score - a.score);
    const winner = sortedByScore[0];
    const kindness = students.find((s) => /kind|help|good|nice|tử tế|tốt|giúp|hòa đồng|ngoan/i.test(s.strength)) || students[Math.floor(Math.random() * students.length)];
    const creative = students.find((s) => /creative|idea|smart|sáng tạo|ý tưởng|thông minh/i.test(s.strength + s.weeklyGoal)) || students[Math.floor(Math.random() * students.length)];
    const sortedByScoreAsc = [...students].sort((a, b) => a.score - b.score);
    const persistence = sortedByScoreAsc.find((s) => s.weeklyGoal.length > 5 || /cố gắng|nỗ lực/i.test(s.strength)) || sortedByScoreAsc[0];
    setAwards(prev => ({ ...prev, winner, kindness, creative, persistence }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Báo Cáo Đánh Giá HS</h1>
          </div>
          <div className="flex items-center gap-3">
             <button
              onClick={() => setIsPresenting(true)}
              disabled={students.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium shadow-md hover:shadow-emerald-500/20 transition-all disabled:opacity-50"
             >
               <Presentation className="w-4 h-4" /> Trình Chiếu
             </button>
             <div className="text-sm text-slate-500 border-l pl-4 border-slate-200 hidden md:block">
                {metadata.school ? `${metadata.school} • ` : ''} 
                {metadata.grade ? metadata.grade : 'Lớp Mới'}
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
             <ClassSettings data={metadata} onChange={(key, val) => setMetadata(prev => ({...prev, [key]: val}))} />
          </div>
          <div className="lg:col-span-1">
             <StatsPanel students={students} />
          </div>
        </div>

        <div className="space-y-6">
           <LeaderboardPanel students={students} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 h-full">
              <StudentManager 
                students={students}
                onAdd={addStudent}
                onUpdate={updateStudent}
                onRemove={removeStudent}
                onImportFile={handleImportFile}
                onDownloadTemplate={handleDownloadTemplate}
                onExportCSV={handleExportCSV}
                onExportJSON={handleExportJSON}
              />
           </div>
           <div className="lg:col-span-1">
              <AwardsPanel 
                awards={awards} 
                autoMode={autoAwards} 
                onToggleAuto={setAutoAwards} 
                onSetCustomImage={setCustomAwardImage}
              />
           </div>
        </div>

        <div>
           <PrintPreview students={students} metadata={metadata} />
        </div>
      </main>

      {isPresenting && students.length > 0 && (
        <PresentationMode 
          students={students} 
          metadata={metadata}
          awards={awards}
          onClose={() => setIsPresenting(false)} 
        />
      )}
    </div>
  );
}
