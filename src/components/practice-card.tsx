import { Clock3, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type PracticeCardProps = {
  title: string;
  description: string;
  duration: string;
  level: string;
  price: string;
  category: string;
  actionLabel: string;
};

export function PracticeCard({
  title,
  description,
  duration,
  level,
  price,
  category,
  actionLabel,
}: PracticeCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{category}</Badge>
          <Badge variant="secondary">{level}</Badge>
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <div className="flex items-center justify-between rounded-[24px] bg-secondary/70 px-4 py-3 text-sm text-foreground">
          <span className="inline-flex items-center gap-2">
            <Clock3 className="size-4 text-accent" />
            {duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="size-4 text-accent" />
            {price}
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">{actionLabel}</Button>
      </CardFooter>
    </Card>
  );
}