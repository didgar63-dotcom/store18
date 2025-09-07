import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: '4rem auto', padding: '0 1rem', fontFamily: 'ui-sans-serif, system-ui' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Luxe Boutique (Demo)</h1>
      <p style={{ opacity: 0.8 }}>
        Deploy-ready on Vercel: Next.js 15 + React 19 + TypeScript + NextAuth (pages/api).
      </p>
      <ul style={{ marginTop: '1rem', lineHeight: 1.9 }}>
        <li><Link href="/signin">Sign in</Link></li>
        <li><Link href="/admin">Admin (protected)</Link></li>
        <li><a href="/api/health">/api/health</a></li>
      </ul>
    </main>
  );
}
