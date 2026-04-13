import { ContentBlock, KeyTerm, StudySection } from '@/types';
import { DiagramBlock } from './DiagramBlock';
import { KeyTermHighlight } from './KeyTermHighlight';

interface StudyContentProps {
  sections: StudySection[];
  keyTerms: KeyTerm[];
}

function renderText(text: string, keyTerms: KeyTerm[]): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let remaining = text;
  let idx = 0;

  for (const kt of keyTerms) {
    const pos = remaining.indexOf(kt.term);
    if (pos === -1) continue;
    if (pos > 0) nodes.push(remaining.slice(0, pos));
    nodes.push(
      <KeyTermHighlight key={`kt-${idx++}`} term={kt.term} definition={kt.definition} />
    );
    remaining = remaining.slice(pos + kt.term.length);
  }
  if (remaining) nodes.push(remaining);
  return nodes.length > 0 ? <>{nodes}</> : text;
}

function BlockRenderer({ block, keyTerms }: { block: ContentBlock; keyTerms: KeyTerm[] }) {
  switch (block.type) {
    case 'heading': {
      const Tag = block.level === 3 ? 'h4' : 'h3';
      const className = block.level === 3
        ? 'text-lg font-bold text-gray-800 dark:text-gray-200 mt-5 mb-2'
        : 'text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3';
      return <Tag className={className}>{block.text}</Tag>;
    }
    case 'paragraph':
      return (
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
          {renderText(block.text ?? '', keyTerms)}
        </p>
      );
    case 'keyterm':
      return (
        <div className="bg-indigo-50 dark:bg-indigo-900/30 border-l-4 border-indigo-500 pl-4 py-2 my-3 rounded-r-lg">
          <span className="font-bold text-indigo-800 dark:text-indigo-200">{block.term}：</span>
          <span className="text-indigo-700 dark:text-indigo-300">{block.definition}</span>
        </div>
      );
    case 'list':
      return (
        <ul className={`${block.ordered ? 'list-decimal' : 'list-disc'} list-inside space-y-1 mb-4 text-gray-700 dark:text-gray-300 pl-2`}>
          {(block.items ?? []).map((item, i) => (
            <li key={i}>{renderText(item, keyTerms)}</li>
          ))}
        </ul>
      );
    case 'diagram':
      return (
        <DiagramBlock
          content={(block.lines ?? []).join('\n')}
          caption={block.caption}
        />
      );
    case 'table': {
      const rows = block.rows ?? [];
      if (rows.length === 0) return null;
      const headers = rows[0];
      const bodyRows = rows.slice(1);
      return (
        <div className="overflow-x-auto my-4">
          <figure>
            <table className="min-w-full border border-gray-200 dark:border-gray-700 rounded-lg text-sm">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  {headers.map((h, i) => (
                    <th key={i} className="px-4 py-2 text-left font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800/50'}>
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-2 text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {block.caption && (
              <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2 italic">{block.caption}</figcaption>
            )}
          </figure>
        </div>
      );
    }
    case 'callout': {
      const colorMap: Record<string, string> = {
        important: 'bg-purple-50 border-purple-400 dark:bg-purple-900/30 dark:border-purple-600',
        warning: 'bg-yellow-50 border-yellow-400 dark:bg-yellow-900/30 dark:border-yellow-600',
        tip: 'bg-green-50 border-green-400 dark:bg-green-900/30 dark:border-green-600',
        note: 'bg-blue-50 border-blue-400 dark:bg-blue-900/30 dark:border-blue-600',
      };
      const textColorMap: Record<string, string> = {
        important: 'text-purple-800 dark:text-purple-200',
        warning: 'text-yellow-800 dark:text-yellow-200',
        tip: 'text-green-800 dark:text-green-200',
        note: 'text-blue-800 dark:text-blue-200',
      };
      const v = block.variant ?? 'note';
      return (
        <div className={`border-l-4 pl-4 py-3 my-4 rounded-r-lg ${colorMap[v] ?? colorMap.note}`}>
          <p className={`text-sm ${textColorMap[v] ?? textColorMap.note}`}>
            {renderText(block.text ?? '', keyTerms)}
          </p>
        </div>
      );
    }
    case 'formula':
      return (
        <div className="bg-gray-900 text-green-400 font-mono p-4 rounded-lg my-4 text-sm overflow-x-auto">
          {block.text}
        </div>
      );
    default:
      return null;
  }
}

export function StudyContent({ sections, keyTerms }: StudyContentProps) {
  return (
    <div className="space-y-8">
      {sections.map(section => (
        <section key={section.id} id={section.id}>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b-2 border-indigo-500 pb-2 mb-4">
            {section.title}
          </h2>
          {section.blocks.map((block, i) => (
            <BlockRenderer key={i} block={block} keyTerms={keyTerms} />
          ))}
        </section>
      ))}
    </div>
  );
}
