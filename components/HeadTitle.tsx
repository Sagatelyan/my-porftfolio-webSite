interface Props {
  value: string;
}

export default function HeadTitle({ value }: Props) {
  return (
    <div className="flex items-center justify-center gap-4 mb-5">
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-blue-600/70 to-blue-600 dark:via-cyan-400/70 dark:to-cyan-400" />

      <span className="text-blue-600 dark:text-cyan-400 uppercase tracking-[0.35em] text-xs font-semibold">
        {value}
      </span>

      <div className="h-px w-24 bg-gradient-to-l from-transparent via-blue-600/70 to-blue-600 dark:via-cyan-400/70 dark:to-cyan-400" />
    </div>
  );
}
