import { FactsPanel, PinnedItemsGrid } from "@/components/matter";
import { mockMatter } from "@/data/mock-matter";

export default function MatterOverviewPage() {
  return (
    <div className="flex h-screen">
      <FactsPanel matter={mockMatter} />
      <PinnedItemsGrid items={mockMatter.pinnedItems} />
    </div>
  );
}
