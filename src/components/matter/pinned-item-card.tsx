"use client";

import {
  PinnedItem,
  Tag,
  TagColor,
  NotePinnedItem,
  EmailPinnedItem,
  DocumentPinnedItem,
  CallTranscriptPinnedItem,
} from "@/types/matter";
import { User, Star } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const tagColorClasses: Record<TagColor, string> = {
  orange: "bg-[#fed7aa]",
  red: "bg-[#fecaca]",
  blue: "bg-[#bae6fd]",
  purple: "bg-[#ddd6fe]",
  pink: "bg-[#fbcfe8]",
  green: "bg-[#a7f3d0]",
  yellow: "bg-[#fde68a]",
};

function ItemTag({ tag }: { tag: Tag }) {
  return (
    <span
      className={`inline-flex items-center h-5 px-2 rounded text-xs font-normal text-[#0a0a0a] ${tagColorClasses[tag.color]}`}
    >
      {tag.label}
    </span>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

interface StarButtonProps {
  isStarred: boolean;
  onToggle: (e: React.MouseEvent) => void;
}

function StarButton({ isStarred, onToggle }: StarButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={`absolute top-5 right-5 transition-opacity ${
        isStarred ? "opacity-100" : "opacity-0 group-hover:opacity-100"
      }`}
      aria-label={isStarred ? "Unstar item" : "Star item"}
    >
      <Star
        className={`h-5 w-5 transition-colors ${
          isStarred
            ? "fill-amber-400 text-amber-400"
            : "text-[#a3a3a3] hover:text-amber-400"
        }`}
      />
    </button>
  );
}

interface CardProps<T> {
  item: T;
  isStarred: boolean;
  onToggleStar: (e: React.MouseEvent) => void;
}

function NoteCard({ item, isStarred, onToggleStar }: CardProps<NotePinnedItem>) {
  return (
    <div
      className={`group relative h-[300px] rounded-[10px] shadow-lg p-5 flex flex-col transition-colors ${
        isStarred ? "bg-neutral-800" : "bg-white"
      }`}
    >
      <StarButton isStarred={isStarred} onToggle={onToggleStar} />
      <div className="flex-1 space-y-2">
        <span
          className={`text-base font-medium font-pressura ${
            isStarred ? "text-neutral-400" : "text-[#a3a3a3]"
          }`}
        >
          Note
        </span>
        <h3
          className={`text-base leading-tight font-pressura ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`text-xs font-normal line-clamp-4 ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.description}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag, idx) => (
              <ItemTag key={idx} tag={tag} />
            ))}
          </div>
        )}
        {item.author && (
          <div className="flex items-center gap-1">
            <User
              className={`h-3 w-3 ${
                isStarred ? "text-neutral-400" : "text-[#737373]"
              }`}
            />
            <span
              className={`text-xs font-normal ${
                isStarred ? "text-neutral-400" : "text-[#737373]"
              }`}
            >
              {item.author} • {formatDate(item.date)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function EmailCard({ item, isStarred, onToggleStar }: CardProps<EmailPinnedItem>) {
  return (
    <div
      className={`group relative h-[300px] rounded-[10px] shadow-lg p-5 flex flex-col transition-colors ${
        isStarred ? "bg-neutral-800" : "bg-white"
      }`}
    >
      <StarButton isStarred={isStarred} onToggle={onToggleStar} />
      <div className="flex-1 space-y-2">
        <span
          className={`text-base font-medium font-pressura ${
            isStarred ? "text-neutral-400" : "text-[#a3a3a3]"
          }`}
        >
          Email
        </span>
        <h3
          className={`text-base leading-tight font-pressura ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.title}
        </h3>
        <div className="space-y-0.5">
          <p
            className={`text-xs font-normal ${
              isStarred ? "text-neutral-400" : "text-[#737373]"
            }`}
          >
            From: {item.from}
          </p>
          <p
            className={`text-xs font-normal ${
              isStarred ? "text-neutral-400" : "text-[#737373]"
            }`}
          >
            To: {item.to}
          </p>
        </div>
        <p
          className={`text-xs font-normal line-clamp-5 whitespace-pre-line ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.body}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag, idx) => (
              <ItemTag key={idx} tag={tag} />
            ))}
          </div>
        )}
        <span
          className={`text-xs font-normal ${
            isStarred ? "text-neutral-400" : "text-[#737373]"
          }`}
        >
          {formatDate(item.date)}
        </span>
      </div>
    </div>
  );
}

function DocumentCard({ item, isStarred, onToggleStar }: CardProps<DocumentPinnedItem>) {
  return (
    <div
      className={`group relative h-[300px] rounded-[10px] shadow-lg p-5 flex flex-col transition-colors ${
        isStarred ? "bg-neutral-800" : "bg-white"
      }`}
    >
      <StarButton isStarred={isStarred} onToggle={onToggleStar} />
      <div className="flex-1 space-y-2">
        <span
          className={`text-base font-medium font-pressura ${
            isStarred ? "text-neutral-400" : "text-[#a3a3a3]"
          }`}
        >
          Document
        </span>
        <h3
          className={`text-base leading-tight font-pressura ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.title}
        </h3>
        {/* Document preview placeholder */}
        <div
          className={`w-full h-[150px] border rounded-sm flex items-center justify-center ${
            isStarred
              ? "bg-neutral-700 border-neutral-600"
              : "bg-[#f5f5f5] border-[#e5e5e5]"
          }`}
        >
          <span
            className={`text-xs ${
              isStarred ? "text-neutral-400" : "text-[#a3a3a3]"
            }`}
          >
            Preview
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag, idx) => (
              <ItemTag key={idx} tag={tag} />
            ))}
          </div>
        )}
        {item.metadata && (
          <span
            className={`text-xs font-normal ${
              isStarred ? "text-neutral-400" : "text-[#737373]"
            }`}
          >
            {item.metadata}
          </span>
        )}
      </div>
    </div>
  );
}

function CallTranscriptCard({
  item,
  isStarred,
  onToggleStar,
}: CardProps<CallTranscriptPinnedItem>) {
  return (
    <div
      className={`group relative h-[300px] rounded-[10px] shadow-lg p-5 flex flex-col transition-colors ${
        isStarred ? "bg-neutral-800" : "bg-white"
      }`}
    >
      <StarButton isStarred={isStarred} onToggle={onToggleStar} />
      <div className="flex-1 space-y-2">
        <span
          className={`text-base font-medium font-pressura ${
            isStarred ? "text-neutral-400" : "text-[#a3a3a3]"
          }`}
        >
          Call transcript
        </span>
        <h3
          className={`text-base leading-tight font-pressura ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`text-xs font-normal line-clamp-6 ${
            isStarred ? "text-neutral-50" : "text-[#171717]"
          }`}
        >
          {item.quote}
        </p>
      </div>
      <div className="flex flex-col gap-1">
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.map((tag, idx) => (
              <ItemTag key={idx} tag={tag} />
            ))}
          </div>
        )}
        <span
          className={`text-xs font-normal ${
            isStarred ? "text-neutral-400" : "text-[#737373]"
          }`}
        >
          {item.duration && `${item.duration} • `}
          {formatDate(item.date)}
        </span>
      </div>
    </div>
  );
}

interface CardContentProps {
  item: PinnedItem;
  isStarred: boolean;
  onToggleStar: (e: React.MouseEvent) => void;
}

function CardContent({ item, isStarred, onToggleStar }: CardContentProps) {
  switch (item.type) {
    case "note":
      return (
        <NoteCard item={item} isStarred={isStarred} onToggleStar={onToggleStar} />
      );
    case "email":
      return (
        <EmailCard item={item} isStarred={isStarred} onToggleStar={onToggleStar} />
      );
    case "document":
      return (
        <DocumentCard item={item} isStarred={isStarred} onToggleStar={onToggleStar} />
      );
    case "call_transcript":
      return (
        <CallTranscriptCard
          item={item}
          isStarred={isStarred}
          onToggleStar={onToggleStar}
        />
      );
    default:
      return null;
  }
}

interface PinnedItemCardProps {
  item: PinnedItem;
  isStarred: boolean;
  onToggleStar: () => void;
}

export function PinnedItemCard({
  item,
  isStarred,
  onToggleStar,
}: PinnedItemCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleStar();
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`cursor-grab active:cursor-grabbing touch-none ${
        isDragging ? "opacity-50 z-50" : ""
      }`}
      {...attributes}
      {...listeners}
    >
      <CardContent
        item={item}
        isStarred={isStarred}
        onToggleStar={handleStarClick}
      />
    </div>
  );
}
