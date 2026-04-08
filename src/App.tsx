import React, { useState, useMemo, useRef } from 'react';
import { Brain, ArrowRight, CheckCircle2, Users, Sparkles, BookOpen, Calculator, Layout, Activity, Music, HeartHandshake, User, Leaf, Globe, RotateCcw, Download, ChevronLeft, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// --- 資料定義 ---
// 已全面替換為 K-pop 潮流高對比霓虹色系
const intelligences = [
  { id: 'verbal', name: '語文智能', icon: BookOpen, color: '#00F0FF', desc: '擅長使用言語、文字，如說、寫、閱讀、記憶詞彙、理解敘事的能力。' },
  { id: 'logic', name: '邏輯數學智能', icon: Calculator, color: '#FF007A', desc: '擅長邏輯分析、數字計算、科學推理、解決複雜問題的能力。' },
  { id: 'spatial', name: '視覺空間智能', icon: Layout, color: '#8A2BE2', desc: '擅長理解三維空間、圖像、顏色、形狀，擁有空間想像力和方位感的能力。' },
  { id: 'kinesthetic', name: '肢體動覺智能', icon: Activity, color: '#FFD700', desc: '擅長精細或大動作的肢體控制、平衡、協調，善用身體表達想法。' },
  { id: 'musical', name: '音樂節奏智能', icon: Music, color: '#39FF14', desc: '對音調、節奏、音色、旋律極為敏感，擅長欣賞、創作音樂的能力。' },
  { id: 'interpersonal', name: '人際智能', icon: HeartHandshake, color: '#FF3131', desc: '善於理解、分辨他人情緒、動機、意圖，能有效與人溝通、互動與合作的能力。' },
  { id: 'intrapersonal', name: '內省智能', icon: User, color: '#00FF00', desc: '具備深入了解自我情緒、優勢、弱點、動機，並據此規劃生活的能力。' },
  { id: 'naturalist', name: '自然觀察智能', icon: Leaf, color: '#FF00FF', desc: '擅長辨識、分類環境中的動植物、自然現象，對生態觀察敏銳的能力。' },
  { id: 'existential', name: '存在智能', icon: Globe, color: '#1F51FF', desc: '關懷生命的本質、終極命題，如思考「我是誰」、「我為什麼存在」等抽象哲學的能力。' },
];

const questions = [
  // --- 第 1 回合 ---
  { id: 1, type: 'verbal', text: '我非常喜歡閱讀、寫作，或者把發生的事情生動地講述給別人聽。' },
  { id: 2, type: 'logic', text: '我喜歡解謎、玩策略遊戲，或者習慣按部就班地分析事情發生的原因。' },
  { id: 3, type: 'spatial', text: '我的方向感很好，看地圖或在腦海中想像物品的立體樣貌對我來說很輕鬆。' },
  { id: 4, type: 'kinesthetic', text: '比起只聽別人說，我更喜歡透過「動手做」或身體力行來學習新事物。' },
  { id: 5, type: 'musical', text: '我常常不自覺地哼歌、打節拍，或是很容易記住一首歌的旋律。' },
  { id: 6, type: 'interpersonal', text: '我很容易察覺身邊人的情緒變化，並能在群體中與大家愉快地合作。' },
  { id: 7, type: 'intrapersonal', text: '我很清楚自己的優缺點，也常花時間獨處反思自己的感受與生活目標。' },
  { id: 8, type: 'naturalist', text: '我對動植物、天氣變化充滿好奇心，喜歡在戶外親近大自然。' },
  { id: 9, type: 'existential', text: '我常常思考「人生的意義是什麼」、「宇宙是怎麼來的」這類深刻的問題。' },
  // --- 第 2 回合 ---
  { id: 10, type: 'verbal', text: '我很容易記住別人說過的話、電影裡的台詞或書本裡的字句。' },
  { id: 11, type: 'logic', text: '處理財務、看數據報表或解決複雜的數學問題，對我來說並不困難。' },
  { id: 12, type: 'spatial', text: '我對顏色、形狀的搭配很敏銳，喜歡畫畫、攝影或排版設計。' },
  { id: 13, type: 'kinesthetic', text: '我能很好地控制自己的身體，例如喜歡跳舞、運動，或擅長做精細的手工藝。' },
  { id: 14, type: 'musical', text: '我對環境中的聲音（如鳥叫、雨聲、機器運轉聲）或音樂的節奏非常敏感。' },
  { id: 15, type: 'interpersonal', text: '當朋友遇到困難時，我通常知道該如何傾聽並給予適切的安慰或建議。' },
  { id: 16, type: 'intrapersonal', text: '在做重要決定前，我一定會先問自己「這是不是我真正想要的」。' },
  { id: 17, type: 'naturalist', text: '我能輕易分辨不同種類的植物、動物，或喜歡收集自然界的物品。' },
  { id: 18, type: 'existential', text: '我對宗教、哲學或靈性相關的書籍與討論，抱有高度的興趣。' },
  // --- 第 3 回合 ---
  { id: 19, type: 'verbal', text: '我喜歡玩文字遊戲（如填字遊戲、猜字謎）或雙關語。' },
  { id: 20, type: 'logic', text: '我喜歡尋找事物背後的規律、邏輯模式或因果關係。' },
  { id: 21, type: 'spatial', text: '我常常在筆記本上塗鴉，或者透過畫圖來幫助自己思考和記憶。' },
  { id: 22, type: 'kinesthetic', text: '我在說話時常會不自覺地加上豐富的手勢或肢體動作。' },
  { id: 23, type: 'musical', text: '我聽音樂時能分辨出裡面使用了哪些不同的樂器。' },
  { id: 24, type: 'interpersonal', text: '我喜歡參與團體活動，而且通常能在團隊中自然地扮演協調者或領導者。' },
  { id: 25, type: 'intrapersonal', text: '我有寫日記的習慣，或者會定期記錄、檢視自己的心理狀態。' },
  { id: 26, type: 'naturalist', text: '看到關於地球科學、生態保護或野生動物的紀錄片，我會非常著迷。' },
  { id: 27, type: 'existential', text: '探索人類的起源、未來命運或死後世界等議題，對我來說很有吸引力。' },
  // --- 第 4 回合 ---
  { id: 28, type: 'verbal', text: '我發現學習新的外語對我來說相對容易且有趣。' },
  { id: 29, type: 'logic', text: '面對問題時，我習慣先建立假設，再一步步去驗證它。' },
  { id: 30, type: 'spatial', text: '閉上眼睛，我能輕易地在腦海中浮現熟悉的地點或物品的清晰影像。' },
  { id: 31, type: 'kinesthetic', text: '長時間坐著不動會讓我感到非常焦躁，我需要經常起身活動。' },
  { id: 32, type: 'musical', text: '我的心情很容易受到當下播放的音樂類型所影響。' },
  { id: 33, type: 'interpersonal', text: '我覺得結交新朋友或在人群中與陌生人攀談是一件很消耗精力的事情。', isReverse: true }, // 反向題 1
  { id: 34, type: 'intrapersonal', text: '即使受到外界的壓力或質疑，我也能堅定地維持自己的信念和價值觀。' },
  { id: 35, type: 'naturalist', text: '我在照顧植物或寵物時特別得心應手，能察覺牠們微小的狀態變化。' },
  { id: 36, type: 'existential', text: '我喜歡沉浸在浩瀚星空或壯麗美景中，感受自身存在的渺小與奇妙。' },
  // --- 第 5 回合 ---
  { id: 37, type: 'verbal', text: '我很不擅長用文字或言語來表達我內心複雜的想法。', isReverse: true }, // 反向題 2
  { id: 38, type: 'logic', text: '當別人說話沒有邏輯或自相矛盾時，我會立刻察覺並感到不舒服。' },
  { id: 39, type: 'spatial', text: '玩拼圖、樂高或組裝立體模型對我來說充滿樂趣且得心應手。' },
  { id: 40, type: 'kinesthetic', text: '我的肢體協調性不太好，學習新的舞蹈或運動動作常覺得吃力。', isReverse: true }, // 反向題 3
  { id: 41, type: 'musical', text: '只要聽過一兩次，我就能準確地唱出一首新歌的音調。' },
  { id: 42, type: 'interpersonal', text: '我能從別人的肢體語言和表情中，讀出他們沒有說出口的真實想法。' },
  { id: 43, type: 'intrapersonal', text: '當我情緒低落或生氣時，我能很快意識到原因並找到讓自己平靜下來的方法。' },
  { id: 44, type: 'naturalist', text: '我對周遭的自然環境變化（如季節交替、氣候變遷、植物生長）通常不太關心。', isReverse: true }, // 反向題 4
  { id: 45, type: 'existential', text: '面對生活中的挫折時，我常會試著從「更大的人生藍圖」或「命運」的角度來尋找意義。' },
];

const options = [
  { value: 5, label: '非常符合' },
  { value: 4, label: '滿符合的' },
  { value: 3, label: '普通 / 一半一半' },
  { value: 2, label: '稍微不符合' },
  { value: 1, label: '完全不符合' }
];

export default function App() {
  const [view, setView] = useState('intro'); // intro, quiz, result
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // { questionId: score }
  const [shuffledQuestions, setShuffledQuestions] = useState(questions); // 新增：儲存洗牌後的題目庫
  const [isDownloading, setIsDownloading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // 預先計算光束的隨機參數，避免畫面因重新渲染而閃爍
  const beams = useMemo(() => [...Array(15)].map(() => ({
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 4,
    opacity: 0.15 + Math.random() * 0.3,
    height: 20 + Math.random() * 40
  })), []);

  const handleStart = () => {
    // 每次開始時，隨機打亂題目順序
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setView('quiz');
    setCurrentQIndex(0);
    setAnswers({});
  };

  const handleAnswer = (value: number) => {
    const currentQ = shuffledQuestions[currentQIndex];
    const newAnswers = { ...answers, [currentQ.id]: value };
    setAnswers(newAnswers);

    if (currentQIndex < shuffledQuestions.length - 1) {
      setTimeout(() => setCurrentQIndex(currentQIndex + 1), 300);
    } else {
      setTimeout(() => setView('result'), 300);
    }
  };

  const handlePrevious = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(currentQIndex - 1);
    }
  };

  const handleDownload = async () => {
    if (!resultRef.current) return;
    
    setIsDownloading(true);
    try {
      // 隱藏不列印的元素
      const noPrintElements = resultRef.current.querySelectorAll('.no-print');
      noPrintElements.forEach(el => (el as HTMLElement).style.display = 'none');

      const canvas = await html2canvas(resultRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0D0514', // 保持背景深色
        logging: false,
        windowWidth: resultRef.current.scrollWidth,
        windowHeight: resultRef.current.scrollHeight
      });

      // 恢復顯示
      noPrintElements.forEach(el => (el as HTMLElement).style.display = '');

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      // 如果內容太長，自動調整 PDF 高度或分頁 (這裡簡單處理為單頁長圖)
      if (pdfHeight > pdf.internal.pageSize.getHeight()) {
        const longPdf = new jsPDF('p', 'mm', [pdfWidth, pdfHeight]);
        longPdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        longPdf.save('多元智能天賦測驗結果.pdf');
      } else {
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('多元智能天賦測驗結果.pdf');
      }
    } catch (error) {
      console.error('PDF generation failed:', error);
      // 備援方案：嘗試開啟新視窗列印
      alert('PDF 產生失敗，請嘗試在右上角「新分頁開啟」後再試一次。');
    } finally {
      setIsDownloading(false);
    }
  };

  // 計算成績
  const results = useMemo(() => {
    if (view !== 'result') return null;
    
    const scores = intelligences.reduce((acc, intel) => {
      acc[intel.id] = { ...intel, score: 0, maxScore: 0 };
      return acc;
    }, {} as Record<string, any>);

    questions.forEach(q => {
      if (answers[q.id]) {
        const finalScore = q.isReverse ? (6 - answers[q.id]) : answers[q.id];
        scores[q.type].score += finalScore;
      }
      scores[q.type].maxScore += 5;
    });

    return Object.values(scores)
      .map(item => ({
        ...item,
        percentage: Math.round((item.score / item.maxScore) * 100)
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [answers, view]);

  // --- 視圖元件 ---

  const renderIntro = () => (
    <div className="max-w-2xl mx-auto p-6 md:p-10 glass-panel rounded-3xl text-center space-y-8 mt-4 md:mt-10">
      <div className="flex justify-center mb-6">
        <div className="p-5 rounded-full bg-[#8A2BE2]/20 border border-[#8A2BE2]/50 text-[#00F0FF] shadow-[0_0_30px_rgba(138,43,226,0.6)] animate-pulse">
          <Brain size={64} />
        </div>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FF007A] via-[#8A2BE2] to-[#00F0FF] pb-2 drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">
        發現你的天賦指南
      </h1>
      <p className="text-lg text-white/80 leading-relaxed font-light">
        哈佛大學教授霍華德·加德納提出「多元智能理論」，指出每個人都有不同的學習方式與天賦。
        透過這個大約 5-8 分鐘的完整測驗，發掘你最突出的核心優勢，並在接下來的共識營小組討論中，與團隊分享你的獨特價值！
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-left p-6 bg-black/30 border border-white/10 rounded-2xl">
        {intelligences.slice(0, 9).map(intel => {
          const Icon = intel.icon;
          return (
            <div key={intel.id} className="flex items-center space-x-3 text-sm text-white/80 hover:text-white transition-colors">
              <Icon size={18} style={{ color: intel.color, filter: `drop-shadow(0 0 8px ${intel.color})` }} />
              <span className="font-medium tracking-wide">{intel.name}</span>
            </div>
          );
        })}
      </div>

      <button 
        onClick={handleStart}
        className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#FF007A] to-[#8A2BE2] text-white font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,0,122,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:from-[#8A2BE2] hover:to-[#00F0FF] scale-100 hover:scale-105"
      >
        開始探索我的天賦 <ArrowRight className="ml-2" />
      </button>
    </div>
  );

  const renderQuiz = () => {
    const progress = ((currentQIndex + 1) / shuffledQuestions.length) * 100;
    const currentQ = shuffledQuestions[currentQIndex];

    return (
      <div className="max-w-2xl mx-auto p-6 md:p-10 glass-panel rounded-3xl mt-4 md:mt-10">
        {/* 進度條 */}
        <div className="mb-10">
          <div className="flex justify-between items-center text-sm text-white/60 mb-3 font-medium tracking-wider">
            <div className="flex items-center">
              {currentQIndex > 0 && (
                <button 
                  onClick={handlePrevious}
                  className="mr-3 p-1 rounded-full hover:bg-white/10 text-[#00F0FF] transition-colors flex items-center"
                  title="上一步"
                >
                  <ChevronLeft size={20} />
                  <span className="ml-1 hidden sm:inline">上一步</span>
                </button>
              )}
              <span>探索進度</span>
            </div>
            <span className="text-[#00F0FF] drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]">{currentQIndex + 1} / {shuffledQuestions.length}</span>
          </div>
          <div className="w-full bg-black/40 rounded-full h-2.5 border border-white/5 shadow-inner">
            <div className="bg-gradient-to-r from-[#00F0FF] to-[#FF007A] h-2.5 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_#FF007A]" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* 題目 */}
        <div className="min-h-[160px] flex items-center justify-center mb-10">
          <h2 className="text-2xl md:text-3xl font-medium text-white text-center leading-relaxed drop-shadow-md">
            {currentQ.text}
          </h2>
        </div>

        {/* 選項 */}
        <div className="space-y-4">
          {options.map((opt) => {
            const isSelected = answers[currentQ.id] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => handleAnswer(opt.value)}
                className={`w-full p-4 text-left rounded-xl border transition-all duration-300 flex items-center justify-between group backdrop-blur-sm
                  ${isSelected 
                    ? 'border-[#FF007A] bg-[#FF007A]/15 shadow-[0_0_15px_rgba(255,0,122,0.3)] text-white' 
                    : 'border-white/10 bg-white/5 hover:border-[#00F0FF]/60 hover:bg-[#00F0FF]/10 text-white/70 hover:text-white hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]'}`}
              >
                <span className={`font-medium text-lg tracking-wide ${isSelected ? 'text-glow-pink' : ''}`}>
                  {opt.label}
                </span>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                  ${isSelected ? 'border-[#FF007A] shadow-[0_0_10px_#FF007A]' : 'border-white/30 group-hover:border-[#00F0FF]'}`}>
                  {isSelected && <div className="w-3 h-3 bg-[#FF007A] rounded-full shadow-[0_0_8px_#FF007A]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderResult = () => {
    const topStrengths = results?.slice(0, 3) || [];

    return (
      <div ref={resultRef} className="max-w-4xl mx-auto mt-2 space-y-8 pb-12 p-4">
        {/* Header */}
        <div className="text-center p-8 glass-panel bg-gradient-to-br from-[#8A2BE2]/40 to-[#FF007A]/20 border border-[#FF007A]/30 rounded-3xl shadow-[0_0_30px_rgba(255,0,122,0.2)]">
          <Sparkles className="w-16 h-16 mx-auto mb-4 text-[#00F0FF] filter drop-shadow-[0_0_15px_rgba(0,240,255,0.8)]" />
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-white text-glow-pink tracking-wide">你的天賦能力光譜已解鎖！</h1>
          <p className="text-lg text-[#00F0FF]/90 font-light">每個人都是獨一無二的組合，看看你在哪些領域閃閃發光。</p>
        </div>

        {/* Top 3 Strengths */}
        <div className="glass-panel p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center drop-shadow-md">
            <CheckCircle2 className="text-[#39FF14] mr-3 filter drop-shadow-[0_0_8px_#39FF14]" /> 你的三大核心優勢
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {topStrengths.map((intel, idx) => {
              const Icon = intel.icon;
              return (
                <div key={intel.id} className="p-6 rounded-2xl bg-black/40 border border-white/10 relative overflow-hidden group hover:bg-white/5 transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: intel.color, boxShadow: `0 0 20px ${intel.color}` }} />
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 border border-white/10 backdrop-blur-md transition-transform group-hover:scale-110" 
                       style={{ backgroundColor: `${intel.color}20`, color: intel.color, boxShadow: `0 0 20px ${intel.color}40` }}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-wide" style={{ textShadow: `0 0 10px ${intel.color}80` }}>
                    <span className="text-white/40 text-sm font-normal mr-2">Top {idx + 1}</span>
                    {intel.name}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed font-light">{intel.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Chart */}
        <div className="glass-panel p-8 rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-8">多元智能能力光譜</h2>
          <div className="space-y-6">
            {results?.map((intel: any) => {
              const Icon = intel.icon;
              return (
                <div key={intel.id} className="flex items-center group">
                  <div className="w-32 flex items-center text-white/80 font-medium text-sm md:text-base group-hover:text-white transition-colors">
                    <Icon size={18} className="mr-3 opacity-70 group-hover:opacity-100 transition-opacity" style={{ color: intel.color, filter: `drop-shadow(0 0 5px ${intel.color})` }} />
                    {intel.name}
                  </div>
                  <div className="flex-1 bg-black/40 rounded-full h-4 mx-4 overflow-hidden relative border border-white/5">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out" 
                      style={{ 
                        width: `${intel.percentage}%`, 
                        backgroundColor: intel.color, 
                        boxShadow: `0 0 15px ${intel.color}` 
                      }}
                    />
                  </div>
                  <div className="w-12 text-right font-bold text-white/90 tracking-wider" style={{ textShadow: `0 0 10px ${intel.color}` }}>
                    {intel.percentage}%
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Workshop Discussion Guide */}
        <div className="glass-panel p-8 rounded-3xl border border-[#00F0FF]/30 bg-[#00F0FF]/5 relative overflow-hidden">
          {/* 裝飾性背景光 */}
          <div className="absolute top-[-50%] right-[-10%] w-[300px] h-[300px] bg-[#00F0FF]/20 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex items-center mb-6 relative z-10">
            <Users className="w-8 h-8 text-[#00F0FF] mr-3 drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
            <h2 className="text-2xl font-bold text-white text-glow-cyan">共識營小組討論指南</h2>
          </div>
          <p className="text-white/80 mb-6 relative z-10 font-light">請帶著你的測驗結果，與小組成員分享並討論以下問題：</p>
          
          <div className="space-y-5 relative z-10">
            <div className="bg-black/30 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-[#00F0FF]/50 hover:bg-white/5 transition-all flex items-start group">
              <div className="bg-[#8A2BE2]/30 text-[#00F0FF] border border-[#00F0FF]/50 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-5 shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.8)] transition-all">1</div>
              <div>
                <h3 className="font-bold text-white mb-2 text-lg tracking-wide group-hover:text-[#00F0FF] transition-colors">自我介紹與天賦分享</h3>
                <p className="text-white/70 font-light leading-relaxed">向大家介紹你的「前兩大」優勢智能是什麼？這個結果跟你平常對自己的認識一致嗎？</p>
              </div>
            </div>
            <div className="bg-black/30 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-[#FF007A]/50 hover:bg-white/5 transition-all flex items-start group">
              <div className="bg-[#8A2BE2]/30 text-[#FF007A] border border-[#FF007A]/50 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-5 shrink-0 shadow-[0_0_15px_rgba(255,0,122,0.4)] group-hover:shadow-[0_0_20px_rgba(255,0,122,0.8)] transition-all">2</div>
              <div>
                <h3 className="font-bold text-white mb-2 text-lg tracking-wide group-hover:text-[#FF007A] transition-colors">天賦的日常應用</h3>
                <p className="text-white/70 font-light leading-relaxed">舉一個實際的例子：你在工作或生活中，曾經如何不知不覺地運用這些強項來解決問題或達成目標？</p>
              </div>
            </div>
            <div className="bg-black/30 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-[#8A2BE2]/70 hover:bg-white/5 transition-all flex items-start group">
              <div className="bg-[#00F0FF]/20 text-[#8A2BE2] border border-[#8A2BE2]/50 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-5 shrink-0 shadow-[0_0_15px_rgba(138,43,226,0.4)] group-hover:shadow-[0_0_20px_rgba(138,43,226,0.8)] transition-all">3</div>
              <div>
                <h3 className="font-bold text-white mb-2 text-lg tracking-wide group-hover:text-[#8A2BE2] transition-colors">團隊互補與協作</h3>
                <p className="text-white/70 font-light leading-relaxed">聽完大家的分享後，你發現我們團隊擁有哪些不同的能力？我們可以如何運用彼此的強項來互補合作？</p>
              </div>
            </div>
          </div>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 relative z-10 no-print">
            <button 
              onClick={handleStart}
              className="w-full sm:w-auto flex items-center justify-center px-8 py-3 rounded-full border border-[#00F0FF] text-[#00F0FF] font-bold hover:bg-[#00F0FF]/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              重新測量
            </button>
            <button 
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full sm:w-auto flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-[#FF007A] to-[#8A2BE2] text-white font-bold hover:shadow-[0_0_20px_rgba(255,0,122,0.6)] transition-all duration-300 scale-100 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <Download className="w-5 h-5 mr-2" />
              )}
              {isDownloading ? '正在產生 PDF...' : '另存結果 (PDF)'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0D0514] font-sans relative overflow-hidden text-white">
      {/* 全域 CSS 動畫與發光效果 */}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-50vh); opacity: 0; }
          20% { opacity: 0.8; }
          80% { opacity: 0.6; }
          100% { transform: translateY(150vh); opacity: 0; }
        }
        @keyframes pulse-purple {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(1.1); }
        }
        @keyframes pulse-pink {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.15); }
        }
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.02);
        }
        .text-glow-cyan { text-shadow: 0 0 10px rgba(0, 240, 255, 0.8), 0 0 20px rgba(0, 240, 255, 0.4); }
        .text-glow-pink { text-shadow: 0 0 10px rgba(255, 0, 122, 0.8), 0 0 20px rgba(255, 0, 122, 0.4); }
        
        @media print {
          .no-print { display: none !important; }
          body { background: #0D0514; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .glass-panel { break-inside: avoid; }
        }
      `}</style>

      {/* 潮流背景：動態光暈與下落光束 */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[5%] left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-[#8A2BE2] rounded-full mix-blend-screen filter blur-[100px] md:blur-[150px] animate-[pulse-purple_8s_infinite]" />
        <div className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] bg-[#FF007A] rounded-full mix-blend-screen filter blur-[100px] md:blur-[120px] animate-[pulse-pink_10s_infinite_reverse]" />
        <div className="absolute top-[40%] left-[60%] w-[25vw] h-[25vw] max-w-[400px] max-h-[400px] bg-[#00F0FF] rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-[pulse-purple_12s_infinite]" />
        
        {beams.map((beam, i) => (
          <div 
            key={i}
            className="absolute w-[2px] bg-gradient-to-b from-transparent via-[#00F0FF] to-transparent"
            style={{
              left: `${beam.left}%`,
              top: 0,
              height: `${beam.height}vh`,
              animation: `fall ${beam.duration}s linear infinite`,
              animationDelay: `${beam.delay}s`,
              opacity: beam.opacity
            }} 
          />
        ))}
      </div>

      {/* 主要內容區 */}
      <div className="relative z-10 px-4 py-8 md:py-12">
        {view === 'intro' && renderIntro()}
        {view === 'quiz' && renderQuiz()}
        {view === 'result' && renderResult()}
      </div>
    </div>
  );
}
