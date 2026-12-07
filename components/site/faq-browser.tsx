"use client";

import { useMemo, useState } from "react";
import { Accordion } from "@base-ui/react/accordion";
import { Plus, Search } from "lucide-react";
import { useLang, useT } from "@/components/i18n-provider";
import { Chip } from "@/components/ui/chip";
import { pick, site, type FaqTopic } from "@/content/site";

const TOPICS: FaqTopic[] = ["admission", "classes", "fees", "app"];

export function FaqBrowser() {
  const t = useT();
  const lang = useLang();
  const [topic, setTopic] = useState<FaqTopic | null>(null);
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return site.faq.filter(
      (f) =>
        (!topic || f.topic === topic) &&
        (!q || `${pick(lang, f.q)} ${pick(lang, f.a)}`.toLowerCase().includes(q)),
    );
  }, [topic, query, lang]);

  return (
    <div className="grid gap-5">
      <label className="relative block max-w-xl">
        <span className="sr-only">{t("site.faq.search")}</span>
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("site.faq.search")}
          className="h-12 w-full rounded-full border border-input bg-background pr-4 pl-12 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </label>
      <div role="group" aria-label={t("site.faq.topics")} className="flex flex-wrap gap-2">
        <Chip active={!topic} onClick={() => setTopic(null)}>{t("site.faq.all")}</Chip>
        {TOPICS.map((tp) => (
          <Chip key={tp} active={topic === tp} onClick={() => setTopic(tp)}>{t(`site.faq.topic.${tp}`)}</Chip>
        ))}
      </div>
      {items.length ? (
        <Accordion.Root className="grid max-w-3xl gap-3">
          {items.map((f) => (
            <Accordion.Item key={f.q.en} className="rounded-2xl bg-background ring-1 ring-border data-open:ring-primary/30">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3 text-left font-heading font-semibold">
                  {pick(lang, f.q)}
                  <Plus aria-hidden className="size-5 shrink-0 text-primary transition-transform group-data-panel-open:rotate-45" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
                <p className="px-5 pb-5 text-muted-foreground">{pick(lang, f.a)}</p>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      ) : (
        <p className="text-muted-foreground">{t("site.faq.none")}</p>
      )}
    </div>
  );
}
