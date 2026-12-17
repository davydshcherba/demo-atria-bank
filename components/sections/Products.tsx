import { BorrowCard } from "@/components/bento/BorrowCard";
import { CardCard } from "@/components/bento/CardCard";
import { PasskeyCard } from "@/components/bento/PasskeyCard";
import { SaveCard } from "@/components/bento/SaveCard";
import { SendCard } from "@/components/bento/SendCard";
import { Section, SectionHeader } from "@/components/ui/primitives";
import { ONE_ACCOUNT } from "@/lib/data";

export function Products() {
  return (
    <Section id="products" labelledBy="products-title" className="py-section">
      <div className="px-pad">
        <SectionHeader id="products-title" eyebrow={ONE_ACCOUNT.eyebrow} lines={ONE_ACCOUNT.lines} blurb={ONE_ACCOUNT.blurb} />
        <div className="mt-[clamp(32px,4.5vw,56px)] grid gap-4 lg:grid-cols-6">
          <SaveCard />
          <PasskeyCard />
          <CardCard />
          <BorrowCard />
          <SendCard />
        </div>
      </div>
    </Section>
  );
}
