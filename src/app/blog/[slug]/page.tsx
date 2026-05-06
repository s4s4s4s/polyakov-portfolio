import { notFound } from "next/navigation";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [];
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  void (await params);
  notFound();
}
