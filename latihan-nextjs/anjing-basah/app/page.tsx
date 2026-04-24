import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>TUGAS KEPIN ALAMAK</h1>
      <Link href="/posts">
        <button style={{ padding: '10px', marginTop: '10px' }}>Go to Posts</button>
      </Link>
    </main>
  );
}