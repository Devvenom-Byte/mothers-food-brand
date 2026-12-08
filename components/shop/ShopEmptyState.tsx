import type { MessageContent } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

type ShopEmptyStateProps = {
  content: MessageContent;
  // h1 when the message is the whole page (an unknown dish), h2 inside the shop.
  headingLevel?: "h1" | "h2";
};

// A short message with a way back to the full menu: an empty category, or a dish that
// doesn't exist.
export function ShopEmptyState({ content, headingLevel: Heading = "h2" }: ShopEmptyStateProps) {
  const { title, body, cta } = content;

  return (
    <Panel className="flex flex-col items-center gap-4 px-6 py-12 text-center">
      <Heading className="text-balance text-3xl font-extrabold leading-tight tracking-[-0.02em]">
        {title}
      </Heading>
      <p className="max-w-md text-base leading-relaxed text-brand-charcoal/80">{body}</p>
      <Button href={cta.href} className="mt-2">
        {cta.label}
      </Button>
    </Panel>
  );
}
