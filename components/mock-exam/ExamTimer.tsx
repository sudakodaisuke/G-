'use client';

interface ExamTimerProps {
  seconds: number;
}

export function ExamTimer({ seconds }: ExamTimerProps) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const isLow = seconds < 600; // < 10 minutes

  return (
    <div className={`font-mono text-2xl font-bold tabular-nums ${isLow ? 'text-red-600 dark:text-red-400 animate-pulse' : 'text-gray-900 dark:text-white'}`}>
      {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
    </div>
  );
}
