export interface AboutBoxProps {
  icon: string;
  title: string;
  subtitle: string;
}

export default function AboutBox({ icon, title, subtitle }: AboutBoxProps) {
  return (
    <div className="w-35 h-30 sm:w-45 sm:h-40 dark:bg-[#0E0E11] border-1 dark:border-[#303035] flex flex-col justify-center items-center gap-[10px] transition duration-300 hover:border-blue-400/90 dark:hover:border-cyan-400/70">
      <img src={icon} alt="icon" className="w-6 sm:w-9  select-none" />
      <h4 className="text-2xl sm:text-4xl font-bold bg-gradient-to-b from-[#74A5FF] to-[#3B6DFF] bg-clip-text text-transparent mb-1">
        {title}
      </h4>
      <span className=" text-[12px] sm:text-sm text-[#686868] uppercase">
        {subtitle}
      </span>
    </div>
  );
}
