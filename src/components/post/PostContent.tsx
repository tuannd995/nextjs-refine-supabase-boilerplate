interface PostContentProps {
  content: string | null;
}

export function PostContent({ content }: PostContentProps) {
  if (!content) return null;
  return (
    <div
      className="prose prose-neutral max-w-none prose-p:text-neutral-600 prose-headings:font-semibold prose-a:text-neutral-900 prose-img:rounded-xl"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
