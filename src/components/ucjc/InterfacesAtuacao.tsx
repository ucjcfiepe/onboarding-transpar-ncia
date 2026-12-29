import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  Briefcase,
  Check,
  FileText,
  GraduationCap,
  Handshake,
  HardHat,
  HeartPulse,
  Lightbulb,
  Monitor,
  Package,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  emptyComplianceMessage,
  interfaceEntities,
  type InterfaceArea,
  type InterfaceAreaIcon,
  type InterfaceEntityId,
} from "@/content/ucjcInterfaces";

const areaIcons: Record<InterfaceAreaIcon, LucideIcon> = {
  engineering: HardHat,
  education: GraduationCap,
  health: HeartPulse,
  supplies: Package,
  innovation: Lightbulb,
  business: Briefcase,
  digital: Monitor,
  partnership: Handshake,
};

type EntityTone = {
  tab: string;
  card: string;
  icon: string;
  check: string;
};

const entityTones: Record<InterfaceEntityId, EntityTone> = {
  sesi: {
    tab: "data-[state=active]:text-primary data-[state=active]:after:bg-sesi",
    card: "border-sesi/70 bg-sesi/5",
    icon: "text-sesi",
    check: "bg-sesi text-primary-foreground",
  },
  senai: {
    tab: "data-[state=active]:text-senai-interface data-[state=active]:after:bg-senai-interface",
    card: "border-senai-interface/70 bg-senai-interface/5",
    icon: "text-senai-interface",
    check: "bg-senai-interface text-primary-foreground",
  },
  "fiepe-iel": {
    tab: "data-[state=active]:text-primary data-[state=active]:after:bg-primary",
    card: "border-primary/60 bg-primary/5",
    icon: "text-primary",
    check: "bg-primary text-primary-foreground",
  },
};

function DemandColumn({
  title,
  icon: Icon,
  items,
  tone,
  emptyMessage,
}: {
  title: "Jurídico" | "Compliance";
  icon: LucideIcon;
  items: string[];
  tone: "legal" | "compliance";
  emptyMessage?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0",
        tone === "compliance" &&
          "border-t border-border pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0",
      )}
    >
      <div className="flex items-center gap-3">
        <Icon
          className={cn("size-7 shrink-0", tone === "legal" ? "text-primary" : "text-teal")}
          strokeWidth={1.7}
          aria-hidden
        />
        <h4
          className={cn("text-xl font-extrabold", tone === "legal" ? "text-primary" : "text-night")}
        >
          {title}
        </h4>
      </div>
      {items.length > 0 ? (
        <ul className="mt-5 space-y-3.5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
            >
              <FileText
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                strokeWidth={1.7}
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{emptyMessage}</p>
      )}
    </div>
  );
}

function DemandPanel({ area, entityId }: { area: InterfaceArea; entityId: InterfaceEntityId }) {
  const Icon = areaIcons[area.icon];
  const tone = entityTones[entityId];

  return (
    <article
      id={`interfaces-demand-panel-${entityId}`}
      role="region"
      aria-label={`Principais demandas de ${area.panelName}`}
      aria-live="polite"
      className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div key={area.id} className="rise-in">
        <div className="flex items-start gap-4">
          <Icon className={cn("mt-1 size-9 shrink-0", tone.icon)} strokeWidth={1.6} aria-hidden />
          <div className="min-w-0">
            <h3 className="text-xl font-extrabold leading-tight text-primary sm:text-2xl">
              {area.panelName}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">Principais demandas recebidas</p>
          </div>
        </div>
        <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
          <DemandColumn title="Jurídico" icon={Scale} items={area.juridico} tone="legal" />
          <DemandColumn
            title="Compliance"
            icon={ShieldCheck}
            items={area.compliance}
            tone="compliance"
            emptyMessage={emptyComplianceMessage}
          />
        </div>
      </div>
    </article>
  );
}

export function InterfacesAtuacao() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const selectedEntity =
    interfaceEntities.find((entity) => entity.id === search.entidade) ??
    interfaceEntities.find((entity) => entity.id === "senai") ??
    interfaceEntities[0]!;
  const selectedArea =
    selectedEntity.areas.find((area) => area.id === search.area) ??
    selectedEntity.areas.find((area) => area.id === selectedEntity.defaultAreaId) ??
    selectedEntity.areas[0]!;

  const selectEntity = (entityId: string) => {
    const nextEntity = interfaceEntities.find((entity) => entity.id === entityId);
    if (!nextEntity) return;
    void navigate({
      to: "/",
      search: (prev) => ({ ...prev, entidade: nextEntity.id, area: nextEntity.defaultAreaId }),
      replace: true,
      resetScroll: false,
    });
  };

  const selectArea = (areaId: string) => {
    void navigate({
      to: "/",
      search: (prev) => ({ ...prev, entidade: selectedEntity.id, area: areaId }),
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section
      id="interfaces"
      aria-labelledby="interfaces-title"
      className="border-y border-border bg-ice/40"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <header className="max-w-3xl">
          <p className="label-eyebrow">Atuação da UCJC</p>
          <h2
            id="interfaces-title"
            className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl"
          >
            Interfaces de atuação
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Conheça as principais demandas jurídicas e de compliance dos nossos principais clientes
            internos do Sistema FIEPE.
          </p>
        </header>

        <Tabs value={selectedEntity.id} onValueChange={selectEntity} className="mt-10">
          <TabsList
            aria-label="Entidades do Sistema FIEPE"
            className="grid h-auto w-full grid-cols-3 overflow-hidden rounded-xl border border-border bg-card p-0 shadow-[var(--shadow-soft)]"
          >
            {interfaceEntities.map((entity) => (
              <TabsTrigger
                key={entity.id}
                value={entity.id}
                className={cn(
                  "relative min-h-16 rounded-none border-0 border-r border-border px-2 text-sm font-extrabold uppercase tracking-wide text-muted-foreground last:border-r-0 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-transparent after:transition-colors hover:bg-mist/60 hover:text-primary data-[state=active]:bg-card data-[state=active]:shadow-none sm:text-base",
                  entityTones[entity.id].tab,
                )}
              >
                {entity.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {interfaceEntities.map((entity) => {
            const area = entity.id === selectedEntity.id ? selectedArea : entity.areas[0]!;
            const tone = entityTones[entity.id];
            return (
              <TabsContent key={entity.id} value={entity.id} className="mt-0">
                <p className="label-eyebrow mt-10">CLIENTES INTERNOS</p>
                <div
                  className={cn(
                    "mt-5 grid gap-4 sm:grid-cols-2",
                    entity.areas.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
                  )}
                >
                  {entity.areas.map((item) => {
                    const Icon = areaIcons[item.icon];
                    const selected = item.id === area.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        aria-controls={`interfaces-demand-panel-${entity.id}`}
                        onClick={() => selectArea(item.id)}
                        className={cn(
                          "group relative flex min-h-36 w-full flex-col items-center justify-center gap-4 rounded-xl border bg-card px-4 py-6 text-center shadow-[var(--shadow-soft)] transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lifted)]",
                          selected
                            ? cn("-translate-y-0.5 shadow-[var(--shadow-lifted)]", tone.card)
                            : "border-border hover:border-sky/40",
                        )}
                      >
                        {selected ? (
                          <span
                            className={cn(
                              "absolute right-4 top-4 flex size-6 items-center justify-center rounded-full",
                              tone.check,
                            )}
                            aria-hidden
                          >
                            <Check className="size-3.5" strokeWidth={2.5} />
                          </span>
                        ) : null}
                        <Icon
                          className={cn(
                            "size-9 transition-colors duration-300",
                            selected ? tone.icon : "text-muted-foreground",
                          )}
                          strokeWidth={1.6}
                          aria-hidden
                        />
                        <span className="text-sm font-extrabold leading-snug text-primary">
                          {item.cardName}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <DemandPanel area={area} entityId={entity.id} />
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
