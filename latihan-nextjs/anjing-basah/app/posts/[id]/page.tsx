import Link from 'next/link';

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  const post = await res.json();

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <br />
      <Link href="/posts">
        <button style={{ padding: '10px' }}>Kembali ke Daftar Posts</button>
      </Link>
    </main>
  );
}