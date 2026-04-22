import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// DESIGN SYSTEM — Warm light theme, zero black/grey
// ─────────────────────────────────────────────────────────────
const C = {
  // Backgrounds — warm cream palette
  bg:         "#fdf8f0",
  bgCard:     "#ffffff",
  bgSoft:     "#fef3e2",
  bgBlue:     "#eef4ff",
  bgGreen:    "#edfcf4",
  bgPurple:   "#f3eeff",
  bgRose:     "#fff0f3",

  // Borders — warm tinted
  border:     "#e8ddd0",
  borderBlue: "#c5d8ff",
  borderGreen:"#a8edcc",

  // Brand colors — rich and vibrant
  blue:       "#3b6bff",
  blueDark:   "#2451e0",
  blueLight:  "#eef4ff",
  green:      "#00a86b",
  greenDark:  "#007d50",
  purple:     "#7c3aed",
  purpleLight:"#f3eeff",
  orange:     "#f97316",
  rose:       "#f43f5e",
  yellow:     "#f59e0b",
  teal:       "#0ea5e9",

  // Text — warm dark tones (no black/grey)
  text:       "#1e1535",  // deep warm navy
  textMid:    "#4a3f6b",  // medium warm purple
  textSoft:   "#8b7ba8",  // soft muted purple
  textFaint:  "#c4b8d8",  // very faint purple

  // Gradients
  grad1: "linear-gradient(135deg, #3b6bff, #7c3aed)",
  grad2: "linear-gradient(135deg, #00a86b, #0ea5e9)",
  grad3: "linear-gradient(135deg, #f97316, #f43f5e)",
  grad4: "linear-gradient(135deg, #f59e0b, #f97316)",
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:${C.bg};color:${C.text};font-family:'Plus Jakarta Sans',sans-serif;overflow-x:hidden}

  @keyframes fadeUp  {from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn  {from{opacity:0}to{opacity:1}}
  @keyframes float1  {0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes float2  {0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes shimmer {0%{background-position:-200% center}100%{background-position:200% center}}
  @keyframes pulse3  {0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.95)}}
  @keyframes popIn   {from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
  @keyframes spin    {to{transform:rotate(360deg)}}
  @keyframes wave    {0%,100%{transform:rotate(0deg)}25%{transform:rotate(6deg)}75%{transform:rotate(-6deg)}}

  .fu1{animation:fadeUp .6s .05s both}.fu2{animation:fadeUp .6s .15s both}
  .fu3{animation:fadeUp .6s .25s both}.fu4{animation:fadeUp .6s .35s both}
  .fu5{animation:fadeUp .6s .45s both}

  .shimmer-text{
    background:linear-gradient(90deg,${C.blue} 0%,${C.purple} 35%,${C.orange} 65%,${C.blue} 100%);
    background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
    background-clip:text;animation:shimmer 4s linear infinite
  }

  .btn-primary{
    background:${C.grad1};color:#fff;border:none;border-radius:14px;
    font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;cursor:pointer;
    transition:all .2s;box-shadow:0 4px 20px rgba(59,107,255,.3)
  }
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(59,107,255,.4)}

  .btn-secondary{
    background:${C.bgCard};color:${C.blue};border:2px solid ${C.borderBlue};
    border-radius:14px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;
    cursor:pointer;transition:all .2s
  }
  .btn-secondary:hover{background:${C.blueLight};transform:translateY(-1px)}

  .btn-green{
    background:${C.grad2};color:#fff;border:none;border-radius:12px;
    font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;cursor:pointer;
    transition:all .2s;box-shadow:0 4px 16px rgba(0,168,107,.25)
  }
  .btn-green:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,168,107,.35)}

  .btn-outline{
    background:transparent;color:${C.blue};border:2px solid ${C.borderBlue};
    border-radius:10px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:600;
    cursor:pointer;transition:all .2s
  }
  .btn-outline:hover{background:${C.blueLight}}

  .card-hover{transition:all .25s;cursor:pointer}
  .card-hover:hover{transform:translateY(-5px);box-shadow:0 20px 50px rgba(59,107,255,.12) !important}

  .nav-link{color:${C.textMid};font-size:14px;font-weight:600;cursor:pointer;transition:color .2s}
  .nav-link:hover{color:${C.blue}}

  input,textarea{
    background:${C.bgSoft};border:2px solid ${C.border};border-radius:12px;
    color:${C.text};font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;
    padding:12px 16px;outline:none;transition:border-color .2s;width:100%
  }
  input:focus,textarea:focus{border-color:${C.blue};background:${C.bgCard}}
  input::placeholder,textarea::placeholder{color:${C.textFaint}}
  textarea{resize:vertical}

  ::-webkit-scrollbar{width:6px}
  ::-webkit-scrollbar-track{background:${C.bgSoft}}
  ::-webkit-scrollbar-thumb{background:${C.textFaint};border-radius:3px}

  .dot-pattern{
    background-image:radial-gradient(${C.textFaint} 1px,transparent 1px);
    background-size:24px 24px
  }

  @media(max-width:768px){
    .hide-m{display:none!important}
    .r2,.r3,.r4{grid-template-columns:1fr!important}
    .hg{grid-template-columns:1fr!important}
  }
`;

// ─────────────────────────────────────────────────────────────
// SVG ILLUSTRATIONS — Inline, no external URLs
// ─────────────────────────────────────────────────────────────

// Hero illustration — student studying with AI
const HeroIllustration = () => (
  <svg viewBox="0 0 560 420" width="100%" height="100%" style={{display:"block"}}>
    {/* Background shapes */}
    <circle cx="280" cy="210" r="180" fill="#eef4ff" opacity=".7"/>
    <circle cx="280" cy="210" r="140" fill="#e8f0ff" opacity=".5"/>

    {/* Floating document cards */}
    <g style={{animation:"float1 4s ease-in-out infinite"}}>
      <rect x="40" y="80" width="150" height="100" rx="16" fill="white" filter="url(#shadow1)"/>
      <rect x="56" y="98" width="80" height="8" rx="4" fill={C.blue} opacity=".8"/>
      <rect x="56" y="114" width="118" height="6" rx="3" fill={C.textFaint}/>
      <rect x="56" y="126" width="100" height="6" rx="3" fill={C.textFaint}/>
      <rect x="56" y="138" width="110" height="6" rx="3" fill={C.textFaint}/>
      <rect x="56" y="150" width="90" height="6" rx="3" fill={C.textFaint}/>
      {/* AI badge */}
      <rect x="56" y="164" width="60" height="22" rx="11" fill={C.blueLight}/>
      <text x="86" y="179" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.blue}>AI Summary</text>
    </g>

    {/* Quiz card */}
    <g style={{animation:"float2 5s ease-in-out infinite 1s"}}>
      <rect x="360" y="60" width="160" height="130" rx="16" fill="white" filter="url(#shadow1)"/>
      <rect x="376" y="78" width="70" height="8" rx="4" fill={C.green} opacity=".9"/>
      <text x="376" y="104" fontSize="11" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid} fontWeight="600">Question 3/10</text>
      <rect x="376" y="112" width="128" height="5" rx="2.5" fill={C.textFaint}/>
      <rect x="376" y="122" width="100" height="5" rx="2.5" fill={C.textFaint}/>
      {/* Answer options */}
      <rect x="376" y="134" width="128" height="20" rx="6" fill={C.bgGreen} stroke={C.borderGreen} strokeWidth="1.5"/>
      <text x="384" y="148" fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.green} fontWeight="700">A. Correct answer</text>
      <rect x="376" y="158" width="128" height="20" rx="6" fill={C.bgRose} stroke="#fca5a5" strokeWidth="1.5"/>
      <text x="384" y="172" fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.rose} fontWeight="600">B. Wrong answer</text>
    </g>

    {/* Progress card */}
    <g style={{animation:"float1 4.5s ease-in-out infinite .5s"}}>
      <rect x="350" y="270" width="170" height="100" rx="16" fill="white" filter="url(#shadow1)"/>
      <text x="366" y="294" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>Study Progress</text>
      {/* Progress bars */}
      {[
        {label:"Biology",  pct:85, color:C.green},
        {label:"Chemistry",pct:62, color:C.blue},
        {label:"Math",     pct:91, color:C.purple},
      ].map((p,i)=>(
        <g key={i}>
          <text x="366" y={315+i*22} fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textSoft}>{p.label}</text>
          <rect x="366" y={318+i*22} width="120" height="6" rx="3" fill={C.bgSoft}/>
          <rect x="366" y={318+i*22} width={120*p.pct/100} height="6" rx="3" fill={p.color}/>
          <text x="492" y={324+i*22} fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={p.color} fontWeight="700">{p.pct}%</text>
        </g>
      ))}
    </g>

    {/* Central student figure */}
    <g>
      {/* Laptop */}
      <rect x="185" y="230" width="190" height="120" rx="10" fill="#dbeafe"/>
      <rect x="185" y="230" width="190" height="120" rx="10" fill="none" stroke={C.blue} strokeWidth="2" opacity=".4"/>
      <rect x="195" y="240" width="170" height="90" rx="6" fill={C.bgCard}/>
      {/* Screen content */}
      <rect x="205" y="250" width="80" height="7" rx="3.5" fill={C.blue} opacity=".7"/>
      <rect x="205" y="263" width="150" height="5" rx="2.5" fill={C.textFaint}/>
      <rect x="205" y="273" width="130" height="5" rx="2.5" fill={C.textFaint}/>
      <rect x="205" y="283" width="140" height="5" rx="2.5" fill={C.textFaint}/>
      <rect x="205" y="298" width="60" height="22" rx="11" fill={C.blue}/>
      <text x="235" y="313" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" fill="white">Ask AI</text>
      {/* Laptop base */}
      <rect x="165" y="350" width="230" height="12" rx="6" fill="#bfdbfe"/>
      {/* Person */}
      <ellipse cx="280" cy="210" rx="34" ry="36" fill="#fde68a"/>
      <ellipse cx="280" cy="198" rx="28" ry="30" fill="#fbbf24" opacity=".3"/>
      {/* Hair */}
      <ellipse cx="280" cy="185" rx="34" ry="20" fill="#92400e"/>
      {/* Body */}
      <path d="M235 365 Q248 330 260 320 L300 320 Q312 330 325 365 Z" fill={C.blue}/>
      {/* Arms on laptop */}
      <path d="M250 340 Q240 340 230 345" stroke="#fde68a" strokeWidth="16" strokeLinecap="round" fill="none"/>
      <path d="M310 340 Q320 340 330 345" stroke="#fde68a" strokeWidth="16" strokeLinecap="round" fill="none"/>
    </g>

    {/* Floating sparkles */}
    {[[120,50],[450,40],[80,280],[490,200],[160,380],[420,390]].map(([x,y],i)=>(
      <g key={i} style={{animation:`pulse3 ${2+i*.3}s ease-in-out infinite ${i*.2}s`}}>
        <circle cx={x} cy={y} r="5" fill={[C.yellow,C.blue,C.green,C.purple,C.orange,C.rose][i]} opacity=".7"/>
        <line x1={x-7} y1={y} x2={x+7} y2={y} stroke={[C.yellow,C.blue,C.green,C.purple,C.orange,C.rose][i]} strokeWidth="1.5" opacity=".4"/>
        <line x1={x} y1={y-7} x2={x} y2={y+7} stroke={[C.yellow,C.blue,C.green,C.purple,C.orange,C.rose][i]} strokeWidth="1.5" opacity=".4"/>
      </g>
    ))}

    <defs>
      <filter id="shadow1" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="rgba(59,107,255,0.12)"/>
      </filter>
    </defs>
  </svg>
);

// Feature illustrations
const IllustrationUpload = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill={C.bgBlue} rx="12"/>
    <rect x="80" y="30" width="140" height="120" rx="12" fill="white" filter="url(#fs)"/>
    <rect x="96" y="46" width="60" height="8" rx="4" fill={C.blue} opacity=".8"/>
    {[0,1,2,3,4].map(i=><rect key={i} x="96" y={62+i*14} width={[108,88,98,78,92][i]} height="6" rx="3" fill={C.textFaint}/>)}
    <rect x="96" y="138" width="108" height="4" rx="2" fill={C.borderBlue}/>
    <rect x="96" y="138" width="72" height="4" rx="2" fill={C.blue}/>
    <circle cx="220" cy="50" r="22" fill={C.grad1 ? undefined : C.blue} style={{fill:"url(#g1)"}}>
    </circle>
    <path d="M211 50 L220 41 L229 50 M220 41 L220 59" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <filter id="fs"><feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(59,107,255,0.1)"/></filter>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={C.blue}/><stop offset="100%" stopColor={C.purple}/></linearGradient>
    </defs>
  </svg>
);

const IllustrationFlashcard = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill={C.bgGreen} rx="12"/>
    <rect x="30" y="30" width="110" height="120" rx="12" fill="white" filter="url(#ff)"/>
    <rect x="44" y="48" width="50" height="7" rx="3.5" fill={C.green}/>
    <text x="85" y="88" textAnchor="middle" fontSize="28" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid} fontWeight="700">H₂O</text>
    <rect x="40" y="110" width="88" height="20" rx="10" fill={C.bgGreen}/>
    <text x="84" y="124" textAnchor="middle" fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.green} fontWeight="700">Flip to see answer</text>
    <rect x="160" y="30" width="110" height="120" rx="12" fill={C.green}/>
    <text x="215" y="80" textAnchor="middle" fontSize="10" fontFamily="Plus Jakarta Sans,sans-serif" fill="white" fontWeight="600">Water</text>
    <text x="215" y="96" textAnchor="middle" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill="rgba(255,255,255,0.8)">Two hydrogen atoms</text>
    <text x="215" y="108" textAnchor="middle" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill="rgba(255,255,255,0.8)">bonded to oxygen</text>
    <rect x="186" y="124" width="58" height="16" rx="8" fill="rgba(255,255,255,0.25)"/>
    <text x="215" y="136" textAnchor="middle" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill="white" fontWeight="600">Got it!</text>
    <defs><filter id="ff"><feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(0,168,107,0.1)"/></filter></defs>
  </svg>
);

const IllustrationQuiz = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill={C.bgPurple} rx="12"/>
    <rect x="40" y="20" width="220" height="140" rx="14" fill="white" filter="url(#fq)"/>
    <rect x="56" y="36" width="70" height="7" rx="3.5" fill={C.purple}/>
    <rect x="56" y="50" width="188" height="5" rx="2.5" fill={C.textFaint}/>
    <rect x="56" y="60" width="160" height="5" rx="2.5" fill={C.textFaint}/>
    {[
      {label:"A. Mitochondria",correct:true},
      {label:"B. Nucleus",correct:false},
      {label:"C. Ribosome",correct:false},
    ].map((o,i)=>(
      <g key={i}>
        <rect x="56" y={78+i*24} width="188" height="18" rx="6"
          fill={o.correct?C.bgGreen:i===1?C.bgRose:C.bgSoft}
          stroke={o.correct?C.borderGreen:i===1?"#fca5a5":C.border} strokeWidth="1.5"/>
        <text x="64" y={91+i*24} fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif"
          fill={o.correct?C.green:i===1?C.rose:C.textMid} fontWeight={o.correct?"700":"500"}>{o.label}</text>
        {o.correct&&<text x="228" y={91+i*24} fontSize="10" fill={C.green}>✓</text>}
        {i===1&&<text x="228" y={91+i*24} fontSize="10" fill={C.rose}>✗</text>}
      </g>
    ))}
    <rect x="56" y="152" width="90" height="5" rx="2.5" fill={C.bgSoft}/>
    <rect x="56" y="152" width="63" height="5" rx="2.5" fill={C.purple}/>
    <text x="160" y="156" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.purple} fontWeight="700">7/10 correct</text>
    <defs><filter id="fq"><feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(124,58,237,0.1)"/></filter></defs>
  </svg>
);

const IllustrationProgress = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill={C.bgRose} rx="12"/>
    <rect x="30" y="20" width="240" height="140" rx="14" fill="white" filter="url(#fp)"/>
    <text x="46" y="44" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.text}>Weekly Progress</text>
    {/* Bar chart */}
    {[
      {h:40,c:C.blue},  {h:55,c:C.blue}, {h:35,c:C.blue},
      {h:70,c:C.green}, {h:60,c:C.blue}, {h:80,c:C.orange}, {h:65,c:C.blue}
    ].map((b,i)=>(
      <g key={i}>
        <rect x={46+i*30} y={140-b.h} width="22" height={b.h} rx="6" fill={b.c} opacity=".85"/>
        <text x={57+i*30} y="155" textAnchor="middle" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textSoft}>
          {["M","T","W","T","F","S","S"][i]}
        </text>
      </g>
    ))}
    <defs><filter id="fp"><feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(244,63,94,0.1)"/></filter></defs>
  </svg>
);

const IllustrationReminder = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill="#fef9ec" rx="12"/>
    <rect x="60" y="20" width="180" height="140" rx="18" fill="white" filter="url(#fr)"/>
    <rect x="100" y="32" width="100" height="8" rx="4" fill={C.bgSoft}/>
    <circle cx="220" cy="35" r="12" fill={C.rose}/>
    <text x="220" y="39" textAnchor="middle" fontSize="9" fontWeight="800" fontFamily="Plus Jakarta Sans,sans-serif" fill="white">3</text>
    <rect x="76" y="52" width="148" height="38" rx="10" fill={C.blueLight} stroke={C.borderBlue} strokeWidth="1.5"/>
    <text x="84" y="68" fontSize="9" fontWeight="800" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.blue}>StudyPilot</text>
    <text x="84" y="82" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>Exam in 2 days! Review</text>
    <text x="84" y="92" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>organic chemistry now.</text>
    <rect x="76" y="100" width="148" height="32" rx="10" fill={C.bgGreen} stroke={C.borderGreen} strokeWidth="1.5"/>
    <text x="84" y="114" fontSize="9" fontWeight="800" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.green}>StudyPilot</text>
    <text x="84" y="126" fontSize="8" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>You studied 7 days in a row!</text>
    <rect x="76" y="140" width="148" height="10" rx="5" fill={C.bgSoft}/>
    <defs><filter id="fr"><feDropShadow dx="0" dy="3" stdDeviation="8" floodColor="rgba(245,158,11,0.1)"/></filter></defs>
  </svg>
);

const IllustrationExam = () => (
  <svg viewBox="0 0 300 180" width="100%" height="100%" style={{display:"block"}}>
    <rect width="300" height="180" fill="#edfcf4" rx="12"/>
    <rect x="40" y="20" width="220" height="140" rx="14" fill="white" filter="url(#fe)"/>
    <text x="56" y="44" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.text}>Exam Countdown</text>
    <text x="56" y="62" fontSize="28" fontWeight="800" fontFamily="Fraunces,serif" fill={C.orange}>5 days</text>
    <text x="56" y="76" fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textSoft}>until Biology Final Exam</text>
    <rect x="56" y="86" width="188" height="8" rx="4" fill={C.bgSoft}/>
    <rect x="56" y="86" width="120" height="8" rx="4" fill={C.orange}/>
    <text x="56" y="110" fontSize="9" fontWeight="600" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>Topics to review:</text>
    {["Cell Division","Photosynthesis","DNA Replication"].map((t,i)=>(
      <g key={i}>
        <circle cx="64" cy={126+i*16} r="4" fill={i===0?C.green:i===1?C.orange:C.rose}/>
        <text x="74" y={130+i*16} fontSize="9" fontFamily="Plus Jakarta Sans,sans-serif" fill={C.textMid}>{t}</text>
      </g>
    ))}
    <defs><filter id="fe"><feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="rgba(0,168,107,0.1)"/></filter></defs>
  </svg>
);

// ─────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────
const FEATURES = [
  {Ill:IllustrationUpload,  title:"Upload Any Notes",         desc:"Upload PDFs, slides, or paste text. AI reads your exact material and creates a clear, simple summary in seconds.",              tag:"Core",     tc:C.blue,   bg:C.bgBlue},
  {Ill:IllustrationFlashcard,title:"Auto Flashcards",         desc:"AI turns your notes into beautiful interactive flashcards automatically. Flip, study, and memorise faster than ever before.", tag:"Popular",  tc:C.green,  bg:C.bgGreen},
  {Ill:IllustrationQuiz,    title:"Smart Quiz System",        desc:"Test yourself with AI-generated questions based on your own material. Instant feedback shows exactly what you know.",          tag:"Unique",   tc:C.purple, bg:C.bgPurple},
  {Ill:IllustrationProgress,title:"Progress Tracking",        desc:"See your improvement over time. Daily study streaks, weak topic identification, and personalised study recommendations.",       tag:"Insights", tc:C.orange, bg:C.bgRose},
  {Ill:IllustrationReminder,title:"Exam Reminders",           desc:"Add your exam dates and get smart reminders. AI builds your study schedule so you are never cramming the night before.",       tag:"Smart",    tc:C.yellow, bg:"#fef9ec"},
  {Ill:IllustrationExam,    title:"Weak Area Detection",      desc:"After every quiz AI identifies which topics you struggle with most and focuses your study time where it matters most.",         tag:"AI",       tc:C.teal,   bg:C.bgGreen},
];

const TESTIMONIALS = [
  {name:"Emma Johnson",   role:"Pre-Med Student, Harvard",   color:C.blue,   initials:"EJ", grade:"C → A+", text:"I went from failing organic chemistry to getting an A+. The AI explains things in a way my professor never could. Worth every penny."},
  {name:"Marcus Williams",role:"Law Student, NYU",           color:C.purple, initials:"MW", grade:"B → A",  text:"Reading 200 pages of case law every week was killing me. StudyPilot summarises it in 5 minutes and quizzes me perfectly. Life changing."},
  {name:"Priya Sharma",   role:"Engineering, MIT",           color:C.green,  initials:"PS", grade:"D → B+", text:"Math was my weakest subject. The step by step explanations and daily practice questions brought my GPA up by a full point this semester."},
  {name:"Jake Thompson",  role:"Business Student, UCLA",     color:C.orange, initials:"JT", grade:"C+ → A", text:"My parents were about to pull me from university. Two months with StudyPilot and I made the Dean's List. I cannot recommend this enough."},
  {name:"Sofia Martinez", role:"Pre-Law, Columbia",          color:C.rose,   initials:"SM", grade:"B- → A", text:"The flashcard system is absolutely addictive. I study 40% less time but remember 3 times more. My exam scores have never been higher."},
  {name:"Ryan Chen",      role:"Computer Science, Stanford", color:C.teal,   initials:"RC", grade:"B → A+", text:"I used ChatGPT before but it never remembered my weak areas or tracked my progress. StudyPilot actually knows me and what I need to study."},
];

const PLANS = [
  {name:"Basic",    price:"$5",  period:"/ month", desc:"Perfect for casual studiers", features:["50 AI summaries per month","100 flashcards","5 quizzes per week","Basic progress tracking","Email reminders"],           popular:false, color:C.blue},
  {name:"Pro",      price:"$10", period:"/ month", desc:"Most popular — unlimited everything", features:["Unlimited AI summaries","Unlimited flashcards","Unlimited quizzes","Full progress dashboard","Exam countdown planner","Weak area detection","Priority AI responses"], popular:true,  color:C.green},
  {name:"Premium",  price:"$19", period:"/ month", desc:"For serious students and exam prep", features:["Everything in Pro","Upload up to 50 documents","Study group sharing","Advanced analytics","Parent progress reports","Live AI tutor chat","Custom study plans"],       popular:false, color:C.purple},
];

const FAQS = [
  {q:"What subjects can StudyPilot help with?",          a:"Every subject — Biology, Chemistry, Physics, Math, History, Literature, Law, Medicine, Business, Computer Science, Languages, and more. If you can upload notes about it, our AI can help you study it."},
  {q:"Can I upload my own lecture slides and textbooks?", a:"Yes. Upload PDFs, PowerPoint files, Word documents, or paste text directly. The AI reads your exact material and creates summaries, flashcards, and quizzes based specifically on what your professor taught."},
  {q:"How is this different from ChatGPT or Claude?",    a:"ChatGPT has no memory of what you studied yesterday, no flashcard system, no quiz tracking, no progress history, and no exam reminders. StudyPilot is built specifically for studying — it knows your weak areas and gets smarter about you every day."},
  {q:"Is my uploaded study material private?",           a:"100% private. Your notes and documents are stored securely and never shared with anyone. Only you can access your study material. We use bank-grade encryption on all uploaded content."},
  {q:"Does it work for high school and university?",     a:"Both. High school students use it for GCSE, A-Levels, SATs, and ACTs. University students use it for undergraduate and postgraduate courses. The AI adapts to your level automatically."},
  {q:"Can I cancel my subscription anytime?",            a:"Yes, cancel anytime with one click. No contracts, no cancellation fees, no questions asked. You keep access until the end of your billing period."},
];

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
const daysSince = d => Math.floor((new Date()-new Date(d))/86400000);

// Avatar component
const Avatar = ({initials, color, size=42, radius}) => {
  const r = radius ?? size/2;
  const colors = {
    [C.blue]:   ["#3b6bff","#7c3aed"],
    [C.purple]: ["#7c3aed","#db2777"],
    [C.green]:  ["#00a86b","#0ea5e9"],
    [C.orange]: ["#f97316","#f43f5e"],
    [C.rose]:   ["#f43f5e","#f97316"],
    [C.teal]:   ["#0ea5e9","#00a86b"],
  };
  const [c1,c2] = colors[color]||["#3b6bff","#7c3aed"];
  const id = `av-${initials}-${size}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{flexShrink:0,display:"block"}}>
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1}/><stop offset="100%" stopColor={c2}/>
        </linearGradient>
      </defs>
      <rect width={size} height={size} rx={r} fill={`url(#${id})`}/>
      <ellipse cx={size*.35} cy={size*.3} rx={size*.2} ry={size*.12} fill="rgba(255,255,255,0.2)"/>
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle"
        fontSize={size*.36} fontWeight="800" fontFamily="'Plus Jakarta Sans',sans-serif" fill="white">
        {initials}
      </text>
    </svg>
  );
};

const ToastMsg = ({msg,type}) => (
  <div style={{position:"fixed",bottom:24,right:24,zIndex:9999,
    background:type==="error"?`linear-gradient(135deg,${C.rose},${C.orange})`:`linear-gradient(135deg,${C.green},${C.teal})`,
    color:"white",padding:"14px 22px",borderRadius:14,fontSize:13,fontWeight:700,
    boxShadow:"0 8px 30px rgba(0,0,0,.15)",animation:"popIn .25s both"}}>
    {msg}
  </div>
);

// ─────────────────────────────────────────────────────────────
// LANDING PAGE
// ─────────────────────────────────────────────────────────────
function Landing({onEnter}) {
  const [faqOpen,setFaqOpen]=useState(null);
  const [email,setEmail]=useState("");
  const [submitted,setSubmitted]=useState(false);
  const [scrolled,setScrolled]=useState(false);

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>60);
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);

  const go=id=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <div style={{background:C.bg,fontFamily:"'Plus Jakarta Sans',sans-serif",minHeight:"100vh"}}>

      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:200,
        background:scrolled?"rgba(253,248,240,.96)":"transparent",
        backdropFilter:scrolled?"blur(20px)":"none",
        borderBottom:scrolled?`1px solid ${C.border}`:"none",
        transition:"all .3s",padding:"0 24px"}}>
        <div style={{maxWidth:1140,margin:"0 auto",height:66,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:38,height:38,borderRadius:12,background:C.grad1,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 14px rgba(59,107,255,.3)`}}>
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M10 2 L12 8 L18 8 L13 12 L15 18 L10 14 L5 18 L7 12 L2 8 L8 8 Z" fill="white" opacity=".9"/>
              </svg>
            </div>
            <span style={{fontWeight:800,fontSize:18,letterSpacing:"-.5px",color:C.text}}>StudyPilot</span>
          </div>
          <div className="hide-m" style={{display:"flex",gap:28}}>
            {["features","how-it-works","pricing","testimonials","faq"].map(id=>(
              <span key={id} className="nav-link" onClick={()=>go(id)} style={{textTransform:"capitalize"}}>{id.replace("-"," ")}</span>
            ))}
          </div>
          <div className="hide-m" style={{display:"flex",gap:10}}>
            <button className="btn-secondary" style={{padding:"9px 20px",fontSize:14}} onClick={onEnter}>Log In</button>
            <button className="btn-primary" style={{padding:"9px 22px",fontSize:14}} onClick={onEnter}>Start Free Trial</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{minHeight:"100vh",display:"flex",alignItems:"center",paddingTop:80,position:"relative",overflow:"hidden"}}>
        {/* Dot pattern background */}
        <div className="dot-pattern" style={{position:"absolute",inset:0,opacity:.4}}/>
        {/* Colour blobs */}
        <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(59,107,255,.12),transparent 70%)",top:-100,right:-100}}/>
        <div style={{position:"absolute",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,168,107,.1),transparent 70%)",bottom:-100,left:-100}}/>

        <div style={{maxWidth:1140,margin:"0 auto",padding:"60px 24px",width:"100%",position:"relative",zIndex:2}}>
          <div className="hg" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}}>
            <div>
              {/* Badge */}
              <div className="fu1" style={{display:"inline-flex",alignItems:"center",gap:8,background:C.bgBlue,border:`2px solid ${C.borderBlue}`,borderRadius:100,padding:"6px 16px",fontSize:12,fontWeight:700,color:C.blue,marginBottom:24}}>
                <span style={{width:8,height:8,borderRadius:4,background:C.blue,animation:"pulse3 2s infinite",display:"inline-block"}}/>
                Trusted by 2,000+ students in the USA
              </div>

              <h1 className="fu2" style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(40px,5.5vw,64px)",fontWeight:800,lineHeight:1.08,letterSpacing:"-1.5px",marginBottom:22,color:C.text}}>
                Study smarter.<br/>
                <span className="shimmer-text">Score higher.</span><br/>
                Stress less.
              </h1>

              <p className="fu3" style={{fontSize:18,color:C.textMid,lineHeight:1.8,marginBottom:32,maxWidth:460}}>
                Upload your notes, get instant summaries, AI flashcards, and personalised quizzes. The study assistant that actually learns what YOU need.
              </p>

              <div className="fu4" style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:36}}>
                <button className="btn-primary" style={{padding:"15px 32px",fontSize:16}} onClick={onEnter}>
                  Start Free — 14 Days Free
                </button>
                <button className="btn-secondary" style={{padding:"15px 28px",fontSize:16}} onClick={()=>go("how-it-works")}>
                  See How It Works
                </button>
              </div>

              {/* Social proof */}
              <div className="fu5" style={{display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
                <div style={{display:"flex"}}>
                  {[C.blue,C.green,C.purple,C.orange,C.rose].map((c,i)=>(
                    <div key={i} style={{marginLeft:i>0?-10:0,border:`2.5px solid ${C.bg}`,borderRadius:20}}>
                      <Avatar initials={["EJ","MW","PS","JT","SM"][i]} color={c} size={36}/>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{display:"flex",gap:2,marginBottom:3}}>
                    {[...Array(5)].map((_,i)=><div key={i} style={{width:14,height:14,borderRadius:3,background:C.yellow}}/>)}
                  </div>
                  <div style={{fontSize:13,color:C.textMid,fontWeight:600}}>4.9/5 from 2,000+ students</div>
                </div>
                <div style={{padding:"6px 16px",borderRadius:100,background:C.bgGreen,border:`2px solid ${C.borderGreen}`,fontSize:12,fontWeight:700,color:C.green}}>
                  Average grade improvement: 1.4 GPA points
                </div>
              </div>
            </div>

            {/* Hero illustration */}
            <div className="hide-m" style={{height:420,position:"relative"}}>
              <HeroIllustration/>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{background:C.bgCard,borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`,padding:"20px 24px"}}>
        <div style={{maxWidth:1140,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16}}>
          <span style={{fontSize:12,fontWeight:700,letterSpacing:1.5,color:C.textSoft}}>USED BY STUDENTS AT</span>
          {["Harvard","Stanford","MIT","Oxford","NYU","UCLA","Columbia"].map(u=>(
            <span key={u} style={{fontSize:14,fontWeight:700,color:C.textMid}}>{u}</span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={{background:C.bgCard,padding:"60px 24px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:1140,margin:"0 auto"}}>
          <div className="r4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:32}}>
            {[
              {n:"2,000+",  l:"Active Students",   color:C.blue,   bg:C.bgBlue},
              {n:"1.4 pts", l:"Avg GPA Improvement",color:C.green,  bg:C.bgGreen},
              {n:"94%",     l:"Pass Rate",          color:C.purple, bg:C.bgPurple},
              {n:"4.9 / 5", l:"Student Rating",     color:C.orange, bg:C.bgRose},
            ].map((s,i)=>(
              <div key={i} style={{background:s.bg,borderRadius:20,padding:"28px 24px",border:`2px solid ${s.color}20`,textAlign:"center"}}>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:44,fontWeight:800,color:s.color,lineHeight:1}}>{s.n}</div>
                <div style={{fontSize:13,color:C.textMid,marginTop:8,fontWeight:600}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" style={{padding:"100px 0",background:C.bg}}>
        <div style={{maxWidth:1140,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.blue,marginBottom:14}}>Features</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,52px)",fontWeight:800,lineHeight:1.1,marginBottom:18,color:C.text}}>
              Everything you need<br/>to ace every exam
            </h2>
            <p style={{fontSize:16,color:C.textMid,lineHeight:1.75,maxWidth:520,margin:"0 auto"}}>
              Six powerful AI tools that work together to make studying faster, smarter, and actually effective.
            </p>
          </div>
          <div className="r3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:22}}>
            {FEATURES.map((f,i)=>(
              <div key={i} className="card-hover" style={{background:C.bgCard,border:`2px solid ${C.border}`,borderRadius:22,overflow:"hidden",boxShadow:"0 4px 20px rgba(59,107,255,.06)"}}>
                <div style={{height:170,overflow:"hidden",background:f.bg,position:"relative"}}>
                  <f.Ill/>
                  <span style={{position:"absolute",top:12,right:12,fontSize:10,fontWeight:800,padding:"4px 12px",borderRadius:100,background:C.bgCard,color:f.tc,border:`2px solid ${f.tc}30`}}>{f.tag}</span>
                </div>
                <div style={{padding:22}}>
                  <h3 style={{fontSize:17,fontWeight:800,marginBottom:10,color:C.text}}>{f.title}</h3>
                  <p style={{fontSize:13,color:C.textMid,lineHeight:1.75}}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{padding:"100px 0",background:C.bgBlue,borderTop:`2px solid ${C.borderBlue}`,borderBottom:`2px solid ${C.borderBlue}`}}>
        <div style={{maxWidth:1140,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.blue,marginBottom:14}}>How It Works</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,52px)",fontWeight:800,lineHeight:1.1,marginBottom:18,color:C.text}}>
              From confused to confident<br/>in four simple steps
            </h2>
          </div>
          <div className="r4" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative"}}>
            {/* Connector */}
            <div className="hide-m" style={{position:"absolute",top:44,left:"12%",right:"12%",height:2,background:`linear-gradient(90deg,${C.borderBlue},${C.blue},${C.borderBlue})`}}/>
            {[
              {num:"01",title:"Upload Your Notes",  desc:"PDF, slides, or paste text — any format works perfectly.",          color:C.blue,   bg:C.bgCard},
              {num:"02",title:"AI Reads Everything", desc:"AI summarises your exact material in plain, simple language.",       color:C.green,  bg:C.bgGreen},
              {num:"03",title:"Study with AI Tools", desc:"Flashcards and quizzes created automatically from your notes.",      color:C.purple, bg:C.bgPurple},
              {num:"04",title:"Track & Improve",     desc:"See your weak areas. Study smarter. Watch your grades improve.",    color:C.orange, bg:C.bgRose},
            ].map((s,i)=>(
              <div key={i} style={{textAlign:"center",position:"relative",zIndex:2}}>
                <div style={{width:88,height:88,borderRadius:44,margin:"0 auto 20px",background:s.bg,border:`3px solid ${s.color}40`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 8px 24px ${s.color}20`}}>
                  <span style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:800,color:s.color}}>{s.num}</span>
                </div>
                <h3 style={{fontSize:16,fontWeight:800,marginBottom:10,color:C.text}}>{s.title}</h3>
                <p style={{fontSize:13,color:C.textMid,lineHeight:1.7}}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{padding:"100px 0",background:C.bg}}>
        <div style={{maxWidth:1140,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.green,marginBottom:14}}>Student Results</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,52px)",fontWeight:800,lineHeight:1.1,marginBottom:18,color:C.text}}>
              Real students.<br/>Real grade improvements.
            </h2>
            <p style={{fontSize:16,color:C.textMid,lineHeight:1.75,maxWidth:500,margin:"0 auto"}}>
              Over 2,000 students have used StudyPilot to improve their grades. Here is what they say.
            </p>
          </div>
          <div className="r3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {TESTIMONIALS.map((t,i)=>(
              <div key={i} className="card-hover" style={{background:C.bgCard,border:`2px solid ${C.border}`,borderRadius:22,padding:28,boxShadow:"0 4px 20px rgba(59,107,255,.06)"}}>
                {/* Stars */}
                <div style={{display:"flex",gap:3,marginBottom:16}}>
                  {[...Array(5)].map((_,j)=><div key={j} style={{width:14,height:14,borderRadius:3,background:C.yellow}}/>)}
                </div>
                {/* Grade badge */}
                <div style={{display:"inline-flex",alignItems:"center",gap:6,background:C.bgGreen,border:`2px solid ${C.borderGreen}`,borderRadius:100,padding:"4px 12px",fontSize:11,fontWeight:800,color:C.green,marginBottom:14}}>
                  Grade: {t.grade}
                </div>
                <p style={{fontSize:14,color:C.textMid,lineHeight:1.8,marginBottom:22,fontStyle:"italic"}}>"{t.text}"</p>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <Avatar initials={t.initials} color={t.color} size={44}/>
                  <div>
                    <div style={{fontSize:14,fontWeight:800,color:C.text}}>{t.name}</div>
                    <div style={{fontSize:12,color:C.textSoft}}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{padding:"100px 0",background:C.bgBlue,borderTop:`2px solid ${C.borderBlue}`,borderBottom:`2px solid ${C.borderBlue}`}}>
        <div style={{maxWidth:1140,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:64}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.blue,marginBottom:14}}>Pricing</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,52px)",fontWeight:800,lineHeight:1.1,marginBottom:18,color:C.text}}>
              Less than a coffee.<br/>Better than a tutor.
            </h2>
            <p style={{fontSize:16,color:C.textMid,lineHeight:1.75,maxWidth:500,margin:"0 auto"}}>
              Start free for 14 days. No credit card required. Cancel anytime.
            </p>
          </div>
          <div className="r3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:22}}>
            {PLANS.map((p,i)=>(
              <div key={i} style={{background:C.bgCard,border:`2px solid ${p.popular?p.color:C.border}`,borderRadius:24,padding:36,position:"relative",boxShadow:p.popular?`0 8px 40px ${p.color}25`:"0 4px 20px rgba(59,107,255,.06)",transition:"transform .2s"}}>
                {p.popular&&(
                  <div style={{position:"absolute",top:-1,left:"50%",transform:"translateX(-50%)",background:`linear-gradient(135deg,${C.green},${C.teal})`,color:"white",fontSize:10,fontWeight:800,padding:"5px 18px",borderRadius:"0 0 12px 12px",letterSpacing:1,whiteSpace:"nowrap"}}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{fontSize:16,fontWeight:800,color:C.text,marginBottom:8}}>{p.name}</div>
                <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:8}}>
                  <span style={{fontFamily:"'Fraunces',serif",fontSize:52,fontWeight:800,color:p.color}}>{p.price}</span>
                  <span style={{fontSize:14,color:C.textSoft,fontWeight:500}}>{p.period}</span>
                </div>
                <div style={{fontSize:13,color:C.textMid,marginBottom:24}}>{p.desc}</div>
                <div style={{height:2,background:C.border,marginBottom:24}}/>
                <div style={{marginBottom:28}}>
                  {p.features.map((f,j)=>(
                    <div key={j} style={{display:"flex",gap:10,marginBottom:12,alignItems:"flex-start"}}>
                      <div style={{width:18,height:18,borderRadius:9,background:p.popular?C.bgGreen:C.bgBlue,border:`2px solid ${p.popular?C.borderGreen:C.borderBlue}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                        <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2 3-3" stroke={p.popular?C.green:C.blue} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{fontSize:13,color:C.textMid,lineHeight:1.5}}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className={p.popular?"btn-green":"btn-primary"} style={{width:"100%",padding:"14px",fontSize:15}} onClick={onEnter}>
                  Start Free Trial
                </button>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:24,fontSize:13,color:C.textSoft,fontWeight:500}}>
            14-day free trial on all plans — No credit card required — Cancel anytime
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{padding:"100px 0",background:C.bg}}>
        <div style={{maxWidth:720,margin:"0 auto",padding:"0 24px"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.purple,marginBottom:14}}>FAQ</div>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,48px)",fontWeight:800,lineHeight:1.1,color:C.text}}>
              Questions answered
            </h2>
          </div>
          {FAQS.map((f,i)=>(
            <div key={i} onClick={()=>setFaqOpen(faqOpen===i?null:i)} style={{borderBottom:`2px solid ${C.border}`,padding:"22px 0",cursor:"pointer"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20}}>
                <div style={{fontSize:15,fontWeight:700,color:faqOpen===i?C.blue:C.text,transition:"color .2s",lineHeight:1.4}}>{f.q}</div>
                <div style={{width:30,height:30,borderRadius:15,background:faqOpen===i?C.blue:C.bgBlue,border:`2px solid ${faqOpen===i?C.blue:C.borderBlue}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .25s",transform:faqOpen===i?"rotate(45deg)":"none"}}>
                  <svg width="12" height="12" viewBox="0 0 12 12"><line x1="6" y1="1" x2="6" y2="11" stroke={faqOpen===i?"white":C.blue} strokeWidth="2" strokeLinecap="round"/><line x1="1" y1="6" x2="11" y2="6" stroke={faqOpen===i?"white":C.blue} strokeWidth="2" strokeLinecap="round"/></svg>
                </div>
              </div>
              {faqOpen===i&&<div style={{fontSize:14,color:C.textMid,lineHeight:1.85,marginTop:14,animation:"fadeIn .2s"}}>{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:"100px 24px",background:C.bgGreen,borderTop:`2px solid ${C.borderGreen}`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",width:600,height:600,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,168,107,.15),transparent 70%)",top:"50%",left:"50%",transform:"translate(-50%,-50%)"}}/>
        <div style={{maxWidth:700,margin:"0 auto",textAlign:"center",position:"relative",zIndex:2}}>
          <div style={{fontSize:12,fontWeight:800,letterSpacing:2.5,textTransform:"uppercase",color:C.green,marginBottom:14}}>Start Today</div>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(32px,5vw,56px)",fontWeight:800,lineHeight:1.1,marginBottom:18,color:C.text}}>
            Your best grades<br/>are one click away
          </h2>
          <p style={{fontSize:17,color:C.textMid,lineHeight:1.75,marginBottom:40}}>
            Join 2,000+ students already studying smarter. Start free today — no credit card needed.
          </p>
          {!submitted?(
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",maxWidth:480,margin:"0 auto"}}>
              <input type="email" placeholder="Enter your email address" value={email} onChange={e=>setEmail(e.target.value)} style={{flex:1,minWidth:220,background:C.bgCard,borderColor:C.borderGreen}}/>
              <button className="btn-green" style={{padding:"13px 28px",fontSize:15,whiteSpace:"nowrap"}} onClick={()=>{if(email)setSubmitted(true);}}>
                Get Started Free
              </button>
            </div>
          ):(
            <div style={{display:"inline-flex",alignItems:"center",gap:10,background:C.bgCard,border:`2px solid ${C.borderGreen}`,borderRadius:14,padding:"16px 28px",fontSize:15,color:C.green,fontWeight:800}}>
              You are on the list! Check your email.
            </div>
          )}
          <div style={{marginTop:20,fontSize:13,color:C.textSoft,fontWeight:500}}>14 days free — No credit card — Cancel anytime</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{background:C.bgCard,borderTop:`2px solid ${C.border}`,padding:"60px 24px 32px"}}>
        <div style={{maxWidth:1140,margin:"0 auto"}}>
          <div className="r4" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:40,marginBottom:48}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{width:36,height:36,borderRadius:10,background:C.grad1,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <svg width="18" height="18" viewBox="0 0 20 20"><path d="M10 2 L12 8 L18 8 L13 12 L15 18 L10 14 L5 18 L7 12 L2 8 L8 8 Z" fill="white"/></svg>
                </div>
                <span style={{fontWeight:800,fontSize:18,color:C.text}}>StudyPilot</span>
              </div>
              <p style={{fontSize:13,color:C.textMid,lineHeight:1.8,maxWidth:260}}>The AI-powered study assistant that helps students understand faster, remember longer, and score higher on every exam.</p>
            </div>
            {[
              {title:"Product",links:["Features","Pricing","How It Works","For Students","For Parents"]},
              {title:"Company",links:["About Us","Blog","Careers","Press","Contact"]},
              {title:"Legal",  links:["Privacy Policy","Terms of Use","Cookie Policy","GDPR","Refunds"]},
            ].map((col,i)=>(
              <div key={i}>
                <div style={{fontSize:13,fontWeight:800,marginBottom:16,color:C.text}}>{col.title}</div>
                {col.links.map(l=>(
                  <div key={l} style={{fontSize:13,color:C.textMid,marginBottom:10,cursor:"pointer",transition:"color .2s"}}
                    onMouseOver={e=>e.target.style.color=C.blue} onMouseOut={e=>e.target.style.color=C.textMid}>{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{borderTop:`2px solid ${C.border}`,paddingTop:24,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <div style={{fontSize:13,color:C.textSoft}}>© 2025 StudyPilot. All rights reserved.</div>
            <div style={{fontSize:13,color:C.textSoft}}>Built for students who want better grades</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// FULL APP
// ─────────────────────────────────────────────────────────────
const SUBJECTS = ["Biology","Chemistry","Physics","Math","History","Literature","Law","Computer Science","Business","Economics"];
const SAMPLE_DOCS = [
  {id:1,title:"Cell Biology Chapter 4",subject:"Biology",date:"2025-04-18",pages:12,summary:"Cell biology covers the structural and functional units of life. Key topics include cell membrane structure using the fluid mosaic model, organelle functions including mitochondria for energy production, endoplasmic reticulum for protein synthesis, and the nucleus as the control centre. Cell division through mitosis produces identical daughter cells for growth and repair.",flashcards:[{q:"What is the powerhouse of the cell?",a:"Mitochondria — produces ATP through cellular respiration"},{q:"What model describes the cell membrane?",a:"The Fluid Mosaic Model — a phospholipid bilayer with embedded proteins"},{q:"What is the function of the nucleus?",a:"Controls cell activities and contains the cell's genetic information (DNA)"},{q:"What does the endoplasmic reticulum do?",a:"Rough ER synthesises proteins; Smooth ER synthesises lipids"}]},
  {id:2,title:"Organic Chemistry Notes",subject:"Chemistry",date:"2025-04-15",pages:8,summary:"Organic chemistry focuses on carbon-based compounds. Key functional groups include alcohols (OH), carboxylic acids (COOH), aldehydes (CHO), and ketones (C=O). Reactions covered include substitution, addition, and elimination reactions. Alkanes, alkenes, and alkynes form the backbone of organic structures with single, double, and triple bonds respectively.",flashcards:[{q:"What are alkanes?",a:"Saturated hydrocarbons with only single C-C bonds. General formula CₙH₂ₙ₊₂"},{q:"What is an addition reaction?",a:"A reaction where atoms are added across a double bond in alkenes"},{q:"What functional group do alcohols contain?",a:"Hydroxyl group: -OH"}]},
];

function AppView({onBack}) {
  const [view,setView]=useState("dashboard");
  const [docs,setDocs]=useState(SAMPLE_DOCS);
  const [selDoc,setSelDoc]=useState(null);
  const [appView,setAppView]=useState("summary"); // summary | flashcards | quiz
  const [quizAnswers,setQuizAnswers]=useState({});
  const [quizSubmitted,setQuizSubmitted]=useState(false);
  const [aiChat,setAiChat]=useState([]);
  const [aiInput,setAiInput]=useState("");
  const [aiLoading,setAiLoading]=useState(false);
  const [noteText,setNoteText]=useState("");
  const [noteLoading,setNoteLoading]=useState(false);
  const [toast,setToast]=useState(null);
  const [streak]=useState(7);
  const chatRef=useRef(null);

  const showToast=(msg,type="success")=>{setToast({msg,type});setTimeout(()=>setToast(null),3000);};
  useEffect(()=>{chatRef.current?.scrollIntoView({behavior:"smooth"});},[aiChat]);

  const askAI=async()=>{
    if(!aiInput.trim())return;
    const msg=aiInput;setAiInput("");
    setAiChat(p=>[...p,{role:"user",text:msg}]);
    setAiLoading(true);
    const ctx=selDoc?`The student is studying: ${selDoc.title}. Summary: ${selDoc.summary}`:"The student is using StudyPilot AI study assistant.";
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:`You are StudyPilot, a friendly and encouraging AI study assistant for students. Help them understand their study material clearly and simply. Use examples. Be encouraging. Keep answers concise and easy to understand.\n\n${ctx}`,
          messages:[{role:"user",content:msg}]})});
      const data=await res.json();
      setAiChat(p=>[...p,{role:"ai",text:data.content?.[0]?.text||"Try again."}]);
    } catch {setAiChat(p=>[...p,{role:"ai",text:"Connection error. Please add your Claude API key to activate AI features."}]);}
    setAiLoading(false);
  };

  const processNote=async()=>{
    if(!noteText.trim())return;
    setNoteLoading(true);
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:800,
          system:`You are a study assistant. Given study notes, create a structured summary and flashcards. Return ONLY valid JSON: {"title":"topic name","subject":"subject name","summary":"clear 3-4 sentence summary","flashcards":[{"q":"question","a":"answer"}]} — minimum 4 flashcards. No markdown.`,
          messages:[{role:"user",content:`Create study material from: "${noteText}"`}]})});
      const data=await res.json();
      const parsed=JSON.parse((data.content?.[0]?.text||"{}").replace(/```json|```/g,"").trim());
      const doc={id:Date.now(),title:parsed.title||"New Notes",subject:parsed.subject||"General",date:new Date().toISOString().split("T")[0],pages:1,summary:parsed.summary||noteText,flashcards:parsed.flashcards||[]};
      setDocs(p=>[doc,...p]);setNoteText("");setSelDoc(doc);setAppView("summary");setView("study");
      showToast(`"${doc.title}" created with AI!`);
    } catch {showToast("Could not process notes. Try again.","error");}
    setNoteLoading(false);
  };

  // Styles
  const S={
    sidebar:{width:230,background:C.bgCard,display:"flex",flexDirection:"column",position:"fixed",height:"100vh",zIndex:50,borderRight:`2px solid ${C.border}`},
    main:{marginLeft:230,flex:1,padding:"28px 32px",background:C.bg,minHeight:"100vh"},
    card:{background:C.bgCard,borderRadius:18,padding:22,border:`2px solid ${C.border}`,boxShadow:"0 4px 16px rgba(59,107,255,.05)"},
    title:{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:800,color:C.text,letterSpacing:"-.5px"},
    sub:{fontSize:13,color:C.textMid,marginTop:3,fontWeight:500},
    nav:(a)=>({display:"flex",alignItems:"center",gap:10,padding:"11px 14px",borderRadius:12,cursor:"pointer",marginBottom:3,fontSize:13,fontWeight:700,background:a?C.bgBlue:"transparent",color:a?C.blue:C.textMid,transition:"all .15s",border:a?`2px solid ${C.borderBlue}`:"2px solid transparent"}),
    inp:{background:C.bgSoft,border:`2px solid ${C.border}`,borderRadius:12,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,padding:"11px 16px",outline:"none",transition:"border-color .2s",width:"100%"},
    txa:{background:C.bgSoft,border:`2px solid ${C.border}`,borderRadius:12,color:C.text,fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,padding:"12px 16px",outline:"none",width:"100%",resize:"vertical"},
    btnP:{background:C.grad1,color:"white",border:"none",borderRadius:12,padding:"11px 22px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:`0 4px 14px rgba(59,107,255,.25)`,transition:"all .2s"},
    btnG:{background:C.grad2,color:"white",border:"none",borderRadius:12,padding:"11px 22px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:`0 4px 14px rgba(0,168,107,.25)`,transition:"all .2s"},
    btnO:{background:C.bgBlue,color:C.blue,border:`2px solid ${C.borderBlue}`,borderRadius:12,padding:"10px 20px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all .2s"},
    bubble:(r)=>({padding:"13px 16px",borderRadius:16,maxWidth:"80%",fontSize:13,lineHeight:1.7,background:r==="user"?C.grad1:C.bgCard,color:r==="user"?"white":C.text,alignSelf:r==="user"?"flex-end":"flex-start",marginBottom:10,border:r==="ai"?`2px solid ${C.border}`:"none",boxShadow:r==="ai"?"0 2px 10px rgba(59,107,255,.08)":"none"}),
  };

  const navItems=[
    {id:"dashboard",label:"Dashboard",    icon:"grid"},
    {id:"upload",   label:"Upload Notes", icon:"upload"},
    {id:"study",    label:"Study Room",   icon:"book"},
    {id:"quiz",     label:"Quiz Me",      icon:"check"},
    {id:"ai",       label:"AI Tutor",     icon:"star"},
  ];

  const NavIcon=({type,active})=>{
    const col=active?C.blue:C.textSoft;
    if(type==="grid")   return <svg width="18" height="18" viewBox="0 0 18 18"><rect x="1" y="1" width="7" height="7" rx="2" fill={col}/><rect x="10" y="1" width="7" height="7" rx="2" fill={col} opacity=".6"/><rect x="1" y="10" width="7" height="7" rx="2" fill={col} opacity=".6"/><rect x="10" y="10" width="7" height="7" rx="2" fill={col} opacity=".3"/></svg>;
    if(type==="upload") return <svg width="18" height="18" viewBox="0 0 18 18"><rect x="2" y="10" width="14" height="6" rx="2" stroke={col} strokeWidth="1.8" fill="none"/><path d="M9 1 L9 10 M5 5 L9 1 L13 5" stroke={col} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    if(type==="book")   return <svg width="18" height="18" viewBox="0 0 18 18"><path d="M3 2 Q9 1 9 9 Q9 1 15 2 L15 16 Q9 15 9 9 Q9 15 3 16 Z" stroke={col} strokeWidth="1.8" fill="none"/></svg>;
    if(type==="check")  return <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" stroke={col} strokeWidth="1.8" fill="none"/><path d="M6 9 L8 11 L12 7" stroke={col} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    if(type==="star")   return <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 2 L11 7 L17 7 L12 11 L14 16 L9 13 L4 16 L6 11 L1 7 L7 7 Z" fill={col} opacity={active?1:.6}/></svg>;
    return null;
  };

  // Flashcard flip state
  const [flipped,setFlipped]=useState({});
  const toggleFlip=i=>setFlipped(p=>({...p,[i]:!p[i]}));

  return (
    <div style={{display:"flex",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
      {toast&&<ToastMsg msg={toast.msg} type={toast.type}/>}

      {/* SIDEBAR */}
      <div style={S.sidebar}>
        <div style={{padding:"20px 18px 18px",borderBottom:`2px solid ${C.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
            <div style={{width:36,height:36,borderRadius:10,background:C.grad1,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 12px rgba(59,107,255,.3)`}}>
              <svg width="18" height="18" viewBox="0 0 20 20"><path d="M10 2 L12 8 L18 8 L13 12 L15 18 L10 14 L5 18 L7 12 L2 8 L8 8 Z" fill="white"/></svg>
            </div>
            <div>
              <div style={{fontWeight:800,fontSize:15,color:C.text,letterSpacing:"-.3px"}}>StudyPilot</div>
              <div style={{fontSize:10,color:C.textSoft,fontWeight:600}}>AI Study Assistant</div>
            </div>
          </div>
          {/* Streak badge */}
          <div style={{background:C.bgRose,border:`2px solid ${C.rose}30`,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,borderRadius:16,background:`linear-gradient(135deg,${C.orange},${C.rose})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1 Q5 4 6 6 Q4 5 4 7 Q4 10 7 12 Q10 10 10 7 Q10 5 8 6 Q9 4 7 1Z" fill="white"/></svg>
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:800,color:C.orange}}>{streak} day streak</div>
              <div style={{fontSize:10,color:C.textSoft}}>Keep it going!</div>
            </div>
          </div>
        </div>

        <div style={{padding:"14px 12px",flex:1,overflowY:"auto"}}>
          <div style={{fontSize:10,fontWeight:800,color:C.textFaint,letterSpacing:2,marginBottom:8,paddingLeft:4}}>NAVIGATION</div>
          {navItems.map(n=>(
            <div key={n.id} style={S.nav(view===n.id)} onClick={()=>setView(n.id)}>
              <NavIcon type={n.icon} active={view===n.id}/>
              <span>{n.label}</span>
            </div>
          ))}
        </div>

        <div style={{padding:"12px 16px 20px"}}>
          <div style={{background:C.bgGreen,border:`2px solid ${C.borderGreen}`,borderRadius:14,padding:14,marginBottom:12}}>
            <div style={{fontSize:10,color:C.green,fontWeight:800,marginBottom:4,letterSpacing:.5}}>PRO PLAN</div>
            <div style={{fontSize:11,color:C.textMid,marginBottom:6,fontWeight:500}}>Unlimited AI + notes</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:800,color:C.green}}>$10<span style={{fontSize:12,fontWeight:500,color:C.textSoft}}>/month</span></div>
          </div>
          <div style={{fontSize:12,color:C.textSoft,cursor:"pointer",textAlign:"center",padding:"8px",fontWeight:600}} onClick={onBack}>
            Back to homepage
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={S.main}>

        {/* ── DASHBOARD ── */}
        {view==="dashboard"&&(
          <>
            <div style={{marginBottom:28}}>
              <div style={S.title}>Welcome back!</div>
              <div style={S.sub}>You have {docs.length} documents and {docs.reduce((a,d)=>a+d.flashcards.length,0)} flashcards ready to study</div>
            </div>

            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24}}>
              {[
                {label:"Documents",    val:docs.length,    color:C.blue,   bg:C.bgBlue,   border:C.borderBlue},
                {label:"Flashcards",   val:docs.reduce((a,d)=>a+d.flashcards.length,0), color:C.green, bg:C.bgGreen, border:C.borderGreen},
                {label:"Study Streak", val:`${streak}d`,   color:C.orange, bg:"#fef9ec",  border:"#fed7aa"},
                {label:"Quiz Score",   val:"87%",          color:C.purple, bg:C.bgPurple, border:"#ddd6fe"},
              ].map((s,i)=>(
                <div key={i} style={{background:s.bg,borderRadius:18,padding:"22px 20px",border:`2px solid ${s.border}`}}>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:40,fontWeight:800,color:s.color,lineHeight:1}}>{s.val}</div>
                  <div style={{fontSize:12,color:C.textMid,marginTop:6,fontWeight:600}}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Recent docs */}
            <div style={S.card}>
              <div style={{fontSize:15,fontWeight:800,marginBottom:18,color:C.text}}>Your Study Documents</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14}}>
                {docs.map(d=>(
                  <div key={d.id} onClick={()=>{setSelDoc(d);setAppView("summary");setView("study");}} style={{background:C.bgSoft,border:`2px solid ${C.border}`,borderRadius:16,padding:18,cursor:"pointer",transition:"all .2s"}}
                    onMouseOver={e=>{e.currentTarget.style.borderColor=C.blue;e.currentTarget.style.background=C.bgBlue;}}
                    onMouseOut={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.bgSoft;}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                      <div style={{fontWeight:800,fontSize:14,color:C.text,lineHeight:1.3,flex:1}}>{d.title}</div>
                      <span style={{fontSize:10,fontWeight:700,padding:"3px 10px",borderRadius:100,background:C.bgBlue,color:C.blue,border:`1.5px solid ${C.borderBlue}`,flexShrink:0,marginLeft:8}}>{d.subject}</span>
                    </div>
                    <div style={{fontSize:12,color:C.textSoft,marginBottom:10}}>{d.date} · {d.pages} pages</div>
                    <div style={{display:"flex",gap:8}}>
                      <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100,background:C.bgGreen,color:C.green,border:`1.5px solid ${C.borderGreen}`}}>{d.flashcards.length} flashcards</span>
                      <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100,background:C.bgPurple,color:C.purple,border:"1.5px solid #ddd6fe"}}>Quiz ready</span>
                    </div>
                  </div>
                ))}
                {/* Add new */}
                <div onClick={()=>setView("upload")} style={{background:C.bgSoft,border:`2px dashed ${C.borderBlue}`,borderRadius:16,padding:18,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:120,transition:"all .2s"}}
                  onMouseOver={e=>e.currentTarget.style.background=C.bgBlue}
                  onMouseOut={e=>e.currentTarget.style.background=C.bgSoft}>
                  <div style={{width:44,height:44,borderRadius:22,background:C.blueLight,border:`2px solid ${C.borderBlue}`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10}}>
                    <svg width="20" height="20" viewBox="0 0 20 20"><line x1="10" y1="4" x2="10" y2="16" stroke={C.blue} strokeWidth="2" strokeLinecap="round"/><line x1="4" y1="10" x2="16" y2="10" stroke={C.blue} strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                  <div style={{fontSize:13,fontWeight:700,color:C.blue}}>Upload New Notes</div>
                </div>
              </div>
            </div>

            {/* Quick AI */}
            <div style={{...S.card,marginTop:20,background:C.bgBlue,border:`2px solid ${C.borderBlue}`}}>
              <div style={{fontSize:15,fontWeight:800,marginBottom:6,color:C.text}}>Quick AI Question</div>
              <div style={{fontSize:13,color:C.textMid,marginBottom:14}}>Ask anything about any subject — biology, chemistry, math, history, law...</div>
              <div style={{display:"flex",gap:10}}>
                <input style={{...S.inp,background:C.bgCard,borderColor:C.borderBlue}} placeholder="e.g. Explain photosynthesis in simple terms..." value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&(setView("ai"),askAI())}/>
                <button style={{...S.btnP,whiteSpace:"nowrap"}} onClick={()=>{setView("ai");askAI();}}>Ask AI</button>
              </div>
            </div>
          </>
        )}

        {/* ── UPLOAD NOTES ── */}
        {view==="upload"&&(
          <>
            <div style={{marginBottom:28}}>
              <div style={S.title}>Upload Your Notes</div>
              <div style={S.sub}>Paste your notes or text — AI creates summaries and flashcards instantly</div>
            </div>
            <div style={{...S.card,maxWidth:700}}>
              <div style={{background:C.bgBlue,border:`2px solid ${C.borderBlue}`,borderRadius:14,padding:22,marginBottom:22}}>
                <div style={{fontSize:14,fontWeight:800,color:C.blue,marginBottom:6}}>AI Note Processor</div>
                <div style={{fontSize:13,color:C.textMid,marginBottom:14}}>Paste any study material below. AI will create a summary, flashcards, and quiz questions automatically.</div>
                <textarea style={{...S.txa,minHeight:200,background:C.bgCard,borderColor:C.borderBlue}} placeholder={`Paste your notes here...\n\nExample:\n"Mitosis is the process of cell division that produces two genetically identical daughter cells. It occurs in four stages: prophase, metaphase, anaphase, and telophase. During prophase, chromosomes condense and become visible. During metaphase, chromosomes align at the cell's equator..."`}
                  value={noteText} onChange={e=>setNoteText(e.target.value)}/>
                <button style={{...S.btnP,marginTop:14,width:"100%",padding:"13px",fontSize:14}} onClick={processNote} disabled={noteLoading}>
                  {noteLoading?"AI is processing your notes...":"Generate Summary + Flashcards with AI"}
                </button>
              </div>

              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:22}}>
                <div style={{flex:1,height:2,background:C.border}}/>
                <span style={{fontSize:12,color:C.textFaint,fontWeight:600}}>or choose existing</span>
                <div style={{flex:1,height:2,background:C.border}}/>
              </div>

              <div>
                {docs.map(d=>(
                  <div key={d.id} onClick={()=>{setSelDoc(d);setAppView("summary");setView("study");}} style={{display:"flex",alignItems:"center",gap:14,padding:16,borderRadius:14,border:`2px solid ${C.border}`,marginBottom:10,cursor:"pointer",background:C.bgSoft,transition:"all .2s"}}
                    onMouseOver={e=>e.currentTarget.style.background=C.bgBlue}
                    onMouseOut={e=>e.currentTarget.style.background=C.bgSoft}>
                    <div style={{width:44,height:44,borderRadius:12,background:C.bgBlue,border:`2px solid ${C.borderBlue}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <svg width="20" height="20" viewBox="0 0 20 20"><rect x="3" y="2" width="14" height="16" rx="2" stroke={C.blue} strokeWidth="1.8" fill="none"/><line x1="7" y1="7" x2="13" y2="7" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/><line x1="7" y1="10" x2="13" y2="10" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/><line x1="7" y1="13" x2="11" y2="13" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:700,fontSize:14,color:C.text}}>{d.title}</div>
                      <div style={{fontSize:12,color:C.textSoft}}>{d.subject} · {d.flashcards.length} flashcards</div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 16 16"><path d="M6 4 L10 8 L6 12" stroke={C.blue} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── STUDY ROOM ── */}
        {view==="study"&&(
          <>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24}}>
              <div>
                <div style={S.title}>{selDoc?selDoc.title:"Study Room"}</div>
                <div style={S.sub}>{selDoc?`${selDoc.subject} · ${selDoc.flashcards.length} flashcards`:"Select a document to study"}</div>
              </div>
              {!selDoc&&<button style={S.btnP} onClick={()=>setView("upload")}>Upload Notes</button>}
            </div>

            {!selDoc?(
              <div style={{...S.card,textAlign:"center",padding:60}}>
                <div style={{width:80,height:80,borderRadius:40,background:C.bgBlue,border:`2px solid ${C.borderBlue}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
                  <svg width="36" height="36" viewBox="0 0 36 36"><path d="M6 4 Q18 2 18 18 Q18 2 30 4 L30 32 Q18 30 18 18 Q18 30 6 32 Z" stroke={C.blue} strokeWidth="2.5" fill="none"/></svg>
                </div>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:800,color:C.text,marginBottom:8}}>No document selected</div>
                <div style={{fontSize:14,color:C.textMid,marginBottom:20}}>Upload your notes or select an existing document to start studying</div>
                <button style={S.btnP} onClick={()=>setView("upload")}>Upload Notes</button>
              </div>
            ):(
              <>
                {/* Tab switcher */}
                <div style={{display:"flex",gap:8,marginBottom:22}}>
                  {[
                    {id:"summary",   label:"Summary"},
                    {id:"flashcards",label:`Flashcards (${selDoc.flashcards.length})`},
                    {id:"quiz",      label:"Quiz"},
                  ].map(t=>(
                    <button key={t.id} onClick={()=>{setAppView(t.id);setQuizSubmitted(false);setQuizAnswers({});}} style={{padding:"10px 20px",borderRadius:12,border:`2px solid ${appView===t.id?C.blue:C.border}`,background:appView===t.id?C.bgBlue:C.bgCard,color:appView===t.id?C.blue:C.textMid,fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .2s"}}>
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* SUMMARY */}
                {appView==="summary"&&(
                  <div style={S.card}>
                    <div style={{fontSize:12,fontWeight:800,color:C.blue,letterSpacing:2,marginBottom:12}}>AI SUMMARY</div>
                    <div style={{fontSize:15,color:C.text,lineHeight:1.85,marginBottom:24,padding:20,background:C.bgBlue,borderRadius:14,border:`2px solid ${C.borderBlue}`}}>
                      {selDoc.summary}
                    </div>
                    <div style={{fontSize:12,fontWeight:800,color:C.green,letterSpacing:2,marginBottom:12}}>KEY TOPICS COVERED</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:24}}>
                      {selDoc.flashcards.slice(0,6).map((f,i)=>(
                        <span key={i} style={{padding:"6px 14px",borderRadius:100,background:C.bgGreen,border:`2px solid ${C.borderGreen}`,fontSize:12,fontWeight:600,color:C.greenDark}}>{f.q.replace("What is ","").replace("?","").slice(0,30)}</span>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:10}}>
                      <button style={S.btnP} onClick={()=>setAppView("flashcards")}>Study Flashcards</button>
                      <button style={S.btnG} onClick={()=>{setAppView("quiz");setQuizSubmitted(false);setQuizAnswers({});}}>Take Quiz</button>
                    </div>
                  </div>
                )}

                {/* FLASHCARDS */}
                {appView==="flashcards"&&(
                  <div>
                    <div style={{marginBottom:16,fontSize:13,color:C.textMid,fontWeight:600}}>Click any card to flip it and reveal the answer</div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:16}}>
                      {selDoc.flashcards.map((fc,i)=>(
                        <div key={i} onClick={()=>toggleFlip(i)} style={{borderRadius:18,cursor:"pointer",minHeight:140,perspective:1000,transition:"all .2s"}}
                          onMouseOver={e=>e.currentTarget.style.transform="scale(1.02)"}
                          onMouseOut={e=>e.currentTarget.style.transform="scale(1)"}>
                          <div style={{position:"relative",width:"100%",minHeight:140,transformStyle:"preserve-3d",transition:"transform .5s",transform:flipped[i]?"rotateY(180deg)":"none"}}>
                            {/* Front */}
                            <div style={{position:"absolute",inset:0,backfaceVisibility:"hidden",background:C.bgBlue,border:`2px solid ${C.borderBlue}`,borderRadius:18,padding:22,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                              <div style={{fontSize:10,fontWeight:800,color:C.blue,letterSpacing:1.5}}>QUESTION</div>
                              <div style={{fontSize:15,fontWeight:700,color:C.text,lineHeight:1.5}}>{fc.q}</div>
                              <div style={{fontSize:11,color:C.textSoft,fontWeight:600}}>Tap to reveal answer</div>
                            </div>
                            {/* Back */}
                            <div style={{position:"absolute",inset:0,backfaceVisibility:"hidden",background:C.bgGreen,border:`2px solid ${C.borderGreen}`,borderRadius:18,padding:22,transform:"rotateY(180deg)",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                              <div style={{fontSize:10,fontWeight:800,color:C.green,letterSpacing:1.5}}>ANSWER</div>
                              <div style={{fontSize:14,color:C.text,lineHeight:1.6}}>{fc.a}</div>
                              <div style={{fontSize:11,color:C.textSoft,fontWeight:600}}>Tap to flip back</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* QUIZ */}
                {appView==="quiz"&&(
                  <div style={S.card}>
                    <div style={{fontSize:15,fontWeight:800,color:C.text,marginBottom:20}}>Quiz — {selDoc.title}</div>
                    {selDoc.flashcards.map((fc,i)=>(
                      <div key={i} style={{marginBottom:24,padding:20,borderRadius:14,background:quizSubmitted?(quizAnswers[i]?.toLowerCase()===fc.a.toLowerCase().slice(0,quizAnswers[i]?.length)?C.bgGreen:C.bgRose):C.bgSoft,border:`2px solid ${quizSubmitted?(quizAnswers[i]?.toLowerCase()===fc.a.toLowerCase().slice(0,quizAnswers[i]?.length)?C.borderGreen:"#fca5a5"):C.border}`,transition:"all .3s"}}>
                        <div style={{fontWeight:700,fontSize:14,color:C.text,marginBottom:12}}>{i+1}. {fc.q}</div>
                        <input style={{...S.inp,background:C.bgCard}} placeholder="Type your answer here..." value={quizAnswers[i]||""} onChange={e=>setQuizAnswers(p=>({...p,[i]:e.target.value}))} disabled={quizSubmitted}/>
                        {quizSubmitted&&(
                          <div style={{marginTop:10,fontSize:13,color:C.green,fontWeight:600}}>
                            Correct answer: {fc.a}
                          </div>
                        )}
                      </div>
                    ))}
                    {!quizSubmitted?(
                      <button style={{...S.btnP,width:"100%",padding:"13px",fontSize:14}} onClick={()=>setQuizSubmitted(true)}>Submit Quiz</button>
                    ):(
                      <div style={{textAlign:"center"}}>
                        <div style={{fontFamily:"'Fraunces',serif",fontSize:36,fontWeight:800,color:C.green,marginBottom:8}}>Quiz Complete!</div>
                        <div style={{fontSize:14,color:C.textMid,marginBottom:20}}>Review the answers above and study the ones you missed</div>
                        <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                          <button style={S.btnP} onClick={()=>{setQuizSubmitted(false);setQuizAnswers({});}}>Try Again</button>
                          <button style={S.btnO} onClick={()=>setAppView("flashcards")}>Review Flashcards</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* ── QUIZ ME ── */}
        {view==="quiz"&&(
          <>
            <div style={{marginBottom:28}}>
              <div style={S.title}>Quick Quiz</div>
              <div style={S.sub}>Test yourself on any topic — AI generates questions instantly</div>
            </div>
            <div style={{...S.card,maxWidth:600}}>
              <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:16}}>Choose a subject to quiz yourself on</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:24}}>
                {SUBJECTS.map(s=>(
                  <button key={s} onClick={()=>{setSelDoc(docs.find(d=>d.subject===s)||docs[0]);setAppView("quiz");setView("study");setQuizSubmitted(false);setQuizAnswers({});}} style={{padding:"8px 16px",borderRadius:100,background:C.bgBlue,border:`2px solid ${C.borderBlue}`,color:C.blue,fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .2s"}}
                    onMouseOver={e=>e.currentTarget.style.background=C.blue.replace(")"," 0.1)")||C.bgBlue}
                    onMouseOut={e=>e.currentTarget.style.background=C.bgBlue}>
                    {s}
                  </button>
                ))}
              </div>
              <div style={{background:C.bgSoft,borderRadius:14,padding:16,marginBottom:20}}>
                <div style={{fontSize:13,fontWeight:700,color:C.textMid,marginBottom:8}}>Your Documents</div>
                {docs.map(d=>(
                  <div key={d.id} onClick={()=>{setSelDoc(d);setAppView("quiz");setView("study");setQuizSubmitted(false);setQuizAnswers({});}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 14px",borderRadius:12,background:C.bgCard,border:`2px solid ${C.border}`,marginBottom:8,cursor:"pointer",transition:"all .2s"}}
                    onMouseOver={e=>e.currentTarget.style.borderColor=C.blue}
                    onMouseOut={e=>e.currentTarget.style.borderColor=C.border}>
                    <div>
                      <div style={{fontWeight:700,fontSize:13,color:C.text}}>{d.title}</div>
                      <div style={{fontSize:11,color:C.textSoft}}>{d.flashcards.length} questions available</div>
                    </div>
                    <button style={{...S.btnP,padding:"7px 14px",fontSize:12}}>Start Quiz</button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── AI TUTOR ── */}
        {view==="ai"&&(
          <>
            <div style={{marginBottom:24}}>
              <div style={S.title}>AI Tutor</div>
              <div style={S.sub}>Ask anything — I explain every subject in simple, clear language</div>
            </div>
            <div style={{...S.card,display:"flex",flexDirection:"column",height:"calc(100vh - 175px)"}}>
              {aiChat.length===0&&(
                <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16}}>
                  <div style={{width:80,height:80,borderRadius:40,background:C.grad1,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 8px 24px rgba(59,107,255,.25)`}}>
                    <svg width="36" height="36" viewBox="0 0 36 36"><path d="M18 3 L21 12 L31 12 L23 19 L26 28 L18 22 L10 28 L13 19 L5 12 L15 12 Z" fill="white" opacity=".9"/></svg>
                  </div>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:800,color:C.text}}>Your AI Tutor</div>
                  <div style={{fontSize:14,color:C.textMid,textAlign:"center",maxWidth:400,lineHeight:1.7}}>I can explain any subject, answer questions about your notes, help you prepare for exams, and make complex topics simple.</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",marginTop:4}}>
                    {["Explain the water cycle simply","What is Newton's third law?","How does the human immune system work?","Summarise the causes of World War 1"].map(q=>(
                      <button key={q} style={{...S.btnO,fontSize:12,padding:"8px 14px"}} onClick={()=>setAiInput(q)}>{q}</button>
                    ))}
                  </div>
                </div>
              )}
              {aiChat.length>0&&(
                <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",padding:"10px 0"}}>
                  {aiChat.map((m,i)=>(
                    <div key={i} style={S.bubble(m.role)}>
                      {m.role==="ai"&&<div style={{fontSize:10,fontWeight:800,color:C.blue,marginBottom:6,letterSpacing:1.5}}>STUDYPILOT AI</div>}
                      <div style={{whiteSpace:"pre-wrap"}}>{m.text}</div>
                    </div>
                  ))}
                  {aiLoading&&(
                    <div style={S.bubble("ai")}>
                      <div style={{fontSize:10,fontWeight:800,color:C.blue,marginBottom:6}}>STUDYPILOT AI</div>
                      <div style={{display:"flex",gap:6,alignItems:"center"}}>
                        {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:4,background:C.blue,animation:`pulse3 1.2s ${i*.2}s infinite`}}/>)}
                      </div>
                    </div>
                  )}
                  <div ref={chatRef}/>
                </div>
              )}
              <div style={{display:"flex",gap:10,paddingTop:16,borderTop:`2px solid ${C.border}`}}>
                <input style={{...S.inp}} placeholder="Ask me anything — any subject, any level..." value={aiInput} onChange={e=>setAiInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&askAI()}/>
                <button style={{...S.btnP,whiteSpace:"nowrap"}} onClick={askAI} disabled={aiLoading}>Ask AI</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────────────────────
export default function StudyPilot() {
  const [screen,setScreen]=useState("landing");
  return (
    <>
      <style>{CSS}</style>
      {screen==="landing"
        ?<Landing onEnter={()=>setScreen("app")}/>
        :<AppView onBack={()=>setScreen("landing")}/>
      }
    </>
  );
}
