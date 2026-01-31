"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, HelpCircle, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_SKILLS_MARKETPLACE } from "@/lib/mockData";
import type { SkillListing } from "@/lib/types";

export default function MarketplacePage() {
  const [requesting, setRequesting] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        Peer Skill Marketplace
      </h1>
      <p className="mb-8 text-slate-600">
        Offer or request skills. Get help from peers and build your network.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_SKILLS_MARKETPLACE.map((listing, i) => (
          <SkillCard
            key={listing.id}
            listing={listing}
            index={i}
            onRequest={() => setRequesting(listing.id)}
            requested={requesting === listing.id}
          />
        ))}
      </div>

      {requesting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 rounded-xl border border-accent-200 bg-accent-50 p-4 text-center text-sm text-accent-800"
        >
          Request help flow (mock). Message sent to peer.
        </motion.div>
      )}
    </div>
  );
}

function SkillCard({
  listing,
  index,
  onRequest,
  requested,
}: {
  listing: SkillListing;
  index: number;
  onRequest: () => void;
  requested: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <Card>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                listing.isOffer ? "bg-accent-100 text-accent-700" : "bg-primary-100 text-primary-700"
              }`}
            >
              {listing.isOffer ? "Offering" : "Requesting"}
            </span>
            <h3 className="mt-2 font-semibold text-slate-900">{listing.name}</h3>
            <p className="mt-1 text-sm text-slate-500">by {listing.offeredBy}</p>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 text-amber-600">
                <Star className="h-4 w-4 fill-current" />
                {listing.rating}
              </span>
              <span className="text-slate-500">
                {listing.requestCount} requests
              </span>
            </div>
          </div>
        </div>
        <Button
          variant="accent"
          size="sm"
          className="mt-4 w-full"
          onClick={onRequest}
        >
          {requested ? (
            "Request sent"
          ) : (
            <>
              <HelpCircle className="h-4 w-4 mr-2" />
              Request help
            </>
          )}
        </Button>
      </Card>
    </motion.div>
  );
}
