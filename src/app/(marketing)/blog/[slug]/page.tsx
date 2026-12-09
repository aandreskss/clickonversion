import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPost } from "@/data/blog"
import { BlogPostScreen, blogPostMetadata, blogStaticParams, postLang } from "@/components/brand/blog-post-screen"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return blogStaticParams("es")
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || postLang(post) !== "es") return {}
  return blogPostMetadata(post)
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  // Portuguese articles render from the pt-BR root layout so <html lang> matches the post.
  if (!post || postLang(post) !== "es") notFound()
  return <BlogPostScreen post={post} />
}
