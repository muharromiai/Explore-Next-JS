import Link from 'next/link';
import PostButton from '@/app/components/PostButton';

export default async function PostsPage() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await res.json();

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Daftar Posts</h1>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {posts.slice(0, 10).map((post: any) => (
          <li key={post.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
            <Link href={`/posts/${post.id}`} style={{ textDecoration: 'none', color: 'blue' }}>
              <h2>{post.title}</h2>
            </Link>
            {}
            <PostButton title={post.title} />
          </li>
        ))}
      </ul>
    </main>
  );
}