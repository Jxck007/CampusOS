"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bookmark, BookmarkCheck, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_FEED } from "@/lib/mockData";
import type { FeedItem } from "@/lib/types";

const typeLabels: Record<FeedItem["type"], string> = {
  project: "Project",
  announcement: "Announcement",
  opportunity: "Opportunity",
};

export default function FeedPage() {
  const [items, setItems] = useState(MOCK_FEED);

  const toggleSave = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, saved: !i.saved } : i))
    );
  };

  const toggleJoin = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, joined: !i.joined } : i))
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Smart Campus Feed
      </h1>
      <p className="mb-8 text-slate-600">
        Personalized feed: projects, announcements, and opportunities.
      </p>

      <div className="space-y-4">
        {items.map((item, i) => (
          <FeedCard
            key={item.id}
            item={item}
            index={i}
            onSave={() => toggleSave(item.id)}
            onJoin={() => toggleJoin(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function FeedCard({
  item,
  index,
  onSave,
  onJoin,
}: {
  item: FeedItem & { image?: string };
  index: number;
  onSave: () => void;
  onJoin: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4">
          {item.image && (
            <div className="relative h-32 w-full sm:w-40 shrink-0 overflow-hidden rounded-lg bg-slate-100">
              <Image src={item.image} alt="" fill className="object-cover" sizes="200px" unoptimized />
            </div>
          )}
          <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {typeLabels[item.type]}
              </span>
              {item.recommended && (
                <span className="inline-flex items-center gap-1 rounded bg-accent-100 px-2 py-0.5 text-xs font-medium text-accent-700">
                  <Sparkles className="h-3.5 w-3" /> Recommended for you
                </span>
              )}
            </div>
            <h3 className="font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{item.excerpt}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSave}
              className={item.saved ? "text-accent-600" : ""}
            >
              {item.saved ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
            {(item.type === "project" || item.type === "opportunity") && (
              <Button
                variant={item.joined ? "outline" : "accent"}
                size="sm"
                onClick={onJoin}
              >
                {item.joined ? "Joined" : "Join"}
              </Button>
            )}
          </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
