import Image from "next/image";
import { asset } from "@/lib/base";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import ProcessLine from "@/components/ProcessLine";
import LeadForm from "@/components/LeadForm";
import MobileCtaBar from "@/components/MobileCtaBar";
import { Icon } from "@/lib/icons";
import { Anchor, Stamp } from "@/lib/brand";
import { SITE } from "@/lib/content";
import { waLink } from "@/lib/lead";

// Home page: 10 sections, approved 18.12.2026 (אפיון/content-home.md, טיוטה 2).
export default function Home() {
  const wa = waLink(SITE.whatsapp, "היי נתנאל, הגעתי מהאתר ואשמח לשיחת היכרות.");
  return (
    <>
      <main id="main" className="home">
        {/* 1. Hero: exactly one screen with the header */}
        <section id="top" className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-text">
            <div className="hero-top">
              <p className="eyebrow">ניהול כספים לעסקים, לחברות ולמשפחות</p>
              <h1 id="hero-title" className="hero-title">
                כסף מסודר בעסק ובבית, ומשכנתא <span className="accent">שמתאימה לתוכנית</span><span className="dot" aria-hidden="true" />
              </h1>
              <p className="hero-lead muted">
                ניהול כספים שמחבר בין הצלחה כלכלית לאיכות חיים. בודקים את המספרים של העסק ושל הבית יחד, בונים תוכנית ומלווים אתכם ביישום.
              </p>
              <div className="hero-ctas">
                <a href="#lead-form" className="btn" data-cta="hero">לשיחת היכרות קצרה <span className="ar" aria-hidden="true">←</span></a>
                <a href={wa} className="btn btn-ghost" target="_blank" rel="noopener noreferrer"><span><span className="wa-long">לכתוב לנו </span>בוואטסאפ</span></a>
              </div>
            </div>
            <ul className="hero-proof" aria-label="עובדות">
              <li><b className="num">{SITE.since}</b> משנת</li>
              <li><b className="num">{SITE.googleRating}</b> בגוגל, {SITE.googleReviews} ביקורות</li>
              <li>חבר באיגוד יועצי המשכנתאות</li>
            </ul>
          </div>
          <div className="hero-pic">
            <div className="hero-card">
              <Image src={asset("/img/netanel-06.jpg")} alt="נתנאל אלוש, מייסד עוגן פיננסי" width={933} height={1400} preload sizes="(max-width: 900px) 90vw, 36vw" />
              <span className="hero-cap">נתנאל אלוש, מייסד</span>
            </div>
            <Stamp className="hero-stamp" />
          </div>
        </section>

        {/* 2. Three paths */}
        <section className="section wrap" aria-labelledby="paths-title">
          <p className="eyebrow" data-reveal>במה נוכל לעזור</p>
          <h2 id="paths-title" className="h-title sec-title" data-reveal>מאיפה מתחילים <span className="accent">אצלכם?</span></h2>
          <div className="paths">
            <Link href="/business" className="path path-big" data-reveal="1">
              <Icon name="business" size={48} className="path-ico" />
              <span className="path-tag">עסקים וחברות</span>
              <h3 className="path-q">עובדים קשה, והרווח לא משקף את זה?</h3>
              <p className="muted">פרטנר פיננסי לבעלי עסקים וחברות: רווחיות, תזרים, תקציב והחלטות, וגם כמה העסק מכניס הביתה.</p>
              <span className="link">לעסקים וחברות <span aria-hidden="true">←</span></span>
            </Link>
            <Link href="/families" className="path" data-reveal="2">
              <Icon name="family" size={40} className="path-ico" />
              <span className="path-tag">משפחות</span>
              <h3 className="path-q">מינוס, הלוואות או החזרים שמכבידים</h3>
              <p className="muted">בונים סדר בכסף של הבית, מורידים את העומס של ההחזרים ומחזירים שליטה.</p>
              <span className="link">למשפחות <span aria-hidden="true">←</span></span>
            </Link>
            <Link href="/mortgage" className="path" data-reveal="3">
              <Icon name="financing" size={40} className="path-ico" />
              <span className="path-tag">משכנתא ומימון</span>
              <h3 className="path-q">משכנתא, מימון ואיחוד הלוואות</h3>
              <p className="muted">רכישת דירה, שיפור דיור, משכנתא קיימת, ערבות מדינה והלוואות עסקיות. ליווי מלא עד החתימה, עם כל הבנקים וגופי המימון החוץ-בנקאיים.</p>
              <span className="link">למשכנתא ומימון <span aria-hidden="true">←</span></span>
            </Link>
          </div>
        </section>

        {/* 3. The difference */}
        <section id="difference" className="section diff" aria-labelledby="diff-title">
          <Anchor size={520} className="diff-mark" />
          <div className="wrap diff-grid">
            <div>
              <p className="eyebrow" data-reveal>מה שונה אצלנו</p>
              <h2 id="diff-title" className="diff-q" data-reveal="1">כמה כסף<br />הבית <span className="accent">צריך?</span></h2>
            </div>
            <div className="diff-body">
              <p data-reveal="2">
                עם בעל עסק אנחנו עוברים על הרווחיות ועל התזרים, ושואלים גם <mark>כמה אפשר למשוך הביתה בכל חודש</mark>, כמה שעות עבודה זה דורש, ומה זה עולה במתח ובזמן עם המשפחה.
              </p>
              <p data-reveal="3">
                עם משפחה אנחנו מחברים את <mark>התקציב של החודש ליעדים של השנים הבאות</mark>, כמו דירה, לימודים של הילדים או פנסיה.
              </p>
              <p className="diff-end" data-reveal="4">המספרים צריכים לשרת את החיים שתכננתם.</p>
              <HomeLine />
            </div>
          </div>
        </section>

        {/* 4. The approach, short */}
        <section className="section wrap" aria-labelledby="approach-title">
          <div className="approach-head">
            <div>
              <p className="eyebrow" data-reveal>הגישה שלנו</p>
              <h2 id="approach-title" className="h-title sec-title" data-reveal>מה תקבלו <span className="accent">בליווי</span></h2>
            </div>
            <Link href="/approach" className="link" data-reveal>לגישה שלנו <span aria-hidden="true">←</span></Link>
          </div>
          <ol className="approach">
            <li data-reveal="1"><span className="ap-n num">01</span><Icon name="documents" size={36} /><p><b>כל המספרים בדף אחד.</b> הכנסות, הוצאות, הלוואות, משכנתא ונכסים.</p></li>
            <li data-reveal="2"><span className="ap-n num">02</span><Icon name="goal" size={36} /><p><b>תוכנית עם צעדים ופגישות מעקב.</b> אנחנו נשארים איתכם בביצוע.</p></li>
            <li data-reveal="3"><span className="ap-n num">03</span><Icon name="goldflow" size={36} /><p><b>נתנאל מלווה אתכם אישית,</b> ו-GoldFlow מרכזת את הנתונים ועוקבת אחרי ההתקדמות.</p></li>
          </ol>
        </section>

        {/* 5. How to start: the scroll-drawn line */}
        <section className="section how" aria-labelledby="how-title">
          <div className="wrap">
            <p className="eyebrow" data-reveal>איך מתחילים</p>
            <h2 id="how-title" className="h-title sec-title" data-reveal>מה קורה אחרי <span className="accent">שמשאירים פרטים</span></h2>
            <ProcessLine
              steps={[
                { title: "שיחת היכרות קצרה", text: "בטלפון, ללא עלות. מספרים לנו מה המצב ומה רוצים לשנות." },
                { title: "פגישת התאמה", text: "עוברים יחד על המסמכים הרלוונטיים ומקבלים תמונה ראשונית." },
                { title: "בוחרים שירות", text: "מחליטים יחד איזה שירות מתאים לכם, כמה פגישות צריך ומה העלות." },
              ]}
            />
            <a href="#lead-form" className="btn how-cta" data-cta="process">לשיחת היכרות קצרה <span className="ar" aria-hidden="true">←</span></a>
          </div>
        </section>

        {/* 6. Testimonials (dark). Real videos only: placeholders until Netanel sends the edited files. */}
        <section className="section dark" aria-labelledby="proof-title">
          <div className="wrap">
            <p className="eyebrow">לקוחות מספרים</p>
            <h2 id="proof-title" className="h-title sec-title">[משפט אחד מתוך אחת העדויות, במילים של הלקוח]</h2>
            <div className="proof-grid">
              <div className="video-slot video-big"><span>[סרטון עדות של בעל עסק, אחרי עריכה]</span></div>
              <div className="video-slot"><span>[סרטון עדות של משפחה, אחרי עריכה]</span></div>
              <div className="video-slot"><span>[סרטון עדות שלישי, אחרי עריכה]</span></div>
            </div>
            <div className="google-row">
              <span className="google-score"><CountUp to={5} decimals={1} /></span>
              <span>מתוך {SITE.googleReviews} ביקורות בגוגל</span>
              <span className="muted">[קישור לביקורות בגוגל]</span>
            </div>
          </div>
        </section>

        {/* 7. The article, as a document card */}
        <section className="section wrap press" aria-labelledby="press-title">
          <a href={SITE.article.url} target="_blank" rel="noopener noreferrer" className="doc" data-reveal>
            <span className="doc-meta">{SITE.article.outlet} · {SITE.article.date}</span>
            <h2 id="press-title" className="doc-title">&ldquo;ההצלחה נמדדת בבית של הלקוח, לא רק בדוח רווח והפסד&rdquo;</h2>
            <span className="doc-by">נתנאל אלוש, עוגן פיננסי</span>
            <span className="link">לכתבה המלאה <span aria-hidden="true">←</span></span>
          </a>
          <div className="radio" data-reveal="1">
            <Icon name="call" size={32} />
            <p><b>אייטם ברדיו</b><br /><span className="muted">[נגן להאזנה ושם התחנה, כשיימצאו]</span></p>
          </div>
        </section>

        {/* 8. Netanel, short */}
        <section className="section wrap about" aria-labelledby="about-title">
          <div className="about-pic" data-reveal>
            <Image src={asset("/img/netanel-22.jpg")} alt="נתנאל אלוש" width={933} height={1400} sizes="(max-width: 900px) 60vw, 26vw" />
          </div>
          <div className="about-text">
            <p className="eyebrow" data-reveal>נעים להכיר</p>
            <h2 id="about-title" className="h-title" data-reveal="1">נתנאל אלוש, <span className="accent">מייסד עוגן פיננסי</span></h2>
            <p className="measure" data-reveal="2">
              אני מלווה משפחות ובעלי עסקים משנת 2012. אני מסתכל על המספרים ועל האנשים שמאחוריהם: מה הם רוצים להשיג, מה מלחיץ אותם ואילו חיים הם רוצים לבנות.
            </p>
            <Link href="/about" className="link" data-reveal="3">עוד עליי <span aria-hidden="true">←</span></Link>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="section wrap faq-wrap" aria-labelledby="faq-title">
          <div>
            <p className="eyebrow">שאלות נפוצות</p>
            <h2 id="faq-title" className="h-title sec-title">מה שואלים <span className="accent">לפני שמתקשרים</span></h2>
          </div>
          <dl className="faq">
            {FAQ.map((f, i) => (
              <div key={f.q} className="faq-item">
                <dt><span className="faq-n num">0{i + 1}</span><span className="faq-q">{f.q}</span></dt>
                <dd className="muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 10. The form (dark) */}
        <section id="lead-form" className="section dark form-sec" aria-labelledby="form-title">
          <div className="wrap form-grid">
            <div className="form-side">
              <p className="eyebrow">נתחיל בשיחה</p>
              <h2 id="form-title" className="h-title">נתחיל <span className="accent">בשיחה קצרה</span></h2>
              <p className="muted measure">השאירו שם וטלפון, ונחזור אליכם לשיחת היכרות תוך 24 שעות. בימי העבודה, לרוב כבר בתוך שעה.</p>
              <p className="note hand">כל פנייה מגיעה אליי. נתנאל</p>
              <p className="form-alt">מעדיפים לדבר עכשיו? <a href={`tel:${SITE.phone.replace(/\D/g, "")}`}><bdi dir="ltr">{SITE.phone}</bdi></a></p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <MobileCtaBar phone={SITE.phone} whatsapp={SITE.whatsapp} waText="היי נתנאל, הגעתי מהאתר ואשמח לשיחת היכרות." primary={{ href: "#lead-form", label: "לשיחת היכרות קצרה" }} />
    </>
  );
}

const FAQ = [
  { q: "כמה זה עולה?", a: "שיחת ההיכרות בטלפון ללא עלות. אם יש תשלום על פגישת ההתאמה, תדעו את זה מראש, לפני שקובעים אותה. מחיר הליווי נקבע אחרי פגישת ההתאמה, לפי כמה פגישות צריך ומה כוללת התוכנית." },
  { q: "מי מלווה אותי?", a: "נתנאל, באופן אישי. צוות בק-אופיס עוזר מאחורי הקלעים." },
  { q: "מה קורה עם המסמכים שלי?", a: "המסמכים נשמרים במערכת מאובטחת, ורק נתנאל ניגש אליהם." },
  { q: "צריך רק משכנתא. אפשר?", a: "כן. משכנתא, מימון ואיחוד הלוואות זמינים גם כשירות בפני עצמו." },
];

/** Line drawing: the business and the home on one line, with the coin between them (design system: icons in line). */
function HomeLine() {
  return (
    <svg className="home-line" viewBox="0 0 520 120" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 104h504" />
      <path d="M392 104V58l38-30 38 30v46" />
      <path d="M418 104V80h24v24" />
      <rect x="52" y="52" width="84" height="52" rx="6" />
      <path d="M78 52v-10a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v10" />
      <path d="M150 78c70-46 160-46 226 0" strokeDasharray="2 9" />
      <circle cx="264" cy="44" r="9" fill="currentColor" stroke="none" />
    </svg>
  );
}
