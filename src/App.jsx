import { useState } from "react";

// 打工人自煮菜单 - 15分钟内可完成，食材简单易买
const MEAL_DB = {
  breakfast: [
    {
      name: "鸡蛋炒饭",
      emoji: "🍳",
      time: "8分钟",
      how: "隔夜饭 + 鸡蛋 + 葱花，热锅翻炒",
      items: [{ n: "碳水", v: 55 }, { n: "蛋白质", v: 14 }, { n: "脂肪", v: 12 }],
      cal: 380,
      tags: ["剩饭利用", "超快手"],
    },
    {
      name: "煮挂面 + 荷包蛋",
      emoji: "🍜",
      time: "10分钟",
      how: "挂面煮熟，加生抽、香油、煎蛋",
      items: [{ n: "碳水", v: 60 }, { n: "蛋白质", v: 15 }, { n: "脂肪", v: 9 }],
      cal: 390,
      tags: ["面食", "饱腹"],
    },
    {
      name: "牛奶燕麦 + 水煮蛋",
      emoji: "🥣",
      time: "5分钟",
      how: "燕麦加热牛奶泡开，鸡蛋提前夜煮好",
      items: [{ n: "碳水", v: 42 }, { n: "蛋白质", v: 18 }, { n: "脂肪", v: 10 }],
      cal: 330,
      tags: ["免开火", "营养均衡"],
    },
    {
      name: "葱花鸡蛋饼",
      emoji: "🫓",
      time: "10分钟",
      how: "面粉+鸡蛋+葱花调糊，平底锅摊饼",
      items: [{ n: "碳水", v: 48 }, { n: "蛋白质", v: 13 }, { n: "脂肪", v: 11 }],
      cal: 350,
      tags: ["面食", "香脆"],
    },
    {
      name: "番茄鸡蛋汤面",
      emoji: "🍝",
      time: "12分钟",
      how: "番茄炒软加水，下面条，打蛋花",
      items: [{ n: "碳水", v: 58 }, { n: "蛋白质", v: 16 }, { n: "脂肪", v: 8 }],
      cal: 375,
      tags: ["汤面", "暖胃"],
    },
    {
      name: "热牛奶 + 全麦吐司夹蛋",
      emoji: "🥪",
      time: "6分钟",
      how: "煎蛋夹吐司，牛奶微波加热",
      items: [{ n: "碳水", v: 38 }, { n: "蛋白质", v: 16 }, { n: "脂肪", v: 12 }],
      cal: 320,
      tags: ["免煮", "快手"],
    },
    {
      name: "小米粥 + 咸鸭蛋",
      emoji: "🍚",
      time: "5分钟",
      how: "小米粥电饭煲预约，早起直接吃",
      items: [{ n: "碳水", v: 50 }, { n: "蛋白质", v: 10 }, { n: "脂肪", v: 8 }],
      cal: 310,
      tags: ["预约煮", "暖胃"],
    },
    {
      name: "豆腐脑 + 油条（自煎）",
      emoji: "🥛",
      time: "8分钟",
      how: "速溶豆腐脑冲开，冻油条空气炸锅3分钟",
      items: [{ n: "碳水", v: 45 }, { n: "蛋白质", v: 14 }, { n: "脂肪", v: 14 }],
      cal: 365,
      tags: ["传统", "香脆"],
    },
  ],
  lunch: [
    {
      name: "番茄炒蛋盖饭",
      emoji: "🍅",
      time: "12分钟",
      how: "番茄切块炒软，鸡蛋滑炒，加生抽糖调味盖饭",
      items: [{ n: "碳水", v: 72 }, { n: "蛋白质", v: 20 }, { n: "脂肪", v: 14 }],
      cal: 500,
      tags: ["家常必备", "10分钟"],
    },
    {
      name: "青椒肉丝炒饭",
      emoji: "🍳",
      time: "15分钟",
      how: "猪肉丝腌制，青椒丝大火翻炒，加隔夜饭",
      items: [{ n: "碳水", v: 75 }, { n: "蛋白质", v: 24 }, { n: "脂肪", v: 16 }],
      cal: 550,
      tags: ["剩饭利用", "下饭"],
    },
    {
      name: "西葫芦炒鸡蛋 + 米饭",
      emoji: "🥒",
      time: "10分钟",
      how: "西葫芦片加蒜末翻炒，打蛋花，盐调味",
      items: [{ n: "碳水", v: 68 }, { n: "蛋白质", v: 18 }, { n: "脂肪", v: 10 }],
      cal: 460,
      tags: ["清淡", "易消化"],
    },
    {
      name: "土豆丝炒饭",
      emoji: "🥔",
      time: "12分钟",
      how: "土豆丝泡水去淀粉，大火爆炒，加剩饭翻炒",
      items: [{ n: "碳水", v: 80 }, { n: "蛋白质", v: 12 }, { n: "脂肪", v: 10 }],
      cal: 465,
      tags: ["素食", "快手"],
    },
    {
      name: "煎鸡腿 + 米饭 + 生菜",
      emoji: "🍗",
      time: "15分钟",
      how: "鸡腿提前腌好，平底锅煎熟，配生菜",
      items: [{ n: "碳水", v: 65 }, { n: "蛋白质", v: 32 }, { n: "脂肪", v: 15 }],
      cal: 530,
      tags: ["高蛋白", "健身党"],
    },
    {
      name: "酱油炒饭 + 煎蛋",
      emoji: "🍛",
      time: "8分钟",
      how: "隔夜饭下锅，加生抽老抽翻炒，配煎蛋",
      items: [{ n: "碳水", v: 70 }, { n: "蛋白质", v: 16 }, { n: "脂肪", v: 12 }],
      cal: 470,
      tags: ["懒人必备", "超快"],
    },
    {
      name: "豆腐炒肉末盖饭",
      emoji: "🧆",
      time: "13分钟",
      how: "猪肉末炒香，加豆腐块，豆瓣酱调味盖饭",
      items: [{ n: "碳水", v: 65 }, { n: "蛋白质", v: 28 }, { n: "脂肪", v: 18 }],
      cal: 545,
      tags: ["高蛋白", "下饭"],
    },
    {
      name: "黄瓜鸡蛋打卤面",
      emoji: "🍜",
      time: "12分钟",
      how: "鸡蛋炒散加水淀粉勾芡，黄瓜切丝，拌面",
      items: [{ n: "碳水", v: 72 }, { n: "蛋白质", v: 18 }, { n: "脂肪", v: 10 }],
      cal: 460,
      tags: ["拌面", "清爽"],
    },
  ],
  dinner: [
    {
      name: "蒜蓉菠菜 + 蒸蛋 + 米饭",
      emoji: "🥬",
      time: "12分钟",
      how: "菠菜焯水蒜蓉拌，蒸蛋微波5分钟",
      items: [{ n: "碳水", v: 55 }, { n: "蛋白质", v: 18 }, { n: "脂肪", v: 7 }],
      cal: 360,
      tags: ["清淡", "养胃"],
    },
    {
      name: "番茄蛋花汤 + 馒头",
      emoji: "🍲",
      time: "10分钟",
      how: "番茄煮汤，打蛋花，葱花提味",
      items: [{ n: "碳水", v: 50 }, { n: "蛋白质", v: 14 }, { n: "脂肪", v: 6 }],
      cal: 315,
      tags: ["暖胃", "清淡"],
    },
    {
      name: "豆腐白菜炖粉条",
      emoji: "🫕",
      time: "15分钟",
      how: "白菜炒软，加豆腐粉条加水炖，酱油调味",
      items: [{ n: "碳水", v: 58 }, { n: "蛋白质", v: 15 }, { n: "脂肪", v: 8 }],
      cal: 370,
      tags: ["炖菜", "暖胃"],
    },
    {
      name: "胡萝卜炒肉丝 + 米饭",
      emoji: "🥕",
      time: "12分钟",
      how: "肉丝腌制，胡萝卜丝大火翻炒",
      items: [{ n: "碳水", v: 60 }, { n: "蛋白质", v: 22 }, { n: "脂肪", v: 12 }],
      cal: 440,
      tags: ["荤素搭配", "营养"],
    },
    {
      name: "清炒豆芽 + 煎豆腐 + 米饭",
      emoji: "🌱",
      time: "13分钟",
      how: "豆芽大火爆炒，豆腐两面煎黄加盐",
      items: [{ n: "碳水", v: 55 }, { n: "蛋白质", v: 20 }, { n: "脂肪", v: 10 }],
      cal: 395,
      tags: ["高蛋白", "素食"],
    },
    {
      name: "鸡蛋韭菜饺子（速冻）",
      emoji: "🥟",
      time: "10分钟",
      how: "速冻饺子煮熟，配醋蒜汁蘸料",
      items: [{ n: "碳水", v: 62 }, { n: "蛋白质", v: 18 }, { n: "脂肪", v: 11 }],
      cal: 420,
      tags: ["速冻省事", "饱腹"],
    },
    {
      name: "西葫芦虾皮炒蛋 + 米饭",
      emoji: "🦐",
      time: "10分钟",
      how: "西葫芦片炒软，加虾皮鸡蛋翻炒",
      items: [{ n: "碳水", v: 58 }, { n: "蛋白质", v: 20 }, { n: "脂肪", v: 9 }],
      cal: 400,
      tags: ["补钙", "快手"],
    },
    {
      name: "凉拌黄瓜 + 水煮肉片 + 米饭",
      emoji: "🥒",
      time: "15分钟",
      how: "黄瓜拍碎凉拌，猪肉片焯水加麻酱酱油",
      items: [{ n: "碳水", v: 62 }, { n: "蛋白质", v: 26 }, { n: "脂肪", v: 13 }],
      cal: 480,
      tags: ["清爽", "高蛋白"],
    },
  ],
};

// 每日目标：成年轻体力劳动者参考值
const DAILY_TARGET = { cal: 2000, protein: 75, carb: 250, fat: 60 };

const MEAL_LABELS = {
  breakfast: { label: "早餐", time: "07:00 – 09:00", color: "#F59E0B", bg: "#FEF9EE", border: "#FDE68A", icon: "🌅" },
  lunch:     { label: "午餐", time: "12:00 – 13:30", color: "#E85D04", bg: "#FFF1EC", border: "#FDBA74", icon: "☀️" },
  dinner:    { label: "晚餐", time: "18:30 – 19:30", color: "#4F46E5", bg: "#F0F0FF", border: "#C7D2FE", icon: "🌙" },
};

const WEEKDAYS = ["周日","周一","周二","周三","周四","周五","周六"];

function getRandom(type) {
  const list = MEAL_DB[type];
  return list[Math.floor(Math.random() * list.length)];
}
function getDayMeals() {
  return { breakfast: getRandom("breakfast"), lunch: getRandom("lunch"), dinner: getRandom("dinner") };
}

function NutrBar({ label, val, max, color }) {
  const pct = Math.min(100, Math.round((val / max) * 100));
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginBottom: 3 }}>
        <span>{label}</span>
        <span style={{ color, fontWeight: 700 }}>{val}g / {max}g</span>
      </div>
      <div style={{ height: 6, background: "#f0f0f0", borderRadius: 99 }}>
        <div style={{
          height: "100%", borderRadius: 99,
          width: `${pct}%`,
          background: color,
          transition: "width .6s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
    </div>
  );
}

function CalRing({ total, target }) {
  const pct = Math.min(1, total / target);
  const r = 36, stroke = 7;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;
  const color = pct > 1 ? "#ef4444" : pct > 0.85 ? "#22c55e" : "#f59e0b";
  return (
    <div style={{ position: "relative", width: 90, height: 90, flexShrink: 0 }}>
      <svg width={90} height={90} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={45} cy={45} r={r} fill="none" stroke="#f0f0f0" strokeWidth={stroke} />
        <circle cx={45} cy={45} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: "stroke-dasharray .7s cubic-bezier(.4,0,.2,1)" }} />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: "#222" }}>{total}</span>
        <span style={{ fontSize: 10, color: "#aaa" }}>kcal</span>
      </div>
    </div>
  );
}

export default function MealPlanner() {
  const [meals, setMeals] = useState(getDayMeals);
  const [liked, setLiked] = useState({});
  const [flipping, setFlipping] = useState({});
  const [tab, setTab] = useState("today");
  const [expanded, setExpanded] = useState({});

  const today = new Date();
  const dateStr = `${today.getMonth()+1}月${today.getDate()}日`;
  const weekday = WEEKDAYS[today.getDay()];

  const totalCal  = meals.breakfast.cal + meals.lunch.cal + meals.dinner.cal;
  const totalProt = meals.breakfast.items[1].v + meals.lunch.items[1].v + meals.dinner.items[1].v;
  const totalCarb = meals.breakfast.items[0].v + meals.lunch.items[0].v + meals.dinner.items[0].v;
  const totalFat  = meals.breakfast.items[2].v + meals.lunch.items[2].v + meals.dinner.items[2].v;

  function refreshMeal(type) {
    setFlipping(f => ({ ...f, [type]: true }));
    setTimeout(() => {
      setMeals(prev => ({ ...prev, [type]: getRandom(type) }));
      setFlipping(f => ({ ...f, [type]: false }));
    }, 300);
  }
  function refreshAll() {
    setFlipping({ breakfast: true, lunch: true, dinner: true });
    setTimeout(() => { setMeals(getDayMeals()); setFlipping({}); }, 300);
  }

  const calPct = Math.min(100, Math.round(totalCal / DAILY_TARGET.cal * 100));
  const calColor = calPct >= 90 ? "#22c55e" : calPct >= 70 ? "#f59e0b" : "#ef4444";

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F7F8FA",
      fontFamily: "'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif",
      paddingBottom: 48,
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg,#FF6B35 0%,#F7931E 60%,#FFCD3C 100%)",
        padding: "24px 20px 20px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position:"absolute",top:-20,right:-20,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.12)" }} />
        <div style={{ position:"absolute",bottom:-30,left:10,width:70,height:70,borderRadius:"50%",background:"rgba(255,255,255,.08)" }} />
        <div style={{ position:"relative",zIndex:1 }}>
          <div style={{ fontSize:12,color:"rgba(255,255,255,.8)",letterSpacing:1,marginBottom:3 }}>打工人今天吃什么 🍳</div>
          <div style={{ fontSize:24,fontWeight:900,color:"#fff",letterSpacing:-0.5 }}>{dateStr} {weekday}</div>

          {/* Daily summary row */}
          <div style={{ marginTop:14,display:"flex",alignItems:"center",gap:12 }}>
            <CalRing total={totalCal} target={DAILY_TARGET.cal} />
            <div style={{ flex:1 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:2 }}>
                <span style={{ fontSize:12,color:"rgba(255,255,255,.85)",fontWeight:600 }}>今日热量</span>
                <span style={{ fontSize:12,color:"#fff",fontWeight:700 }}>{calPct}% 达标</span>
              </div>
              <div style={{ height:7,background:"rgba(255,255,255,.25)",borderRadius:99,marginBottom:8 }}>
                <div style={{
                  height:"100%",borderRadius:99,
                  width:`${calPct}%`,
                  background:"#fff",
                  transition:"width .7s",
                }} />
              </div>
              <div style={{ display:"flex",gap:10 }}>
                {[
                  { l:"蛋白质",v:totalProt,t:DAILY_TARGET.protein,u:"g" },
                  { l:"碳水",v:totalCarb,t:DAILY_TARGET.carb,u:"g" },
                  { l:"脂肪",v:totalFat,t:DAILY_TARGET.fat,u:"g" },
                ].map(it => (
                  <div key={it.l} style={{
                    background:"rgba(255,255,255,.2)",
                    borderRadius:10,padding:"4px 10px",
                    backdropFilter:"blur(6px)",
                  }}>
                    <div style={{ fontSize:10,color:"rgba(255,255,255,.8)" }}>{it.l}</div>
                    <div style={{ fontSize:13,color:"#fff",fontWeight:700 }}>{it.v}<span style={{ fontSize:10,fontWeight:400 }}>/{it.t}{it.u}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab */}
      <div style={{
        display:"flex",margin:"14px 16px 0",
        background:"#fff",borderRadius:14,padding:4,
        boxShadow:"0 2px 10px rgba(0,0,0,.06)",
      }}>
        {[["today","📋 今日菜单"],["tips","💡 快手攻略"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{
            flex:1,padding:"9px 0",border:"none",borderRadius:10,
            fontSize:13,fontWeight:700,cursor:"pointer",transition:"all .2s",
            background: tab===k ? "linear-gradient(135deg,#FF6B35,#F7931E)" : "transparent",
            color: tab===k ? "#fff" : "#999",
          }}>{l}</button>
        ))}
      </div>

      {tab === "today" && (
        <div style={{ padding:"14px 16px 0" }}>
          {Object.entries(MEAL_LABELS).map(([type, info]) => {
            const meal = meals[type];
            const isFlip = flipping[type];
            const open = expanded[type];
            return (
              <div key={type} style={{
                background:"#fff", borderRadius:18,
                marginBottom:12,
                boxShadow:"0 3px 14px rgba(0,0,0,.07)",
                border:`1.5px solid ${info.border}`,
                opacity: isFlip ? 0 : 1,
                transform: isFlip ? "scale(.97)" : "none",
                transition:"opacity .25s,transform .25s",
                overflow:"hidden",
              }}>
                {/* Top stripe */}
                <div style={{
                  background: info.bg,
                  padding:"10px 14px",
                  display:"flex",alignItems:"center",gap:8,
                  borderBottom:`1px solid ${info.border}`,
                }}>
                  <span style={{ fontSize:18 }}>{info.icon}</span>
                  <span style={{ fontSize:13,fontWeight:800,color:info.color }}>{info.label}</span>
                  <span style={{ fontSize:11,color:"#bbb",marginLeft:2 }}>{info.time}</span>
                  <div style={{ flex:1 }} />
                  <div style={{
                    background:info.color,color:"#fff",
                    borderRadius:20,padding:"2px 10px",
                    fontSize:12,fontWeight:700,
                  }}>⏱ {meal.time}</div>
                </div>

                <div style={{ padding:"14px 14px 12px" }}>
                  {/* Name + cal */}
                  <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:10 }}>
                    <span style={{ fontSize:34 }}>{meal.emoji}</span>
                    <div>
                      <div style={{ fontSize:18,fontWeight:900,color:"#1a1a1a" }}>{meal.name}</div>
                      <div style={{ fontSize:12,color:"#888",marginTop:2 }}>🔥 {meal.cal} kcal</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:10 }}>
                    {meal.tags.map(t => (
                      <span key={t} style={{
                        fontSize:11,color:info.color,
                        background:info.bg,border:`1px solid ${info.border}`,
                        borderRadius:6,padding:"2px 8px",fontWeight:600,
                      }}>{t}</span>
                    ))}
                  </div>

                  {/* How to cook - expand */}
                  <button onClick={() => setExpanded(e => ({ ...e, [type]: !e[type] }))} style={{
                    width:"100%",background:"#f8f8f8",border:"none",
                    borderRadius:10,padding:"8px 12px",
                    display:"flex",alignItems:"center",justifyContent:"space-between",
                    cursor:"pointer",marginBottom:open ? 8 : 0,
                  }}>
                    <span style={{ fontSize:12,color:"#555",fontWeight:600 }}>👨‍🍳 做法速览</span>
                    <span style={{ fontSize:14,color:"#aaa",transition:"transform .2s",transform: open?"rotate(180deg)":"none" }}>▾</span>
                  </button>
                  {open && (
                    <div style={{
                      background:"#f8f8f8",borderRadius:"0 0 10px 10px",
                      padding:"8px 12px 10px",marginBottom:8,
                      fontSize:12,color:"#555",lineHeight:1.7,
                    }}>
                      {meal.how}
                    </div>
                  )}

                  {/* Nutrition bars */}
                  <div style={{ background:"#fafafa",borderRadius:10,padding:"10px 12px",marginBottom:10 }}>
                    <div style={{ fontSize:11,color:"#aaa",fontWeight:600,marginBottom:6 }}>本餐营养</div>
                    {meal.items.map((it, i) => {
                      const colors = ["#6366F1","#10B981","#F59E0B"];
                      const maxes = [DAILY_TARGET.carb, DAILY_TARGET.protein, DAILY_TARGET.fat];
                      return <NutrBar key={it.n} label={it.n} val={it.v} max={maxes[i]} color={colors[i]} />;
                    })}
                  </div>

                  {/* Actions */}
                  <div style={{ display:"flex",gap:8 }}>
                    <button onClick={() => refreshMeal(type)} style={{
                      flex:1,padding:"9px 0",
                      border:`1.5px solid ${info.color}`,borderRadius:12,
                      background:"transparent",color:info.color,
                      fontSize:13,fontWeight:700,cursor:"pointer",
                      display:"flex",alignItems:"center",justifyContent:"center",gap:4,
                    }}>🔀 换一换</button>
                    <button onClick={() => setLiked(l => ({ ...l, [type]: !l[type] }))} style={{
                      width:44,border:"none",borderRadius:12,
                      background: liked[type] ? "#FEE2E2" : "#f5f5f5",
                      fontSize:19,cursor:"pointer",
                      transition:"transform .15s",
                      transform: liked[type] ? "scale(1.15)" : "none",
                    }}>
                      {liked[type] ? "❤️" : "🤍"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Total daily bar */}
          <div style={{
            background:"#fff",borderRadius:16,padding:"14px 16px",
            marginBottom:12,boxShadow:"0 2px 10px rgba(0,0,0,.05)",
          }}>
            <div style={{ fontSize:13,fontWeight:700,color:"#333",marginBottom:10 }}>📊 今日营养汇总</div>
            <NutrBar label="总碳水" val={totalCarb} max={DAILY_TARGET.carb} color="#6366F1" />
            <NutrBar label="总蛋白质" val={totalProt} max={DAILY_TARGET.protein} color="#10B981" />
            <NutrBar label="总脂肪" val={totalFat} max={DAILY_TARGET.fat} color="#F59E0B" />
            <div style={{ marginTop:8,fontSize:11,color:"#aaa",textAlign:"center" }}>
              参考值：成年轻体力劳动者每日 2000 kcal · 蛋白质 75g · 碳水 250g · 脂肪 60g
            </div>
          </div>

          <button onClick={refreshAll} style={{
            width:"100%",padding:"13px 0",border:"none",borderRadius:16,
            background:"linear-gradient(135deg,#FF6B35 0%,#F7931E 60%,#FFCD3C 100%)",
            color:"#fff",fontSize:15,fontWeight:800,cursor:"pointer",
            boxShadow:"0 6px 18px rgba(255,107,53,.32)",letterSpacing:.5,
          }}>✨ 重新生成今日菜单</button>
        </div>
      )}

      {tab === "tips" && (
        <div style={{ padding:"14px 16px 0" }}>
          {[
            { emoji:"⚡", title:"早餐 5–10 分钟搞定", tip:"头天晚上备好食材：鸡蛋煮好放冰箱、燕麦提前泡好，早起直接加热即可，不用牺牲睡眠。" },
            { emoji:"🍚", title:"隔夜饭是打工人的宝", tip:"晚上多煮一锅饭，早上炒饭或午饭盖饭直接用，省时省气，比现煮快3倍。" },
            { emoji:"🛒", title:"冰箱必备食材清单", tip:"鸡蛋、豆腐、速冻饺子、挂面、番茄、西葫芦、猪肉末——这7样就能撑起一周的三餐。" },
            { emoji:"🔥", title:"热量分配建议", tip:"早餐 30%（约600kcal）、午餐 40%（约800kcal）、晚餐 30%（约600kcal）。午餐最重要，别凑合。" },
            { emoji:"💪", title:"蛋白质要够", tip:"每天至少75g蛋白质才够用。每顿饭加一个鸡蛋或一块豆腐，轻松达标，下午不犯困。" },
            { emoji:"🌙", title:"晚餐别太晚也别太油", tip:"晚上7点前吃完最好，清炒蔬菜＋蒸蛋就够了，睡前少油少盐，胃和脑子都会感谢你。" },
            { emoji:"🧊", title:"周末备菜省一周", tip:"周末花1小时：焯一锅蔬菜、腌好肉丝、煮几个鸡蛋，分装冷藏，工作日直接下锅，全程不超10分钟。" },
          ].map(item => (
            <div key={item.title} style={{
              background:"#fff",borderRadius:16,padding:"14px 16px",
              marginBottom:10,boxShadow:"0 2px 10px rgba(0,0,0,.05)",
              display:"flex",gap:12,alignItems:"flex-start",
            }}>
              <span style={{ fontSize:26,flexShrink:0 }}>{item.emoji}</span>
              <div>
                <div style={{ fontSize:14,fontWeight:800,color:"#222",marginBottom:4 }}>{item.title}</div>
                <div style={{ fontSize:12,color:"#666",lineHeight:1.8 }}>{item.tip}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
