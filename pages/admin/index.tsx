import type { GetServerSideProps } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...nextauth]';

export default function AdminPage() {
  return (
    <main style={{ maxWidth: 720, margin: '4rem auto', padding: '0 1rem', fontFamily: 'ui-sans-serif, system-ui' }}>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Admin</h1>
      <p>Signed in successfully.</p>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const session = await getServerSession(ctx.req, ctx.res, authOptions);
  if (!session) {
    return { redirect: { destination: '/signin', permanent: false } };
  }
  return { props: {} };
};
