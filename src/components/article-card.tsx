import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ArticleCard({
  title,
  excerpt,
  tag,
  readTime,
}: {
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
}) {
  return (
    <Card className="h-full transition-transform duration-500 hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge>{tag}</Badge>
          <span className="text-xs tracking-[0.22em] text-muted-foreground uppercase">{readTime}</span>
        </div>
        <CardTitle className="pr-8">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-4">
        <p className="text-sm leading-7 text-muted-foreground">{excerpt}</p>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-accent" />
      </CardContent>
    </Card>
  );
}