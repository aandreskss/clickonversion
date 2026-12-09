import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPost } from "@/data/blog"
import { BlogPostScreen, blogPostMetadata, blogStaticParams } from "@/components/brand/blog-post-screen"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return blogStaticParams("pt-BR")
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || post.lang !== "pt-BR") return {}
  return blogPostMetadata(post)
}

export default async function PortugueseBlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || post.lang !== "pt-BR") notFound()
  return <BlogPostScreen post={post} />
}
