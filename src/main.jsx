import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import darkLogo from './assets/dark-mode.png';
import lightLogo from './assets/light-mode.png';
import './style.css';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';
const WHATSAPP_LINK = import.meta.env.VITE_WHATSAPP_LINK?.trim() || '';

const supabase = SUPABASE_URL && SUPABASE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

function useSitePreferences() {
  const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = theme;
    localStorage.setItem('lang', language);
    localStorage.setItem('theme', theme);

    document.querySelectorAll('[data-ar]').forEach((element) => {
      if (!element.dataset.en) element.dataset.en = element.textContent;
      element.textContent = language === 'ar' ? element.dataset.ar : element.dataset.en;
    });
  }, [language, theme]);

  return { language, setLanguage, theme, setTheme };
}

function CircuitBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lines = [];
    let frame;
    let width = 0;
    let height = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      lines = Array.from({ length: Math.min(36, Math.floor(width / 30)) }, (_, index) => {
        const left = index % 2;
        const y = Math.random() * height;
        const direction = left ? 1 : -1;
        const x = left ? 0 : width;
        const distance = 40 + Math.random() * width * 0.16;
        const bend = (Math.random() - 0.5) * 140;
        return { points: [[x, y], [x + direction * distance, y], [x + direction * (distance + Math.abs(bend)), y + bend], [x + direction * (distance + Math.abs(bend) + 60), y + bend]], progress: Math.random() };
      });
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      lines.forEach((line) => {
        context.strokeStyle = '#1b9cf055';
        context.beginPath();
        line.points.forEach((point, index) => index ? context.lineTo(...point) : context.moveTo(...point));
        context.stroke();
        line.progress = (line.progress + 0.004) % 1;
        const segment = Math.floor(line.progress * 3);
        const fraction = line.progress * 3 - segment;
        const [start, end] = [line.points[segment], line.points[segment + 1]];
        context.fillStyle = '#00d4f5';
        context.shadowColor = '#00d4f5';
        context.shadowBlur = 12;
        context.beginPath();
        context.arc(start[0] + (end[0] - start[0]) * fraction, start[1] + (end[1] - start[1]) * fraction, 2.5, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      });
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    build();
    draw();
    const onResize = () => { build(); if (reduceMotion) draw(); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas id="circuit" ref={canvasRef} aria-hidden="true" />;
}

function Navigation({ language, setLanguage, theme, setTheme }) {
  return (
    <>
      <div id="bar" />
      <nav aria-label="Main navigation">
        <b dir="ltr">Compilexa</b>
        <div className="links">
          <a data-ar="عنّا" href="#about">About</a>
          <a data-ar="الكورسات" href="#courses">Courses</a>
          <a data-ar="العروض" href="#offers">Offers</a>
          <a data-ar="أسئلة" href="#faq">FAQ</a>
        </div>
        <button id="lang" type="button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} aria-label="Change language">{language === 'en' ? 'العربية' : 'English'}</button>
        <button id="theme" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">◐</button>
      </nav>
    </>
  );
}

function Hero() {
  return (
    <>
      <header>
        <CircuitBackground />
        <div className="plate">
          <img className="on-dark" src={darkLogo} alt="Compilexa logo" />
          <img className="on-light" src={lightLogo} alt="Compilexa logo" />
        </div>
        <h1 dir="ltr"><span>Think.</span> <span>Solve.</span> <span>Create.</span></h1>
        <p dir="ltr">Computer Science • Engineering • Mathematics • Technology</p>
        <p data-ar="نمنح المتعلمين المعرفة والمهارة والعقلية اللي تخليهم يفهموا ويحلوا ويبتكروا.">Empowering learners with the knowledge, skills, and mindset to understand, solve, and innovate.</p>
        <a data-ar="احجز مكاني" href="#join" className="cta">Reserve my seat</a>
      </header>
      <div className="marquee" dir="ltr" aria-hidden="true"><div>{['C++', 'Python', 'Data Structures', 'Algorithms', 'Calculus', 'Linear Algebra', 'OOP', 'AI', 'C++', 'Python', 'Data Structures', 'Algorithms', 'Calculus', 'Linear Algebra', 'OOP', 'AI'].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div></div>
    </>
  );
}

const courseCards = [
  ['Computing & Programming', 'حاسبات وبرمجة', 'Computer science and engineering students, any university.', 'لطلبة الحاسبات وهندسة وعلوم، أي جامعة.'],
  ['Mathematics', 'الرياضيات', 'Every math course, for any faculty.', 'كل مواد الماث لأي كلية.'],
  ['Programming Foundations', 'أساسيات البرمجة', 'For all ages.', 'لكل الأعمار.'],
  ['Programming & AI (ICT)', 'البرمجة والذكاء الاصطناعي', 'Arabic and language schools.', 'عربي ولغات.'],
  ['Professional Diplomas', 'دبلومات احترافية', 'Frontend, Backend, Full Stack, Data Analytics. Coming soon.', 'فرونت وباك وفول ستاك وتحليل بيانات. قريباً.'],
];
const offerCards = [
  ['Founding price', 'سعر التأسيس', 'For the first 30 bookings.', 'لأول 30 حجز.'],
  ['Free first lecture', 'أول محاضرة مجانية', 'Try before you decide.', 'جرّب قبل ما تقرر.'],
  ['Bring a friend', 'انت وصاحبك', 'A discount when you register together.', 'خصم لما تسجلوا سوا.'],
  ['Free revision', 'مراجعة مجانية', 'Before the midterm.', 'قبل الميدترم.'],
];
const steps = [
  ['1. Register', '١. سجّل', 'Fill in the form and pick your subjects.', 'املأ الفورم واختار موادك.'],
  ['2. Join the group', '٢. ادخل الجروب', 'Get the schedule and payment details.', 'هتعرف المواعيد وتفاصيل الدفع.'],
  ['3. Start learning', '٣. ابدأ', 'Recorded sessions, summaries and weekly Q&A.', 'سيشنز متسجلة وملخصات وأسئلة أسبوعية.'],
];

function Cards({ items }) {
  return <div className="grid">{items.map(([title, arabicTitle, description, arabicDescription]) => <article className="card rv" key={title}><h3 data-ar={arabicTitle}>{title}</h3><p data-ar={arabicDescription}>{description}</p></article>)}</div>;
}

function FormFields({ instructor = false }) {
  return (
    <>
      <label><span data-ar="الاسم">Full name</span><input name="name" type="text" required /></label>
      <label><span data-ar="رقم الواتساب">WhatsApp number</span><input name="phone" type="tel" required pattern="01[0125][0-9]{8}" dir="ltr" /></label>
      <label><span data-ar="الإيميل">Email</span><input name="email" type="email" required dir="ltr" /></label>
      {instructor ? <>
        <label><span data-ar="المواد اللي تقدر تشرحها">Subjects you can teach</span><input name="subject" type="text" required /></label>
        <label><span data-ar="لينك فيديو شرح 10 دقايق">Link to a 10-minute teaching video</span><input name="video" type="url" required dir="ltr" /></label>
      </> : <>
        <label><span data-ar="الجامعة والكلية والفرقة">University, faculty and year</span><input name="college" type="text" required /></label>
        <label><span data-ar="المواد اللي عايزها">Subjects you want</span><input name="subject" type="text" required /></label>
        <label><span data-ar="الحضور">Attendance</span><select name="mode"><option data-ar="أونلاين" value="Online">Online</option><option data-ar="أوفلاين" value="Offline">Offline</option></select></label>
      </>}
    </>
  );
}

function RequestForm({ type, notify }) {
  const [isSending, setIsSending] = useState(false);
  const instructor = type === 'instructor';

  const submit = async (event) => {
    event.preventDefault();
    if (!supabase) {
      notify(
        'error',
        document.documentElement.lang === 'ar'
          ? 'إعدادات الاتصال بقاعدة البيانات غير مكتملة. راجعي ملف الإعدادات.'
          : 'Database connection is not configured. Please check your environment settings.'
      );
      return;
    }

    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form).entries());
    setIsSending(true);
    notify('loading', document.documentElement.lang === 'ar' ? 'جاري إرسال طلبك…' : 'Sending your request…');

    try {
      const { error } = await supabase.from('requests').insert({ type, data: formData });
      if (error) throw error;

      form.reset();
      notify(
        'success',
        document.documentElement.lang === 'ar'
          ? (instructor ? 'تم إرسال طلب التقديم بنجاح! هنراجع بياناتك ونتواصل معاك قريب.' : 'تم تسجيل طلبك بنجاح! هنتواصل معاك قريب.')
          : (instructor ? 'Your instructor application was submitted successfully. We will contact you soon.' : 'Your registration was submitted successfully. We will contact you soon.')
      );
    } catch (error) {
      console.error('Supabase submission error:', error);
      notify(
        'error',
        document.documentElement.lang === 'ar'
          ? 'محصلش إرسال للطلب. اتأكدي من الاتصال وحاولي مرة تانية.'
          : 'We could not submit your request. Please check your connection and try again.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form data-type={type} className="rv" onSubmit={submit}>
      <FormFields instructor={instructor} />
      <button type="submit" disabled={isSending}>
        {isSending
          ? (document.documentElement.lang === 'ar' ? 'جاري الإرسال…' : 'Sending…')
          : (instructor ? 'Send application' : 'Reserve my seat')}
      </button>
      {!instructor && <small data-ar="بنستخدم بياناتك للتواصل معاك بس.">We only use your details to contact you.</small>}
    </form>
  );
}

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const icons = { success: '✓', error: '!', loading: '↻' };
  return (
    <div className={`toast toast-${toast.type}`} role="status" aria-live="polite" dir={document.documentElement.dir}>
      <span className="toast-icon" aria-hidden="true">{icons[toast.type] || '•'}</span>
      <span className="toast-message">{toast.message}</span>
      {toast.type !== 'loading' && <button className="toast-close" type="button" onClick={onClose} aria-label="Close notification">×</button>}
    </div>
  );
}

function MainContent({ notify }) {
  return (
    <main>
      <section id="about"><div className="w"><h2 data-ar="عن Compilexa" className="rv">About Compilexa</h2><p data-ar="إحنا مش بس بنعلّم برمجة. إحنا بنبني التفكير التحليلي وحل المشكلات والثقة إنك تشكّل مستقبل التكنولوجيا." className="lead rv">We don't just teach programming. We develop analytical thinking, problem-solving skills, and the confidence to shape the future of technology.</p></div></section>
      <section id="courses"><div className="w"><h2 data-ar="الكورسات" className="rv">Courses</h2><Cards items={courseCards} /><div className="grid price"><article className="card rv"><h3 data-ar="400 جنيه">400 EGP</h3><p data-ar="سيشن أونلاين للطالب، ساعة ونص.">Online session, per student, 1.5 hours.</p></article><article className="card rv"><h3 data-ar="600 جنيه">600 EGP</h3><p data-ar="سيشن أوفلاين للطالب، من ساعة ونص لساعتين.">Offline session, per student, 1.5 to 2 hours.</p></article></div></div></section>
      <section id="offers"><div className="w"><h2 data-ar="عروض الانطلاق" className="rv">Launch offers</h2><Cards items={offerCards} /></div></section>
      <section id="how"><div className="w"><h2 data-ar="إزاي بنشتغل" className="rv">How it works</h2><Cards items={steps} /></div></section>
      <section id="reviews"><div className="w"><h2 data-ar="الفيديو التجريبي والآراء" className="rv">Demo and reviews</h2><p data-ar="الفيديو التجريبي قريباً. وآراء الطلبة هتظهر بعد أول دفعة." className="rv">Our demo session is coming soon. Student reviews will appear after our first group.</p></div></section>
      <section id="faq"><div className="w"><h2 data-ar="أسئلة شائعة" className="rv">Questions</h2><details className="rv"><summary data-ar="السيشنز بتتسجل؟">Are sessions recorded?</summary><p data-ar="أيوه، ومعاها ملخص لكل محاضرة.">Yes, with a summary for each lecture.</p></details><details className="rv"><summary data-ar="ده بديل لمحاضرات الكلية؟">Does this replace college lectures?</summary><p data-ar="لا، ده دعم مكمل والحضور أساسي.">No. It supports them, and attendance still matters.</p></details><details className="rv"><summary data-ar="أدفع إمتى؟">When do I pay?</summary><p data-ar="الحجز من غير دفع، وتفاصيل الدفع والاسترجاع بتوصلك الأول.">Booking is free. You get payment and refund details first.</p></details></div></section>
      <section id="join"><div className="w"><h2 data-ar="انضم لينا" className="rv">Join us</h2><RequestForm type="student" notify={notify} /></div></section>
      <section id="teach"><div className="w"><h2 data-ar="اشتغل معانا" className="rv">Teach with us</h2><details className="rv"><summary data-ar="قدّم كانستراكتور">Apply as an instructor</summary><RequestForm type="instructor" notify={notify} /></details></div></section>
    </main>
  );
}

function App() {
  const preferences = useSitePreferences();
  const [toast, setToast] = useState(null);

  const notify = (type, message) => {
    setToast({ type, message, id: Date.now() });
  };

  useEffect(() => {
    if (!toast || toast.type === 'loading') return undefined;
    const timeout = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer;
    if (!reduceMotion && 'IntersectionObserver' in window) {
      root.classList.add('js');
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
      }), { threshold: 0.15 });
      document.querySelectorAll('.rv').forEach((element) => observer.observe(element));
    }
    const updateProgress = () => {
      const progress = window.scrollY / (root.scrollHeight - window.innerHeight || 1);
      const bar = document.getElementById('bar');
      if (bar) bar.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => { observer?.disconnect(); window.removeEventListener('scroll', updateProgress); };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;
    const cards = document.querySelectorAll('.card');
    const cleanups = [];
    cards.forEach((card) => {
      const move = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', leave);
      cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  });

  return <><Navigation {...preferences} /><Hero /><MainContent notify={notify} /><Toast toast={toast} onClose={() => setToast(null)} /><footer><p data-ar="© 2027 Compilexa. جميع الحقوق محفوظة.">© 2027 Compilexa. All rights reserved.</p></footer></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
