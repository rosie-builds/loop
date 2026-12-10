import Link from 'next/link';
import BottomNav from '@/components/BottomNav';

export default function NotFound() {
  return (
    <main className="shell">
      <div className="page-head">
        <h1>Lost the loop</h1>
      </div>
      <div className="empty">
        <strong>This page is gone</strong>
        The piece may have sold. Have a look at what just dropped.
        <div style={{ marginTop: 18 }}>
          <Link href="/" className="btn lime">
            Back home
          </Link>
        </div>
      </div>
      <BottomNav />
    </main>
  );
}
