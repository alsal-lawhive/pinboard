export type PinnedItemType = "document" | "note" | "email" | "call_transcript";

export type TagColor =
  | "orange"
  | "red"
  | "blue"
  | "purple"
  | "pink"
  | "green"
  | "yellow";

export interface Tag {
  label: string;
  color: TagColor;
}

export interface PinnedItemBase {
  id: string;
  type: PinnedItemType;
  title: string;
  date: string;
  tags?: Tag[];
}

export interface NotePinnedItem extends PinnedItemBase {
  type: "note";
  description: string;
  author?: string;
}

export interface EmailPinnedItem extends PinnedItemBase {
  type: "email";
  from: string;
  to: string;
  body: string;
}

export interface DocumentPinnedItem extends PinnedItemBase {
  type: "document";
  previewUrl?: string;
  metadata?: string;
}

export interface CallTranscriptPinnedItem extends PinnedItemBase {
  type: "call_transcript";
  quote: string;
  duration?: string;
}

export type PinnedItem =
  | NotePinnedItem
  | EmailPinnedItem
  | DocumentPinnedItem
  | CallTranscriptPinnedItem;

export interface KeyDate {
  id: string;
  label: string;
  date: string;
}

export interface Person {
  id: string;
  role: string;
  name: string;
}

export interface Financial {
  id: string;
  label: string;
  amount: number;
  currency: string;
  alert?: boolean;
}

export interface MatterDetails {
  type: string;
  stage: string;
  property: string;
  court: string;
  claimNumber: string;
}

export interface Matter {
  id: string;
  details: MatterDetails;
  keyDates: KeyDate[];
  clients: Person[];
  relatedContacts: Person[];
  financials: Financial[];
  pinnedItems: PinnedItem[];
}
