import React, { useState as S, useEffect as E, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  FolderOpen,
  Download,
  ExternalLink,
  Compass,
  Mic,
  BookOpen,
  Moon,
  Sun,
  ChartColumn,
  ArrowLeft,
  Printer,
  CodeXml,
  Volume2,
  Search,
  GraduationCap,
  House,
  CheckCircle,
  Trash2,
} from "lucide-react";
import fest from "./fest8.json";
import tracks from "./tracks.json";
import bank from "./bank.json";
import "./style.css";
const F = (a: any) => Number(a).toLocaleString("fa-IR"),
  all = bank.flat(),
  shuffle = (a: any[]) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
const modes = [
    "آموزشی",
    "تمرینی",
    "دفاع زمان‌دار",
    "سریع • ۱۰ سؤال",
    "مربی",
    "مرور ضعف‌ها",
  ],
  judges = ["فنی", "علمی و پژوهشی", "خلاقیت و اصالت"],
  levels = ["پایه", "میانی", "پیشرفته"],
  names = [
    "انجمن علمی",
    "اسکرچ",
    "تفکر الگوریتمی",
    "دسکتاپ",
    "موبایل",
    "وب",
    "هوش مصنوعی",
    "بازی رایانه‌ای",
    "دفاع سایبری",
  ];
const challenges = [
  [
    "ربات باید دو خانه جلو برود و سپس به راست بپیچد.",
    "جلو، جلو، راست",
    "راست، جلو، جلو",
    "جلو، راست، جلو",
    "ترتیب دستورها مسیر را تعیین می‌کند.",
  ],
  [
    "تا بندر، مسیر مستقیم ۹ دقیقه و مسیر دوم ۴ و ۳ دقیقه است. سریع‌ترین کدام است؟",
    "مسیر دوم",
    "مستقیم",
    "یکسان‌اند",
    "مجموع زمان مسیر دوم ۷ دقیقه است.",
  ],
  [
    "عضو بعدی این الگو چیست؟ ۲، ۵، ۱۱، ۲۳",
    "۴۷",
    "۴۵",
    "۴۶",
    "هر عدد را دو برابر کن و یک واحد بیفزا.",
  ],
  [
    "کاربری با صفحه‌خوان باید فایل را ذخیره کند. کدام دکمه مناسب‌تر است؟",
    "دکمه با نام «ذخیره»",
    "مربع سبز بدون نام",
    "تصویر بی‌توضیح",
    "صفحه‌خوان به نام عمل نیاز دارد.",
  ],
  [
    "کدام پایان نشان می‌دهد تصمیم بازیکن روی داستان اثر دارد؟",
    "با جمع‌کردن زباله، پرنده برمی‌گردد",
    "همیشه پایان ثابت",
    "فقط تغییر رنگ عنوان",
    "انتخاب بازیکن نتیجه داستان را عوض می‌کند.",
  ],
  [
    "تا وقتی سکه لمس شود در هر فریم یک امتیاز می‌گیری. برای یک امتیاز چه می‌کنی؟",
    "صبر تا پایان تماس",
    "افزایش سرعت",
    "افزایش اندازه سکه",
    "یک تماس ممکن است چندین فریم طول بکشد.",
  ],
  [
    "پیامی با نام مدرسه رمز ورودت را می‌خواهد. چه می‌کنی؟",
    "از مسیر رسمی جداگانه بررسی می‌کنم",
    "رمز را می‌فرستم",
    "روی لینک پیام می‌زنم",
    "نام نمایشی برای اعتماد کافی نیست.",
  ],
];
const skills = [
  [3, 4],
  [0, 4, 5],
  [1, 2, 5],
  [0, 3, 5],
  [0, 3, 5],
  [3, 5],
  [1, 2],
  [0, 4, 5],
  [1, 6],
];
function read() {
  try {
    return JSON.parse(localStorage.getItem("cy1") || "{}");
  } catch {
    return {};
  }
}
const Print = () => (
  <button className="soft hide" onClick={() => print()}>
    <Printer /> چاپ یا PDF
  </button>
);
function Sea() {
  return (
    <svg className="sea" viewBox="0 0 480 250" aria-hidden="true">
      <circle cx="180" cy="127" r="104" fill="#ffffff0c" />
      <circle cx="180" cy="127" r="83" fill="#ffffff13" />
      <circle cx="180" cy="127" r="60" fill="#ffcc79" />
      <path
        fill="#21868b"
        d="M0 166L54 138 84 151 133 122 163 152 200 146 285 165 420 187H0"
      />
      <path fill="#0c5364" d="M0 158Q65 128 107 164T229 168T440 178V250H0" />
      <path fill="#fdedcc" d="M98 165l13-97h25l15 97Z" />
      <path
        fill="#ec7659"
        d="M108 87l31 10 3 21-37-11Zm-6 39 43 12 4 22-50-14Z"
      />
      <path
        stroke="#062f41"
        strokeWidth="5"
        fill="#ffd279"
        d="M110 66V43h27v23ZM101 68h46M104 43l19-16 20 16Z"
      />
      <path fill="#ffefb52a" d="M140 47L412 14 389 101 140 61Z" />
      <path d="M0 184Q90 126 186 181T480 174V250H0" fill="#083747" />
      <path d="M258 175h100l-20 19h-60Z" fill="#f98e69" />
      <path d="M301 170V96l-40 74Zm6 0h44l-44-55Z" fill="#f9f0d7" />
      <path d="M0 205Q50 186 136 208T337 203T480 210V250H0" fill="#138991" />
      <path d="M0 223Q82 208 172 230T480 221V250H0" fill="#36c8b7" />
      <path
        d="M239 67q10-4 17 6 6-14 20-13M285 42q8-2 12 5 5-10 14-9M49 105q7-3 14 4 4-9 13-7"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}
function Voice({ q }: { q: any }) {
  const rec = useRef<MediaRecorder | null>(null),
    [busy, B] = S(false),
    [url, U] = S(""),
    [note, N] = S("");
  function audioDB(act: string, blob?: Blob) {
    try {
      let req = indexedDB.open("cyVoice", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("v");
      req.onsuccess = () => {
        let db = req.result,
          t = db.transaction("v", "readwrite").objectStore("v");
        if (act === "get") {
          let r = t.get(q.id);
          r.onsuccess = () => {
            if (r.result) U(URL.createObjectURL(r.result));
          };
        } else if (blob) t.put(blob, q.id);
        else t.delete(q.id);
        db.close();
      };
      req.onerror = () => N("ذخیره صدا در این مرورگر در دسترس نیست.");
    } catch {
      N("ذخیره دائمی صدا پشتیبانی نمی‌شود.");
    }
  }
  E(() => {
    audioDB("get");
    return () => {
      let r = rec.current;
      if (r?.state === "recording") r.stop();
      r?.stream.getTracks().forEach((x) => x.stop());
      window.speechSynthesis?.cancel();
    };
  }, []);
  E(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  async function record() {
    if (busy) {
      rec.current?.stop();
      return;
    }
    try {
      let st = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!document.getElementById("voice" + q.id)) {
        st.getTracks().forEach((x) => x.stop());
        return;
      }
      let r = (rec.current = new MediaRecorder(st)),
        arr: Blob[] = [];
      r.ondataavailable = (e) => arr.push(e.data);
      r.onstop = () => {
        st.getTracks().forEach((x) => x.stop());
        let b = new Blob(arr, { type: r.mimeType });
        U(URL.createObjectURL(b));
        audioDB("save", b);
        B(false);
      };
      r.start();
      B(true);
      N("");
    } catch {
      N("اجازه میکروفون و پشتیبانی ضبط در مرورگر را بررسی کن.");
    }
  }
  return (
    <div id={"voice" + q.id} className="hide">
      <div className="row">
        <button
          className="soft"
          onClick={() => {
            let v = window.speechSynthesis
              ?.getVoices()
              .find((v) => v.lang.startsWith("fa"));
            if (!v) return N("صدای فارسی روی این دستگاه پیدا نشد.");
            let a = new SpeechSynthesisUtterance(q.q);
            a.voice = v;
            a.lang = v.lang;
            speechSynthesis.cancel();
            speechSynthesis.speak(a);
          }}
        >
          <Volume2 />
          خواندن
        </button>
        <button
          className="soft"
          data-recording={busy ? "yes" : "no"}
          onClick={record}
        >
          <Mic />
          {busy ? "توقف و ذخیره" : url ? "ضبط جایگزین" : "ضبط پاسخ"}
        </button>
        {url && (
          <>
            <audio controls src={url} />
            <button
              aria-label="حذف صدا"
              onClick={() => {
                audioDB("del");
                U("");
              }}
            >
              <Trash2 />
            </button>
          </>
        )}
      </div>
      <small>
        {note ||
          "صدا فقط روی همین مرورگر ذخیره می‌شود. برای حذف، دوباره همین پرسش را باز کن."}
      </small>
    </div>
  );
}
const festHome = "https://pazhoohesh-khamir.github.io/FEST8/";
function PackageLinks({ index }: { index: number }) {
  const item = fest[index];
  return (
    <div className="row hide">
      <a
        className="getzip"
        href={"data:application/zip;base64," + item.zip}
        download={item.name}
      >
        <Download />
        دریافت بسته {names[index]}
      </a>
      <a
        className="festlink"
        href={festHome + "downloads/" + item.name}
        target="_blank"
        rel="noopener noreferrer"
      >
        آخرین نسخه از FEST8 <ExternalLink />
      </a>
    </div>
  );
}
function App() {
  const [d, D] = S<any>(read),
    [page, P] = S("home"),
    [i, I] = S<number>(d.lastTrack ?? 1),
    [picked, Pick] = S(d.lastTrack !== undefined),
    [step, A] = S(0),
    [mode, M] = S(1),
    [tag, T] = S(""),
    [level, L] = S(""),
    [query, Q] = S(""),
    [num, H] = S(5),
    [list, J] = S<any[]>([]),
    [pos, K] = S(0),
    [show, Y] = S(false),
    [sec, Z] = S(0),
    [scores, R] = S<any[]>([]),
    [note, N] = S(""),
    [img, G] = S(0),
    [saved, W] = S(true);
  const put = (p: any) => D((x: any) => ({ ...x, ...p })),
    go = (p: string) => {
      P(p);
      window.scrollTo(0, 0);
    },
    choose = (j: number) => {
      I(j);
      Pick(true);
      put({ lastTrack: j });
      T("");
      L("");
      Q("");
    },
    track = tracks[i],
    pg = +track[1],
    marks = d.marks || {},
    answers = d.answers || {},
    likes: number[] = d.likes || [],
    tech: number[] = d.tech || [],
    grade = d.grade || 8,
    team = d.team || 1;
  E(() => {
    document.body.classList.toggle("dark", !!d.dark);
    try {
      localStorage.setItem("cy1", JSON.stringify(d));
    } catch {
      W(false);
    }
  }, [d]);
  E(() => {
    if (page !== "session" || show || mode === 0) return;
    let k = setInterval(() => Z((x) => x + 1), 1000);
    return () => clearInterval(k);
  }, [page, show, mode, pos]);
  const limit = mode === 3 ? 30 : mode === 2 ? 90 : 0;
  E(() => {
    if (limit && sec >= limit) {
      Y(true);
      document
        .getElementById("voice" + q?.id)
        ?.querySelector<HTMLButtonElement>("[data-recording=yes]")
        ?.click();
    }
  }, [sec, limit]);
  const match = (j: number) =>
    j === 0 ? team === 3 : j === 2 ? team === 2 : j === 8 ? team <= 2 : true;
  const rank = tracks
    .map((_, j) => {
      let a = skills[j],
        v = a.filter((k) => answers[k] === 1).length;
      return {
        j,
        value: Math.round(
          (likes.includes(j) ? 30 : 0) +
            (30 * v) / a.length +
            (tech.includes(j) ? 10 : 0) +
            (match(j) ? 10 : 0) +
            (d.phone && ![0, 8].includes(j) ? 0 : 10) +
            Math.min(10, +(d.time || 3) * 2),
        ),
      };
    })
    .filter(({ j }) => (grade < 7 ? j === 1 : grade > 9 ? j > 1 : true))
    .sort((a, b) => b.value - a.value);
  const rubric = [
    "تولید محتوا، نظم و مستندسازی",
    "اجرای بازی، منطق و خلاقیت",
    "صحت خروجی، کدنویسی و دفاع",
    "کاربرد، پیاده‌سازی و اجرای نرم‌افزار",
    "کاربرد و عملکرد اپلیکیشن",
    "پیاده‌سازی و تجربه کاربر",
    "روش علمی و ارزیابی مدل",
    "طراحی، اجرا و اصالت بازی",
    "منطق حل و توضیح مسیر",
  ][i];
  const filtered = bank[i].filter(
    (q) =>
      (!level || q.level === +level) &&
      (!tag || tag === q.tag) &&
      (!query ||
        [q.q, q.tag, q.goal, F(q.id), q.id].join(" ").includes(query)) &&
      (mode !== 5 || marks[q.id]?.rate < 2),
  );
  function start(single?: any) {
    let seen = new Set(),
      a = shuffle(filtered),
      b = a.filter((q) => !seen.has(q.task) && seen.add(q.task));
    let chosen = single
      ? [single]
      : [...b, ...a.filter((q) => !b.includes(q))].slice(
          0,
          mode === 3 ? 10 : num,
        );
    if (!chosen.length) return;
    J(chosen);
    K(0);
    Z(0);
    N("");
    R([]);
    Y(mode === 0);
    go(mode === 4 ? "teacher" : "session");
  }
  const q = list[pos],
    toggle = (key: string, j: number) => {
      let a = d[key] || [];
      put({ [key]: a.includes(j) ? a.filter((x) => x !== j) : [...a, j] });
    };
  function rate(r: number) {
    let entry = {
        id: q.id,
        rate: r,
        sec,
        mode,
        i,
        date: new Date().toLocaleDateString("fa-IR"),
      },
      a = [...scores, entry];
    R(a);
    let p: any = {
      marks: { ...marks, [q.id]: entry },
      total: (d.total || 0) + 1,
    };
    if (pos + 1 === list.length) {
      p.history = [
        { i, mode, date: entry.date, a },
        ...(d.history || []),
      ].slice(0, 40);
      go("result");
    } else {
      K(pos + 1);
      Y(mode === 0);
      Z(0);
      N("");
      window.scrollTo(0, 0);
    }
    put(p);
  }
  const percent = (a: any[]) =>
      a.length
        ? F(Math.round((a.reduce((s, x) => s + x.rate, 0) * 50) / a.length)) +
          "٪"
        : "—",
    cnt = Object.keys(marks).length;
  const selectTrack = (
    <label>
      گرایش
      <select value={i} onChange={(e) => choose(+e.target.value)}>
        {tracks.map((t, j) => (
          <option key={j} value={j}>
            {t[0]}
          </option>
        ))}
      </select>
    </label>
  );
  const guide = (o: any) => (
    <section className="hint">
      <small>
        محور پیشنهادی تمرین • {rubric} • فرم صفحه{" "}
        {F(pg + ([2, 8].includes(i) ? 1 : 2))}
      </small>
      <br />
      <b>نمونه پاسخ • {o.goal}</b>
      <p>{o.answer}</p>
      <b>دام رایج</b> — {o.mistake}
      <p>
        <b>پرسش تکمیلی</b> — {o.follow}
      </p>
      <small>پاسخت را با شاهدی از کار خودت کامل کن. {o.evidence}</small>
    </section>
  );
  const nav = [
    ["home", "خانه", House],
    ["path", "مسیر من", Compass],
    ["fest", "مستندات", FolderOpen],
    ["setup", "دفاع من", Mic],
    ["guide", "راهنما", BookOpen],
    ["stats", "کارنامه", ChartColumn],
  ] as const;
  const docs = (pages: number[]) =>
    pages.map((n) => (
      <button key={n} className="soft" onClick={() => G(n)}>
        صفحه {F(n)}
      </button>
    ));
  return (
    <>
      <header>
        <nav>
          <button className="logo" onClick={() => go("home")}>
            <CodeXml />
            کُدیار
          </button>
          <div className="nav">
            {nav.map(([p, title, Icon]) => (
              <button
                key={p}
                className={p === page ? "active" : ""}
                onClick={() => {
                  if (p === "path") A(0);
                  go(p);
                }}
              >
                <Icon />
                {title}
              </button>
            ))}
          </div>
          <button
            className="soft"
            aria-label="تغییر پوسته"
            onClick={() => put({ dark: !d.dark })}
          >
            {d.dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
      <main>
        {!saved && <p>مرورگر ذخیره ماندگار را مسدود کرده است.</p>}
        {page === "home" && (
          <>
            <div className="hero">
              <Sea />
              <div>
                <span className="label">قطب کدنویسی و هوش مصنوعی هرمزگان</span>
                <h1>
                  از انتخاب گرایش
                  <br />
                  تا <em>دفاع علمی</em>
                </h1>
                <p>
                  گرایشت را انتخاب کن، مستنداتت را آماده کن و برای دفاع تمرین
                  کن.
                </p>
              </div>
            </div>
            <div className="grid features">
              {(
                [
                  [
                    Compass,
                    "مسیر من",
                    "با ۷ چالش کوتاه، گرایش‌های مناسب خودت را بشناس.",
                    "شروع گرایش‌یابی",
                    "path",
                  ],
                  [
                    FolderOpen,
                    "مستندات من",
                    "بسته خام FEST8 را بگیر و پیش از ارسال، فایل‌های پروژه‌ات را بررسی کن.",
                    "انتخاب بسته",
                    "fest",
                  ],
                  [
                    Mic,
                    "دفاع من",
                    "به پرسش‌های داور پاسخ بده و برای جلسه دفاع آماده شو.",
                    "شروع تمرین دفاع",
                    "setup",
                  ],
                ] as const
              ).map(([Icon, title, desc, action, target]) => (
                <article key={target} className={"feature " + target}>
                  <Icon />
                  <h2>{title}</h2>
                  <p>{desc}</p>
                  <button
                    onClick={() => {
                      A(0);
                      go(target);
                    }}
                  >
                    {action}
                    <ArrowLeft />
                  </button>
                </article>
              ))}
            </div>
            <article className="row spread">
              <b>۹ گرایش · ۱٬۰۰۰ پرسش · ۶ حالت تمرین</b>
              <button className="soft" onClick={() => go("stats")}>
                <ChartColumn />
                {F(cnt)} پرسش ارزیابی‌شده
              </button>
            </article>
          </>
        )}
        {page === "fest" && (
          <article>
            <div className="row spread">
              <h2>مستندات من</h2>
              <a
                href={festHome}
                className="festlink"
                target="_blank"
                rel="noopener noreferrer"
              >
                ورود به FEST8 <ExternalLink />
              </a>
            </div>
            <label>
              گرایش مسابقه
              <select
                value={picked ? i : ""}
                onChange={(e) => choose(+e.target.value)}
              >
                <option disabled value="">
                  گرایشت را انتخاب کن
                </option>
                {tracks.map((t, j) => (
                  <option value={j} key={j}>
                    {t[0]}
                  </option>
                ))}
              </select>
            </label>
            {picked && (
              <>
                <PackageLinks index={i} />
                <small>
                  بسته همراه کُدیار بدون اینترنت هم قابل دریافت است. برای نسخه
                  به‌روز به اینترنت نیاز داری.
                </small>
              </>
            )}
            <section className="hint">
              <h3>چطور مستنداتم را بررسی کنم؟</h3>
              <ol>
                <li>بسته گرایشت را دانلود کن و از حالت فشرده خارج کن.</li>
                <li>فایل‌هایت را در بخش‌های مربوط در «پوشه اثر» قرار بده.</li>
                <li>
                  فایل «بررسی مستندات پروژه.html» را باز کن و طبق راهنما پوشه
                  اثر را انتخاب کن.
                </li>
              </ol>
            </section>
            {picked && (
              <>
                <details key={i}>
                  <summary>داخل بسته {names[i]} چه پوشه‌هایی هست؟</summary>
                  <ul>
                    {fest[i].folders.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </details>
                <p>
                  برای اطمینان از الزامات نهایی، شیوه‌نامه گرایشت را هم بخوان.
                </p>
                <div className="row">
                  <button onClick={() => go("guide")} className="soft">
                    <BookOpen />
                    نقشه راه و شیوه‌نامه
                  </button>
                  <button
                    onClick={() => {
                      M(1);
                      go("setup");
                    }}
                  >
                    تمرین دفاع
                    <Mic />
                  </button>
                </div>
              </>
            )}
          </article>
        )}
        {page === "path" && (
          <article>
            <div className="row spread">
              <h2>مسیر من</h2>
              <span>گام {F(step + 1)} از ۹</span>
            </div>
            <progress max="9" value={step + 1} />
            {step === 0 ? (
              <>
                <h3>از شرایطت بگو</h3>
                <div className="grid">
                  {[
                    [
                      "پایه تحصیلی",
                      "grade",
                      grade,
                      [4, 5, 6, 7, 8, 9, 10, 11, 12],
                    ],
                    ["تعداد اعضا با خودت", "team", team, [1, 2, 3]],
                    [
                      "زمان هفتگی به ساعت",
                      "time",
                      d.time || 3,
                      [1, 2, 3, 4, 5, 7, 10],
                    ],
                  ].map(([title, k, v, opts]: any) => (
                    <label key={k}>
                      {title}
                      <select
                        value={v}
                        onChange={(e) => put({ [k]: +e.target.value })}
                      >
                        {opts.map((x) => (
                          <option key={x} value={x}>
                            {F(x)}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                  <label>
                    ابزار در دسترس
                    <select
                      value={+!!d.phone}
                      onChange={(e) => put({ phone: !!+e.target.value })}
                    >
                      <option value="0">رایانه یا لپ‌تاپ</option>
                      <option value="1">فقط گوشی</option>
                    </select>
                  </label>
                </div>
                {[
                  "به چه فعالیت‌هایی علاقه داری؟",
                  "در کدام زمینه‌ها تجربه داری؟ اگر تازه‌کاری خالی بگذار.",
                ].map((h, k) => (
                  <div key={h}>
                    <h3>{h}</h3>
                    <div className="row">
                      {tracks.map((t, j) => (
                        <button
                          key={j}
                          className={
                            (k ? tech : likes).includes(j) ? "" : "soft"
                          }
                          onClick={() => toggle(k ? "tech" : "likes", j)}
                        >
                          {k ? names[j] : t[3]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            ) : step < 8 ? (
              <div key={step}>
                <h2>{challenges[step - 1][0]}</h2>
                {[
                  [1, 2, 3],
                  [2, 1, 3],
                  [3, 2, 1],
                ][step % 3].map((x) => (
                  <button
                    key={x}
                    className={answers[step - 1] === x ? "wide" : "soft wide"}
                    onClick={() =>
                      put({ answers: { ...answers, [step - 1]: x } })
                    }
                  >
                    {challenges[step - 1][x]}
                  </button>
                ))}
                {answers[step - 1] && (
                  <p>
                    {answers[step - 1] === 1 ? "درست است. " : "دوباره فکر کن. "}
                    {challenges[step - 1][4]}
                  </p>
                )}
              </div>
            ) : (
              <>
                <h2>پیشنهادها برای پایه {F(grade)}</h2>
                <p>
                  حل درست{" "}
                  {F(Object.values(answers).filter((x) => x === 1).length)} از ۷
                  چالش پس از تمرین. این پیشنهاد آموزشی است و اعتبار روان‌سنجی
                  ندارد.
                </p>
                <details>
                  <summary>درصدها چطور حساب شدند؟</summary>علاقه ۳۰، چالش‌های
                  مرتبط ۳۰، تجربه، تناسب تیم، ابزار و زمان هرکدام تا ۱۰ امتیاز.
                  زمان هر ساعت ۲ امتیاز دارد. گوشی تنها برای آمادگی انجمن و دفاع
                  امتیاز کامل ابزار می‌گیرد. فهرست با پایه محدود می‌شود. شرایط
                  تیم را جدا بررسی کن.
                </details>
                {rank.map(({ j, value }) => (
                  <section className="hint" key={j}>
                    <div className="row spread">
                      <b>{tracks[j][0]}</b>
                      <b>{F(value)}٪</b>
                    </div>
                    <progress max="100" value={value} />
                    <p>
                      {tracks[j][2]}{" "}
                      {match(j) ? "" : " • ترکیب فعلی تیم مجاز نیست"}
                    </p>
                    <button
                      onClick={() => {
                        choose(j);
                        go("guide");
                      }}
                    >
                      نقشه راه
                      <ArrowLeft />
                    </button>
                  </section>
                ))}
                <Print />
              </>
            )}
            <div className="row hide">
              {step > 0 && (
                <button className="soft" onClick={() => A(step - 1)}>
                  قبلی
                </button>
              )}
              {step < 8 && (
                <button
                  disabled={step > 0 && !answers[step - 1]}
                  onClick={() => {
                    A(step + 1);
                    scrollTo(0, 0);
                  }}
                >
                  {step === 7 ? "دیدن پیشنهادها" : "ادامه"}
                  <ArrowLeft />
                </button>
              )}
              {step === 8 && (
                <button
                  onClick={() => {
                    put({ answers: {}, tech: [], likes: [] });
                    A(0);
                  }}
                >
                  آزمون تازه
                </button>
              )}
            </div>
          </article>
        )}
        {page === "guide" && (
          <article>
            <div className="row spread">
              <h2>نقشه راه چهار هفته‌ای</h2>
              <Print />
            </div>
            {selectTrack}
            <h3>{track[2]}</h3>
            <p>
              برای تیم‌های دانش‌آموزی، هم‌منطقه، هم‌دوره و هم‌جنس بودن اعضا را
              طبق شرایط گرایش بررسی کنید.
            </p>
            <p>
              {track[4]} • {track[5]}
            </p>
            <small>
              برنامه پیشنهادی کُدیار • ضوابط کامل را در تصویر پیوست بخوان.
            </small>
            {track.slice(6).map((w, j) => (
              <label className="hint" key={j}>
                <input
                  type="checkbox"
                  checked={!!d["w" + i + j]}
                  onChange={(e) => put({ ["w" + i + j]: e.target.checked })}
                />{" "}
                هفته {F(j + 1)} — {w}
              </label>
            ))}
            <section className="hint hide">
              <b>مستندات من • FEST8</b>
              <PackageLinks index={i} />
              <button
                className="soft"
                onClick={() => {
                  choose(i);
                  go("fest");
                }}
              >
                راهنمای بررسی مستندات
                <ArrowLeft />
              </button>
            </section>
            <h3>شیوه‌نامه • پیوست {F(i + 1)}</h3>
            <p>
              شرایط اختصاصی، مستندات و نمون‌برگ داوری به ترتیب صفحات فایل پیوست
            </p>
            <div className="row">
              {docs(i === 2 || i === 8 ? [pg, pg + 1] : [pg, pg + 1, pg + 2])}
            </div>
            <details>
              <summary>شرایط عمومی و شناسنامه اثر</summary>
              <div className="row">{docs([2, 3, 4, 5, 6])}</div>
            </details>
            <div className="row">
              <button
                onClick={() => {
                  M(1);
                  go("setup");
                }}
              >
                تمرین دفاع
                <Mic />
              </button>
              {Object.keys(answers).length === 7 && (
                <button
                  className="soft"
                  onClick={() => {
                    A(8);
                    go("path");
                  }}
                >
                  بازگشت به پیشنهادها
                </button>
              )}
            </div>
          </article>
        )}
        {img > 0 && (
          <div className="overlay" onClick={() => G(0)}>
            <button>بستن تصویر ×</button>
            <img
              loading="eager"
              onClick={(e) => e.stopPropagation()}
              alt={"صفحه " + img}
              src={window["guidePages"]?.[img] || "./" + img + ".webp"}
            />
          </div>
        )}
        {page === "setup" && (
          <article>
            <div className="row spread">
              <h2>دفاع من</h2>
              <button className="soft" onClick={() => go("guide")}>
                شرایط و داوری
              </button>
            </div>
            {selectTrack}
            <p>
              {track[2]} • {F(bank[i].length)} سؤال
            </p>
            <div className="row">
              {modes.map((x, j) => (
                <button
                  className={j === mode ? "" : "soft"}
                  key={j}
                  onClick={() => M(j)}
                >
                  {x}
                </button>
              ))}
            </div>
            <p>
              {
                [
                  "پاسخ همراه سؤال دیده می‌شود.",
                  "اول توضیح بده، سپس پاسخ نمونه را ببین.",
                  "برای هر سؤال ۹۰ ثانیه فرصت داری.",
                  "برای هر سؤال ۳۰ ثانیه فرصت داری. حداکثر ۱۰ سؤال مطابق فیلترها انتخاب می‌شود.",
                  "برگه پرسش بساز و در صورت نیاز پاسخ‌نامه را به چاپ اضافه کن.",
                  "سؤال‌هایی که هنوز به آن‌ها مسلط نیستی دوباره نمایش داده می‌شوند.",
                ][mode]
              }
            </p>
            <div className="grid">
              <label>
                فناوری یا موضوع
                <select value={tag} onChange={(e) => T(e.target.value)}>
                  <option value="">همه موضوع‌ها</option>
                  {Array.from(new Set(bank[i].map((o) => o.tag))).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                سطح
                <select value={level} onChange={(e) => L(e.target.value)}>
                  <option value="">همه سطوح</option>
                  {levels.map((x, j) => (
                    <option value={j} key={j}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
              {mode !== 3 && (
                <label>
                  تعداد سؤال
                  <select value={num} onChange={(e) => H(+e.target.value)}>
                    {[1, 3, 5, 10, 15, 20, 50, 150].map((n) => (
                      <option key={n} value={n}>
                        {n === 150 ? "همه" : F(n)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                جست‌وجو در بانک
                <input
                  type="search"
                  placeholder="واژه یا شماره سؤال"
                  value={query}
                  onChange={(e) => Q(e.target.value)}
                />
              </label>
            </div>
            <div className="row">
              <button disabled={!filtered.length} onClick={() => start()}>
                {mode === 4 ? "ساخت برگه" : "شروع جلسه"} •{" "}
                {F(Math.min(filtered.length, mode === 3 ? 10 : num))} سؤال
                <ArrowLeft />
              </button>
              <button className="soft" onClick={() => choose(i)}>
                پاک کردن فیلترها
              </button>
            </div>
            {!filtered.length ? (
              <p>
                {mode === 5
                  ? "در این بخش ضعفی ثبت نشده است."
                  : "موردی پیدا نشد."}
              </p>
            ) : (
              <details>
                <summary>مرور و انتخاب از {F(filtered.length)} سؤال</summary>
                {filtered.map((o) => (
                  <button
                    key={o.id}
                    className="soft wide"
                    onClick={() => start(o)}
                  >
                    {F(o.id)} • {o.q}
                  </button>
                ))}
              </details>
            )}
          </article>
        )}
        {page === "session" && q && (
          <article>
            <div className="row spread">
              <b>
                {names[i]} • {F(pos + 1)} از {F(list.length)}
              </b>
              <b>
                {F(limit ? Math.max(0, limit - sec) : sec)} ثانیه{" "}
                {limit ? "مانده" : ""}
              </b>
            </div>
            <progress max={list.length} value={pos + 1} />
            <p>
              داور {judges[q.judge]} • {levels[q.level]} • {q.tag} • پرسش{" "}
              {F(q.id)}
            </p>
            <h2>{q.q}</h2>
            <Voice key={q.id} q={q} />
            <textarea
              placeholder="یادداشت شخصی برای همین پرسش…"
              value={note}
              onChange={(e) => N(e.target.value)}
            />
            {show ? (
              <>
                {!!limit && sec >= limit && <b>زمان پاسخ تمام شد.</b>}
                {guide(q)}
                <h3>پاسخت را چطور ارزیابی می‌کنی؟</h3>
                <small>
                  اگر علت و شاهد را مستقل توضیح دادی «مسلطم» را انتخاب کن. با
                  ثبت، به گام بعد می‌روی.
                </small>
                <div className="row">
                  {["نیاز به تمرین", "تا حدی", "مسلطم"].map((x, j) => (
                    <button
                      key={x}
                      className={j === 2 ? "" : "soft"}
                      onClick={() => rate(j)}
                    >
                      {x}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <button onClick={() => Y(true)}>دیدن نمونه پاسخ</button>
            )}
          </article>
        )}
        {page === "teacher" && (
          <article>
            <h2>برگه تمرین دفاع • {names[i]}</h2>
            <div className="row hide">
              <Print />
              <button onClick={() => Y(!show)}>
                {show ? "حذف پاسخ‌نامه" : "افزودن پاسخ‌نامه"}
              </button>
              <button className="soft" onClick={() => go("setup")}>
                تنظیمات
              </button>
            </div>
            {list.map((o, j) => (
              <section key={j}>
                <h3>
                  {F(j + 1)}. {o.q}
                </h3>
                <p>{o.follow}</p>
                {show && guide(o)}
              </section>
            ))}
          </article>
        )}
        {(page === "stats" || page === "result") && (
          <article>
            <div className="row spread">
              <h2>{page === "stats" ? "کارنامه من" : "گزارش جلسه"}</h2>
              <Print />
            </div>
            <p>
              خودارزیابی شفاهی • نیاز به تمرین صفر، تا حدی نصف و تسلط کامل یک
              امتیاز دارد. نمره رسمی داوری نیست.
            </p>
            {page === "stats" && (
              <>
                <b>پوشش بانک • {F(cnt)} از ۱٬۰۰۰</b>
                <progress value={cnt} max="1000" />
                <div className="row">
                  {[
                    cnt > 0 && "اولین تمرین",
                    cnt >= 50 && "۵۰ پرسش",
                    Object.values(marks).filter((x: any) => x.rate === 2)
                      .length >= 20 && "تسلط بر ۲۰ پرسش",
                    d.history?.some(
                      (h) => h.mode === 2 && h.a.every((e) => e.sec < 90),
                    ) && "مدیریت زمان",
                  ]
                    .filter(Boolean)
                    .map((x) => (
                      <b className="soft badge" key={x}>
                        ★ {x}
                      </b>
                    ))}
                </div>
                {names.map((n, j) => {
                  let a = Object.values(marks).filter((x: any) => x.i === j);
                  return (
                    <div className="row spread stat" key={n}>
                      <b>{n}</b>
                      <span>
                        {F(a.length)} پاسخ • {percent(a)}
                      </span>
                      <button
                        className="soft hide"
                        onClick={() => {
                          choose(j);
                          M(5);
                          go("setup");
                        }}
                      >
                        مرور ضعف‌ها
                      </button>
                    </div>
                  );
                })}
                <h3>جلسه‌های اخیر</h3>
                {(d.history || []).map((h, j) => (
                  <p key={j}>
                    {h.date} • {names[h.i]} • {modes[h.mode]} • {F(h.a.length)}{" "}
                    پرسش • {percent(h.a)}
                  </p>
                ))}
                <button
                  className="hide soft"
                  onClick={() => {
                    if (confirm("تمام پیشرفت و صداهای محلی پاک شوند؟")) {
                      D({});
                      indexedDB.deleteDatabase("cyVoice");
                      go("home");
                    }
                  }}
                >
                  حذف داده‌های محلی
                </button>
              </>
            )}
            {page === "result" && (
              <>
                <h2>
                  {names[i]} • {percent(scores)}
                </h2>
                {judges.map((j, k) => (
                  <p key={j}>
                    داور {j} —{" "}
                    {percent(scores.filter((x) => all[x.id - 1].judge === k))}
                  </p>
                ))}
                {scores.map((x) => (
                  <details key={x.id}>
                    <summary>
                      {all[x.id - 1].tag} • {F(x.sec)} ثانیه •{" "}
                      {["تمرین", "نسبی", "مسلط"][x.rate]}
                    </summary>
                    {all[x.id - 1].q}
                    {guide(all[x.id - 1])}
                  </details>
                ))}
                <div className="row hide">
                  <button onClick={() => go("setup")}>جلسه تازه</button>
                  <button
                    className="soft"
                    onClick={() => {
                      M(5);
                      choose(i);
                      go("setup");
                    }}
                  >
                    مرور ضعف‌ها
                  </button>
                </div>
              </>
            )}
          </article>
        )}
        <footer>
          کُدیار • قطب استانی کدنویسی و هوش مصنوعی هرمزگان
          <br />
          پرسش‌ها تألیفی و تمرینی‌اند. اطلاعات پیشرفت روی این مرورگر می‌ماند.
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if (
  import.meta.env.PROD &&
  (location.protocol === "https:" || location.hostname === "localhost") &&
  "serviceWorker" in navigator
)
  navigator.serviceWorker.register("./sw.js");
