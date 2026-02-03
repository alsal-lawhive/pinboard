import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Matter } from "@/types/matter";
import {
  MoreVertical,
  Plus,
  CalendarCheck,
  User,
  TriangleAlert,
  ChevronDown,
} from "lucide-react";

interface FactsPanelProps {
  matter: Matter;
}

function SectionHeader({
  title,
  action,
}: {
  title: string;
  action?: "menu" | "add" | "edit";
}) {
  return (
    <div className="flex items-center justify-between py-1.5 px-1">
      <h2 className="text-base text-[#0a0a0a] tracking-tight font-pressura">
        {title}
      </h2>
      {action === "menu" && (
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <MoreVertical className="h-4 w-4" />
        </Button>
      )}
      {action === "add" && (
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Plus className="h-4 w-4" />
        </Button>
      )}
      {action === "edit" && (
        <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs">
          <Plus className="h-4 w-4" />
          Edit
          <ChevronDown className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

function RowItem({
  label,
  value,
  icon,
  alert,
}: {
  label: string;
  value: string;
  icon?: "calendar" | "user";
  alert?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-1 px-1">
      <span className="text-xs text-[#737373]">{label}</span>
      <div className="flex items-center gap-1.5">
        {icon === "calendar" && (
          <CalendarCheck className="h-3 w-3 text-[#0a0a0a]" />
        )}
        {icon === "user" && <User className="h-3 w-3 text-[#0a0a0a]" />}
        <span
          className={`text-xs font-normal ${alert ? "text-[#ee4444]" : "text-[#0a0a0a]"}`}
        >
          {value}
        </span>
        {alert && <TriangleAlert className="h-3 w-3 text-[#ee4444]" />}
      </div>
    </div>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency,
  }).format(amount);
}

export function FactsPanel({ matter }: FactsPanelProps) {
  return (
    <aside className="w-80 border-r bg-white flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="p-3.5 space-y-3.5">
          {/* Matter Details Section */}
          <section className="border-b pb-3.5">
            <SectionHeader title="Matter details" action="menu" />
            <div className="mt-2 space-y-1">
              <RowItem label="Type" value={matter.details.type} />
              <RowItem label="Stage" value={matter.details.stage} />
              <RowItem label="Property" value={matter.details.property} />
              <RowItem label="Court" value={matter.details.court} />
              <RowItem label="Claim number" value={matter.details.claimNumber} />
            </div>
          </section>

          {/* Key Dates Section */}
          <section className="border-b pb-3.5">
            <SectionHeader title="Key dates" action="add" />
            <div className="mt-2 space-y-1">
              {matter.keyDates.map((keyDate) => (
                <RowItem
                  key={keyDate.id}
                  label={keyDate.label}
                  value={formatDate(keyDate.date)}
                  icon="calendar"
                />
              ))}
            </div>
          </section>

          {/* Clients Section */}
          <section className="border-b pb-3.5">
            <SectionHeader title="Clients" action="add" />
            <div className="mt-2 space-y-1">
              {matter.clients.map((client) => (
                <RowItem
                  key={client.id}
                  label={client.role}
                  value={client.name}
                  icon="user"
                />
              ))}
            </div>
          </section>

          {/* Related Contacts Section */}
          <section className="border-b pb-3.5">
            <SectionHeader title="Related contacts" action="add" />
            <div className="mt-2 space-y-1">
              {matter.relatedContacts.map((contact) => (
                <RowItem
                  key={contact.id}
                  label={contact.role}
                  value={contact.name}
                  icon="user"
                />
              ))}
            </div>
          </section>

          {/* Financials Section */}
          <section>
            <SectionHeader title="Financials" action="edit" />
            <div className="mt-2 space-y-1">
              {matter.financials.map((financial) => (
                <RowItem
                  key={financial.id}
                  label={financial.label}
                  value={formatCurrency(financial.amount, financial.currency)}
                  alert={financial.alert}
                />
              ))}
            </div>
          </section>
        </div>
      </ScrollArea>
    </aside>
  );
}
