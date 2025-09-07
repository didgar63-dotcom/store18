import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { GetServerSideProps } from 'next';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn('credentials', {
      email, password, redirect: false, callbackUrl: '/admin'
    });
    setLoading(false);
    if (res?.error) setError('Invalid credentials');
    else if (res?.ok) window.location.href = '/admin';
  };

  return (
    <main style={{ maxWidth: 480, margin: '4rem auto', padding: '0 1rem', fontFamily: 'ui-sans-serif, system-ui' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Sign in (Credentials demo)</h1>
      <p style={{ opacity: 0.8, marginBottom: '1rem' }}>
        Demo credentials come from environment variables <code>DEMO_EMAIL</code> / <code>DEMO_PASSWORD</code>.
      </p>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.75rem' }}>
        <label>Email
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" required style={{ display:'block', width:'100%', padding:'0.5rem', border:'1px solid #ccc', borderRadius:8 }} />
        </label>
        <label>Password
          <input value={password} onChange={e => setPassword(e.target.value)} type="password" required style={{ display:'block', width:'100%', padding:'0.5rem', border:'1px solid #ccc', borderRadius:8 }} />
        </label>
        <button disabled={loading} type="submit" style={{ padding:'0.6rem 1rem', borderRadius:8, border:'1px solid #111' }}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        {error && <p style={{ color:'crimson' }}>{error}</p>}
      </form>
    </main>
  );
}

// Force SSR to avoid SSG pre-render errors during build
export const getServerSideProps: GetServerSideProps = async () => ({ props: {} });
