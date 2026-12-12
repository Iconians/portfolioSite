"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/Admin/shared/ConfirmDialog";
import { EmptyState } from "@/components/Admin/shared/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deletePortfolioAction } from "@/lib/actions/portfolio";
import { archivePortfolioProjectAction } from "@/lib/actions/portfolio-lifecycle";
import { isDisplayablePortfolioListImage } from "@/lib/portfolio/display-media-url";
import { PLATFORM_HARD_DELETE_UNAVAILABLE_MESSAGE } from "@/lib/project-write/platform-lifecycle-policy";


import type { PortfolioItem } from "@/lib/types/portfolio";

interface PortfolioListProps {
  portfolio: PortfolioItem[];
  disableDelete?: boolean;
  enablePlatformArchive?: boolean;
}

export function PortfolioList({
  portfolio: initialPortfolio,
  disableDelete = false,
  enablePlatformArchive = false,
}: PortfolioListProps) {
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [isPending, startTransition] = useTransition();
  const [archiveTarget, setArchiveTarget] = useState<PortfolioItem | null>(null);

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio item?"))
      {return;}

    startTransition(async () => {
      const result = await deletePortfolioAction(id);
      if (result.success) {
        setPortfolio((prev) => prev.filter((p) => p.id !== id));
        toast.success("Portfolio item deleted");
      } else {
        toast.error(result.error);
      }
    });
  };

  const handleArchive = () => {
    if (!archiveTarget) {
      return;
    }

    startTransition(async () => {
      const result = await archivePortfolioProjectAction(archiveTarget.id);
      if (result.success) {
        setPortfolio((prev) => prev.filter((item) => item.id !== archiveTarget.id));
        setArchiveTarget(null);
        toast.success("Project archived");
      } else {
        toast.error(result.error ?? "Failed to archive project");
      }
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {portfolio.map((item) => (
        <Card key={item.id} className="p-6">
          <div className="relative aspect-video mb-4 rounded overflow-hidden">
            {isDisplayablePortfolioListImage(item.img) ? (
              <Image
                src={item.img}
                alt={item.caption}
                fill
                sizes="(min-width: 1408px) 486px, (min-width: 1024px) calc(50vw - 218px), (min-width: 768px) calc(50vw - 74px), (min-width: 640px) calc(100vw - 82px), calc(100vw - 74px)"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
                No hero image
              </div>
            )}
          </div>
          <div className="flex items-start justify-between mb-2">
            <Link
              href={`/admin/portfolio/${item.id}`}
              className="text-xl font-semibold hover:underline"
            >
              {item.caption}
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {item.category.map((cat, idx) => (
              <Badge key={idx} variant="secondary">
                {cat}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Link href={`/admin/portfolio/${item.id}`}>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </Link>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (enablePlatformArchive) {
                  setArchiveTarget(item);
                  return;
                }
                handleDelete(item.id);
              }}
              disabled={isPending || (disableDelete && !enablePlatformArchive)}
              title={disableDelete && !enablePlatformArchive ? PLATFORM_HARD_DELETE_UNAVAILABLE_MESSAGE : undefined}
            >
              {enablePlatformArchive ? "Archive" : "Delete"}
            </Button>
          </div>
        </Card>
      ))}
      {portfolio.length === 0 ? (
        <EmptyState
          className="col-span-2 p-12 text-center"
          title="No portfolio projects yet"
          description="Create your first project to showcase engineering work on the public site."
        />
      ) : null}

      {archiveTarget ? (
        <ConfirmDialog
          open={Boolean(archiveTarget)}
          title="Archive project"
          description={`Archive "${archiveTarget.caption}"? This is irreversible in Platform API V1. Archived projects are hidden from public reads even if still marked published.`}
          confirmLabel="Archive project"
          loading={isPending}
          onCancel={() => setArchiveTarget(null)}
          onConfirm={handleArchive}
        />
      ) : null}
    </div>
  );
}
