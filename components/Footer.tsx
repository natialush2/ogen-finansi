import Image from "next/image";
import { asset } from "@/lib/base";
import Link from "next/link";
import { NAV, SITE } from "@/lib/content";

export default function Footer() {
  const tel = SITE.phone.replace(/\D/g, "");
  return (
    <footer className="site-footer dark">
      <div className="wrap footer-grid">
        <div>
          <Image src={asset("/brand/reversed.svg")} alt="עוגן פיננסי" width={200} height={36} />
          <p className="muted footer-tag">כל שקל עם כתובת</p>
        </div>
        <div>
          <h2 className="footer-h">דברו איתנו</h2>
          <ul className="footer-list">
            <li>טלפון: <a href={`tel:${tel}`}><bdi dir="ltr">{SITE.phone}</bdi></a></li>
            <li>וואטסאפ: <a href={`https://wa.me/972${SITE.whatsapp.replace(/\D/g, "").slice(1)}`} target="_blank" rel="noopener noreferrer"><bdi dir="ltr">{SITE.whatsapp}</bdi></a></li>
            <li>מייל: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">המשרד</h2>
          <ul className="footer-list">
            <li>{SITE.address}</li>
            <li>{SITE.hours}</li>
            <li>פגישות במשרד או בזום</li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">עמודים</h2>
          <ul className="footer-list">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-legal">
        <span>© עוגן פיננסי</span>
        <Link href="/accessibility">הצהרת נגישות</Link>
        <Link href="/privacy">מדיניות פרטיות</Link>
        <Link href="/terms">תנאי שימוש</Link>
      </div>
      <div className="footer-giant" aria-hidden="true">עוגן פיננסי</div>
    </footer>
  );
}
