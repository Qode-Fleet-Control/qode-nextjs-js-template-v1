"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { CenteredLayout } from "@/components/layout/centered-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/lib/router";

// The app's health check (fleet.conf HEALTH_PATH): the badge shows whether the server answers.
const HEALTH_PATH = "/health";

// The starting page, deliberately plain: it picks no layout for the product. The first
// UI ticket replaces it with the app's real first screen inside the layout DESIGN.md §1
// says fits this product.
export default function StartPage() {
  const health = useQuery({
    queryKey: ["health"],
    queryFn: () => fetch(HEALTH_PATH, { method: "HEAD", cache: "no-store" }).then((r) => r.ok),
  });
  const status = health.isLoading ? "checking…" : health.data ? "ok" : "unreachable";
  return (
    <CenteredLayout wide>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Your app is running</CardTitle>
          <CardDescription>
            Replace this page with your first screen. Pick a layout and copy a pattern from{" "}
            <code className="rounded bg-muted px-1 py-0.5">DESIGN.md</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Badge variant={status === "unreachable" ? "destructive" : "outline"} data-testid="api-status">
            API: {status}
          </Badge>
        </CardContent>
        {process.env.NODE_ENV !== "production" ? (
          <CardFooter>
            <Button asChild variant="outline">
              <Link href="/examples">
                Browse example pages <ArrowRight />
              </Link>
            </Button>
          </CardFooter>
        ) : null}
      </Card>
    </CenteredLayout>
  );
}
