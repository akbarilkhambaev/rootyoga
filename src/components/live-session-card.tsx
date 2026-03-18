import { CalendarDays, Clock3, MonitorPlay } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function LiveSessionCard({
  title,
  date,
  duration,
  format,
  focus,
  actionLabel,
}: {
  title: string;
  date: string;
  duration: string;
  format: string;
  focus: string;
  actionLabel: string;
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <CalendarDays className="size-4 text-accent" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-3">
          <Clock3 className="size-4 text-accent" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-3">
          <MonitorPlay className="size-4 text-accent" />
          <span>{format}</span>
        </div>
        <p className="rounded-[24px] bg-secondary/60 px-4 py-4 leading-7 text-foreground">{focus}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">{actionLabel}</Button>
      </CardFooter>
    </Card>
  );
}