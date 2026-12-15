import { createFileRoute } from "@tanstack/react-router";

import { VariantA } from "@/components/landing/VariantA";

const title = "Скрининг бизнеса — найдём главное ограничение роста за 1 день";
const description =
  "Маркетинг не приносит ожидаемого результата? За 1 день и 15 000 ₽ найдём, что мешает бизнесу расти, и дадим готовые выводы и план действий.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative isolate min-h-screen bg-background pb-12 text-foreground">
      <div aria-hidden className="bg-grid pointer-events-none fixed inset-0 -z-10" />
      <VariantA />
    </main>
  );
}
