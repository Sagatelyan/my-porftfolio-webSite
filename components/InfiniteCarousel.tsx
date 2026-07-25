const top_cards = [
  { id: 1, title: "1" },
  { id: 2, title: "2" },
  { id: 3, title: "3" },
  { id: 4, title: "4" },
  { id: 5, title: "5" },
  { id: 6, title: "6" },
];
const bottom_cards = [
  { id: 1, title: "7" },
  { id: 2, title: "8" },
  { id: 3, title: "9" },
  { id: 4, title: "10" },
  { id: 5, title: "11" },
  { id: 6, title: "12" },
];

const groups = Array.from({ length: 4 });

export default function InfiniteCarousel() {
  return (
    <div className="relative w-full overflow-hidden blur-[2px]">
      <div className="absolute inset-0 z-20 pointer-events-none" />
      <div className="relative z-10 space-y-12">
        <div className="flex overflow-hidden gap-6 bg-[#FAFAFB] dark:bg-card/20">
          {groups.map((e, groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 gap-6 animate-carousel"
            >
              {top_cards.map((card) => (
                <div
                  key={card.id}
                  className="flex h-40 w-60 sm:h-60 sm:w-100 items-center justify-center rounded-md bg-blue-500 text-4xl font-bold text-white"
                >
                  {card.title}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex overflow-hidden gap-6">
          {groups.map((e, groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 gap-6 animate-carousel-reverse"
            >
              {bottom_cards.map((card) => (
                <div
                  key={card.id}
                  className="flex h-40 w-60 sm:h-60 sm:w-100 items-center justify-center rounded-md bg-blue-500 text-4xl font-bold text-white"
                >
                  {card.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
