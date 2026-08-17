// ============================================================================
// HALAMAN DETAIL ARTIKEL BLOG DINAMIS (/blog/[id])
// ----------------------------------------------------------------------------
// Mendukung Dynamic SEO Metadata berbasis Server-Side Rendering
// dan sinkronisasi artikel hasil CMS melalui BlogDetailClient.
// ============================================================================

import { blogPosts } from "@/data/travelData";
import BlogDetailClient from "@/components/BlogDetailClient";


// Metadata tetap dibangun dari seed statis (server-side, tanpa localStorage).
// Artikel baru dari CMS di-resolve di client oleh BlogDetailClient.
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const postId = resolvedParams?.id;
  const post = blogPosts.find((p) => p.id === postId || p.slug === postId);

  if (!post) {
    return {
      title: "Artikel — Light Water Travel Jambi",
      description: "Artikel & panduan ibadah umroh dan haji plus dari Light Water Tour Jambi.",
    };
  }

  return {
    title: `${post.title} — Light Water Travel Jambi`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const postId = resolvedParams?.id;
  const fallbackPost = blogPosts.find((p) => p.id === postId || p.slug === postId) || null;

  // postId dikirim agar artikel hasil CMS (yang hanya ada di store) tetap terbuka.
  return <BlogDetailClient postId={postId} post={fallbackPost} />;
}
