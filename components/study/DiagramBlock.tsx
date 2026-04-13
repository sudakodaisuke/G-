interface DiagramBlockProps {
  content: string;
  caption?: string;
}

export function DiagramBlock({ content, caption }: DiagramBlockProps) {
  return (
    <figure className="my-4">
      <pre className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-sm font-mono overflow-x-auto border border-gray-200 dark:border-gray-700 leading-relaxed text-gray-800 dark:text-gray-200">
        {content}
      </pre>
      {caption && (
        <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2 italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
