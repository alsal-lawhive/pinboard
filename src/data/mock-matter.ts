import { Matter } from "@/types/matter";

export const mockMatter: Matter = {
  id: "matter-001",
  details: {
    type: "Litigation - Possession",
    stage: "Residential Possession (Section 8)",
    property: "12b Willow Lane, London, E2 8AA",
    court: "Shoreditch County Court",
    claimNumber: "D00SH991",
  },
  keyDates: [
    { id: "kd1", label: "Notice Served", date: "2025-12-15" },
    { id: "kd2", label: "Notice Expiry", date: "2026-01-02" },
    { id: "kd3", label: "Claim Issue Date", date: "2026-12-15" },
    { id: "kd4", label: "Hearing Date", date: "2026-03-12" },
  ],
  clients: [
    { id: "c1", role: "Claimant 1", name: "Dr. Amirhossein Khan" },
    { id: "c2", role: "Claimant 2", name: "Ms. Aisha Khan" },
  ],
  relatedContacts: [
    { id: "rc1", role: "Defendant 1", name: "Mr. Alex Thompson" },
    { id: "rc2", role: "Defendant 2", name: "Mrs. Clara Johnson" },
    { id: "rc3", role: "Defendant 3", name: "Mr. Leo Carter" },
  ],
  financials: [
    { id: "f1", label: "Work In Progress", amount: 1250.0, currency: "GBP" },
    { id: "f2", label: "Estimate", amount: 5000.0, currency: "GBP" },
    {
      id: "f3",
      label: "Client Money Account",
      amount: 500.0,
      currency: "GBP",
      alert: true,
    },
  ],
  pinnedItems: [
    {
      id: "pin-1",
      type: "note",
      title: "Checklist: Mandatory Documents",
      description:
        "We are missing the 'How to Rent' guide (version 2024). Ask the client immediately if they have the email receipt of sending it to the tenant.",
      date: "2026-01-23",
      author: "Emtenan",
      tags: [
        { label: "#Evidence", color: "orange" },
        { label: "#Urgent", color: "red" },
      ],
    },
    {
      id: "pin-2",
      type: "email",
      title: "Urgent: Outstanding Rent - Flat 411 Plaice House",
      from: "Felicity Landlord",
      to: "David Tenant",
      body: "Dear sir/madam,\n\nAs of today, your rent account is £2,400 in arrears. We would like to discuss a payment plan before further action is taken. Please contact us at your earliest convenience to set up a meeting.",
      date: "2026-01-23",
    },
    {
      id: "pin-3",
      type: "document",
      title: "6A_Notice_Served.pdf",
      previewUrl: "/document-preview.png",
      date: "2026-01-23",
      metadata: "Served via First Class Post",
      tags: [
        { label: "#Draft", color: "blue" },
        { label: "#Notice", color: "purple" },
      ],
    },
    {
      id: "pin-4",
      type: "call_transcript",
      title: "Agent Briefing: Property Condition",
      quote:
        '"The agent has confirmed that they conducted a thorough walk-through of the property and found no visible signs of dampness, which directly contradicts the claims made in the tenant\'s email regarding the issue."',
      duration: "12m 45s",
      date: "2026-02-02",
      tags: [{ label: "#Attendance", color: "pink" }],
    },
    {
      id: "pin-5",
      type: "document",
      title: "Gas_Safety_Record.pdf",
      previewUrl: "/gas-safety-preview.png",
      date: "2026-01-23",
      metadata: "350 KB • Valid until Oct 2026",
      tags: [{ label: "#Compliance", color: "green" }],
    },
    {
      id: "pin-6",
      type: "note",
      title: "S8 vs S21 Route Analysis",
      description:
        "Arrears are now >2 months. We can use Ground 8 (Mandatory), but the tenant's damp complaint makes a S21 safer to avoid a set-off defense.",
      date: "2026-01-23",
      author: "Jess",
      tags: [{ label: "#Strategy", color: "yellow" }],
    },
    {
      id: "pin-7",
      type: "email",
      title: "Formal Complaint: Boiler Issues",
      from: "Felicity Landlord",
      to: "David Tenant",
      body: '"I am not paying full rent because the boiler has been broken for 3 weeks and there is damp in the bedroom."',
      date: "2026-01-23",
      tags: [{ label: "#Evidence", color: "orange" }],
    },
    {
      id: "pin-8",
      type: "note",
      title: "Review: Vulnerability & Protocol Compliance",
      description:
        'The tenant mentions a "long-term health condition" in the November email. We must document all attempts to discuss a payment plan to satisfy the Pre-Action Protocol for Possession Claims. If we go to a hearing without showing we tried to accommodate their financial hardship, we risk a "stay" (delay) of proceedings or a costs order against the client.',
      date: "2026-01-23",
      author: "Jess",
      tags: [
        { label: "#Vulnerability", color: "red" },
        { label: "#Compliance", color: "green" },
      ],
    },
  ],
};
