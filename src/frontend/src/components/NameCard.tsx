import { motion } from "motion/react";
import type { KeyboardEvent, MouseEvent } from "react";

interface NameCardProps {
  name: string;
  category: string;
  index: number;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onCopy: () => void;
}

export default function NameCard({
  name,
  category,
  index,
  isFavorited,
  onToggleFavorite,
  onCopy,
}: NameCardProps) {
  const handleHeartClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onCopy();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.25,
        delay: index * 0.05,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="group relative bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card-hover shadow-card transition-smooth p-4 flex flex-col gap-2"
      data-ocid={`name_card.item.${index + 1}`}
    >
      {/* Copyable name area — use button for full a11y */}
      <button
        type="button"
        onClick={onCopy}
        onKeyDown={handleKeyDown}
        className="text-left cursor-pointer"
        aria-label={`${name} — click to copy`}
        data-ocid={`name_card.copy.${index + 1}`}
      >
        <span className="block font-bold text-lg text-foreground pr-6 leading-tight break-words font-display">
          {name}
        </span>
        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">
          {category}
        </span>
      </button>

      {/* Heart button */}
      <button
        type="button"
        onClick={handleHeartClick}
        className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 p-1 rounded-full hover:bg-muted"
        aria-label={
          isFavorited
            ? `Remove ${name} from favorites`
            : `Add ${name} to favorites`
        }
        data-ocid={`name_card.favorite.${index + 1}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transition-colors duration-200 ${
            isFavorited
              ? "text-red-500 fill-red-500"
              : "text-muted-foreground fill-none"
          }`}
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={isFavorited ? 0 : 1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      </button>
    </motion.div>
  );
}
