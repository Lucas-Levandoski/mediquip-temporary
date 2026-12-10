import {
  Alert,
  AppHeader,
  ArrowRightIcon,
  Badge,
  BlockHighlight,
  Button,
  ButtonLink,
  Card,
  CardHeader,
  Checkbox,
  EmptyState,
  Eyebrow,
  FlagHighlight,
  Heading,
  Input,
  NativeSelect,
  ProgressBar,
  Radio,
  RefreshIcon,
  Select,
  StatCard,
  StepList,
  SuperGraphic,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  Text,
  Textarea,
  type BadgeTone,
  type ButtonVariant,
} from "@/components/ui";
import { DialogDemo } from "./_showcase/DialogDemo";
import { Example, ShowcaseSection, Swatch } from "./_showcase/Showcase";

const depotOptions = [
  { value: "rotherham", label: "Rotherham" },
  { value: "woodford", label: "Woodford" },
  { value: "leeds", label: "Leeds", disabled: true },
];

const activityOptions = [
  { value: "delivery", label: "Delivery", description: "Drop off equipment at the address" },
  { value: "collection", label: "Collection", description: "Pick up equipment from the address" },
  { value: "both", label: "Delivery and collection" },
  { value: "ppm", label: "PPM", description: "Planned preventive maintenance" },
];

type Color = { name: string; value: string; className: string };

const palette: { group: string; colors: Color[] }[] = [
  {
    group: "Primária Acora",
    colors: [
      { name: "brand-500", value: "#ed1c24", className: "bg-brand-500" },
      { name: "brand-600 · hover", value: "#d4151d", className: "bg-brand-600" },
      { name: "brand-700 · press", value: "#b3121a", className: "bg-brand-700" },
      { name: "brand-50 · tint", value: "#fde8e9", className: "bg-brand-50" },
      { name: "black", value: "#000000", className: "bg-black" },
      { name: "white", value: "#ffffff", className: "bg-white" },
      { name: "gunmetal", value: "#202c39", className: "bg-gunmetal" },
    ],
  },
  {
    group: "Secundária Acora (gráficos)",
    colors: [
      { name: "sky-blue", value: "#b1e0fb", className: "bg-sky-blue" },
      { name: "taupe", value: "#b6b4a4", className: "bg-taupe" },
      { name: "light-coral", value: "#ec6a6e", className: "bg-light-coral" },
      { name: "lavender", value: "#aca6c9", className: "bg-lavender" },
      { name: "blossom", value: "#fdb0c2", className: "bg-blossom" },
      { name: "asparagus", value: "#659b5e", className: "bg-asparagus" },
      { name: "ash-grey", value: "#9e9498", className: "bg-ash-grey" },
    ],
  },
  {
    group: "Neutros",
    colors: [
      { name: "neutral-50", value: "#f7f7f8", className: "bg-neutral-50" },
      { name: "neutral-100", value: "#f0f0f0", className: "bg-neutral-100" },
      { name: "neutral-200", value: "#e4e4e6", className: "bg-neutral-200" },
      { name: "neutral-300", value: "#d2d2d5", className: "bg-neutral-300" },
      { name: "neutral-400", value: "#b4b4b8", className: "bg-neutral-400" },
      { name: "neutral-500", value: "#949499", className: "bg-neutral-500" },
      { name: "neutral-600", value: "#76767a", className: "bg-neutral-600" },
      { name: "neutral-700", value: "#58585a", className: "bg-neutral-700" },
      { name: "neutral-800", value: "#2e2e30", className: "bg-neutral-800" },
      { name: "neutral-900", value: "#1a1a1c", className: "bg-neutral-900" },
      { name: "neutral-950", value: "#0a0a0b", className: "bg-neutral-950" },
    ],
  },
  {
    group: "Status (telas OnePot)",
    colors: [
      { name: "success-50", value: "#e6f4ea", className: "bg-success-50" },
      { name: "success-600", value: "#2e7d32", className: "bg-success-600" },
      { name: "success-800", value: "#1e5c24", className: "bg-success-800" },
      { name: "warning-25", value: "#fff8e6", className: "bg-warning-25" },
      { name: "warning-50", value: "#fff4d6", className: "bg-warning-50" },
      { name: "warning-600", value: "#b26a00", className: "bg-warning-600" },
      { name: "warning-800", value: "#6b4000", className: "bg-warning-800" },
      { name: "danger-50", value: "#fde8e9", className: "bg-danger-50" },
      { name: "danger-600", value: "#c62828", className: "bg-danger-600" },
      { name: "danger-800", value: "#9b111a", className: "bg-danger-800" },
    ],
  },
  {
    group: "Portal legado Medequip Way",
    colors: [
      { name: "navy-50", value: "#e9eef4", className: "bg-navy-50" },
      { name: "navy-100", value: "#c9d6e3", className: "bg-navy-100" },
      { name: "navy-300", value: "#8fa1b5", className: "bg-navy-300" },
      { name: "navy-700", value: "#2b4c7e", className: "bg-navy-700" },
      { name: "navy-800", value: "#1f3a5f", className: "bg-navy-800" },
      { name: "amber", value: "#f2a900", className: "bg-amber" },
    ],
  },
  {
    group: "Aliases semânticos",
    colors: [
      { name: "heading", value: "#000000", className: "bg-heading" },
      { name: "ink (texto)", value: "#1a1a1c", className: "bg-ink" },
      { name: "muted", value: "#58585a", className: "bg-muted" },
      { name: "subtle", value: "#76767a", className: "bg-subtle" },
      { name: "line", value: "#e4e4e6", className: "bg-line" },
      { name: "line-strong", value: "#d2d2d5", className: "bg-line-strong" },
      { name: "line-heavy", value: "#58585a", className: "bg-line-heavy" },
      { name: "surface-muted", value: "#f0f0f0", className: "bg-surface-muted" },
    ],
  },
];

const buttonVariants: ButtonVariant[] = ["primary", "secondary", "ghost", "dark", "inverse", "danger", "link"];
const badgeTones: BadgeTone[] = ["red", "neutral", "dark", "success", "solid", "warning", "danger", "info"];

const nav = [
  ["cores", "Cores"],
  ["tipografia", "Tipografia"],
  ["marca", "Marca"],
  ["botoes", "Botões"],
  ["formulario", "Formulário"],
  ["dialogos", "Diálogos"],
  ["abas", "Abas"],
  ["badges", "Badges"],
  ["alertas", "Alertas"],
  ["cards", "Cards"],
  ["capacidade", "Capacidade"],
  ["tabela", "Tabela"],
  ["etapas", "Etapas"],
  ["header", "Header"],
] as const;

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <AppHeader title="Mediquip UI" aside="Vitrine de componentes" />

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 gap-10 px-10 py-8">
        <nav aria-label="Componentes" className="sticky top-6 hidden w-44 shrink-0 self-start md:block">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block rounded-md px-3 py-2 font-display text-sm font-semibold text-ink-soft hover:bg-neutral-100 hover:text-brand-500"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex min-w-0 flex-1 flex-col gap-12">
          <div className="flex flex-col gap-3">
            <Eyebrow withGraphic>Acora Design System</Eyebrow>
            <Heading level={1}>Componentes base</Heading>
            <Text variant="lead">
              Tokens e componentes do Acora, mais as variações de status das telas OnePot. Importe de{" "}
              <code className="font-mono text-base">@/components/ui</code>.
            </Text>
          </div>

          {/* CORES */}
          <ShowcaseSection
            id="cores"
            title="Cores"
            description="Tokens em app/globals.css (@theme), vindos de ds/acora/tokens/colors.css. A paleta padrão do Tailwind foi desligada: use bg-brand-500, text-muted, border-line etc."
          >
            {palette.map((g) => (
              <Example key={g.group} label={g.group}>
                {g.colors.map((c) => (
                  <Swatch key={c.name} {...c} />
                ))}
              </Example>
            ))}
          </ShowcaseSection>

          {/* TIPOGRAFIA */}
          <ShowcaseSection
            id="tipografia"
            title="Tipografia"
            description="Montserrat Black em caixa alta para títulos (entrelinha 95%). Carlito, o clone livre do Calibri, para o corpo do texto."
          >
            <Example label="<Heading level={1..4}>" className="flex flex-col gap-3">
              <Heading level={1}>Heading 1</Heading>
              <Heading level={2}>Jobs for Fri 6 Nov</Heading>
              <Heading level={3}>Route 1</Heading>
              <Heading level={4}>Capacity check</Heading>
            </Example>
            <Example label="<Text variant>" className="flex flex-col gap-2">
              <Text variant="lead">lead · The planner opens the new web page and gets the jobs for the next day</Text>
              <Text>body · Load the jobs for the next day from Medequip Way.</Text>
              <Text variant="muted">muted · No jobs loaded yet.</Text>
              <Text variant="small">small · Signed in with Entra ID</Text>
              <Text variant="eyebrow">eyebrow · Technician hours</Text>
              <Text variant="quote">quote · Led by experience</Text>
            </Example>
          </ShowcaseSection>

          {/* MARCA */}
          <ShowcaseSection id="marca" title="Marca" description="Primitivos gráficos do Acora: super-graphic, eyebrow, bandeirola e bloco de destaque.">
            <Example label="<SuperGraphic tone>">
              <SuperGraphic size={48} />
              <span className="rounded-md bg-gunmetal p-2">
                <SuperGraphic size={48} tone="white" />
              </span>
            </Example>
            <Example label="<Eyebrow withGraphic>">
              <Eyebrow>Optimisation</Eyebrow>
              <Eyebrow withGraphic>Routing</Eyebrow>
            </Example>
            <Example label="<FlagHighlight tone>">
              <FlagHighlight>Next day routes</FlagHighlight>
              <FlagHighlight tone="gunmetal">Gunmetal</FlagHighlight>
              <FlagHighlight tone="black">Black</FlagHighlight>
            </Example>
            <Example label="<BlockHighlight tone>">
              <BlockHighlight className="text-2xl">Led by experience</BlockHighlight>
              <BlockHighlight tone="red" className="text-2xl">
                OnePot
              </BlockHighlight>
            </Example>
          </ShowcaseSection>

          {/* BOTÕES */}
          <ShowcaseSection
            id="botoes"
            title="Botões"
            description="primary, secondary, ghost e dark são do Acora; inverse, danger e link são extras do app. Button (ação) e ButtonLink (navegação) compartilham variantes e tamanhos."
          >
            <Example label="variant">
              {buttonVariants.map((v) =>
                v === "inverse" ? (
                  <span key={v} className="rounded-md bg-gunmetal p-2">
                    <Button variant={v}>{v}</Button>
                  </span>
                ) : (
                  <Button key={v} variant={v}>
                    {v}
                  </Button>
                ),
              )}
            </Example>
            <Example label="size (36 / 44 / 54px)">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Example>
            <Example label="withChevron">
              <Button withChevron>Get jobs</Button>
              <Button variant="secondary" withChevron>
                View routes
              </Button>
              <Button variant="ghost" withChevron>
                Learn more
              </Button>
            </Example>
            <Example label="estados">
              <Button disabled>Disabled</Button>
              <Button variant="secondary" disabled>
                Disabled
              </Button>
              <Button loading>Submitting</Button>
              <Button variant="secondary" loading>
                Loading
              </Button>
            </Example>
            <Example label="com ícone">
              <Button variant="secondary" leftIcon={<RefreshIcon size={18} />}>
                Refresh
              </Button>
              <Button rightIcon={<ArrowRightIcon size={18} />}>Submit to GraphHopper</Button>
            </Example>
            <Example label="<ButtonLink href>">
              <ButtonLink href="#botoes">Next step</ButtonLink>
              <ButtonLink href="#botoes" variant="secondary">
                Previous
              </ButtonLink>
              <ButtonLink href="#botoes" variant="link">
                Ver detalhes
              </ButtonLink>
            </Example>
            <Example label="fullWidth" className="max-w-sm">
              <Button fullWidth>Accept routes</Button>
            </Example>
          </ShowcaseSection>

          {/* FORMULÁRIO */}
          <ShowcaseSection
            id="formulario"
            title="Formulário"
            description="Select é um dropdown customizado (lista arredondada com animação, navegável por teclado). NativeSelect continua disponível quando o visual nativo for melhor, como no celular. Input e Textarea com label, dica e erro."
          >
            <Example label="<Select options> · dropdown customizado" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Select label="Depot" options={depotOptions} defaultValue="rotherham" hint="Leeds está desabilitado" />
              <Select label="Activity" options={activityOptions} placeholder="Choose an activity…" />
              <Select label="Disabled" options={depotOptions} defaultValue="woodford" disabled />
            </Example>
            <Example label="Input / NativeSelect" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <NativeSelect label="Native select" defaultValue="Rotherham">
                <option>Rotherham</option>
                <option>Woodford</option>
              </NativeSelect>
              <Input label="Date" defaultValue="06/11/2026" />
              <Input label="Search" placeholder="Job ID, address…" hint="Busca por ID ou endereço" />
              <Input label="Van registration" required defaultValue="REG" error="Registration not found" />
              <Input label="Disabled" disabled defaultValue="Read only" />
            </Example>
            <Example label="Textarea" className="max-w-xl">
              <Textarea label="Notes" placeholder="Reason for change…" wrapperClassName="w-full" />
            </Example>
            <Example label="Checkbox / Radio">
              <Checkbox label="Include" />
              <Checkbox label="Included" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Radio name="demo-radio" label="Depot" defaultChecked />
              <Radio name="demo-radio" label="Home" />
            </Example>
            <Example label="composição (Get jobs)">
              <Card className="w-full flex-row! flex-wrap items-end gap-4">
                <Select label="Depot" options={depotOptions} defaultValue="rotherham" wrapperClassName="w-56" />
                <Input label="Date" defaultValue="06/11/2026" wrapperClassName="w-44" />
                <Button>Get jobs</Button>
              </Card>
            </Example>
          </ShowcaseSection>

          {/* DIÁLOGOS */}
          <ShowcaseSection
            id="dialogos"
            title="Diálogos"
            description="Dialog sobre o <dialog> nativo: foco preso, Esc e clique fora fecham. Entra e sai com fade + escala e o fundo escurece com blur."
          >
            <DialogDemo />
          </ShowcaseSection>

          {/* ABAS */}
          <ShowcaseSection id="abas" title="Abas" description="Tabs (client component): controlado com value/onChange ou livre com defaultValue.">
            <Tabs
              tabs={[
                { id: "booked", label: "Booked" },
                { id: "unbooked", label: "Unbooked" },
                { id: "unallocated", label: "Unallocated" },
              ]}
            />
          </ShowcaseSection>

          {/* BADGES */}
          <ShowcaseSection
            id="badges"
            title="Badges"
            description="shape='tag' é a etiqueta Acora (caixa alta, Montserrat). shape='pill' é o chip de capacidade das telas OnePot."
          >
            <Example label="tag · tone">
              {badgeTones.map((t) => (
                <Badge key={t} tone={t}>
                  {t}
                </Badge>
              ))}
            </Example>
            <Example label="dot">
              <Badge tone="success" dot>
                Done
              </Badge>
              <Badge tone="neutral" dot>
                Booked
              </Badge>
              <Badge tone="warning" dot>
                Unbooked
              </Badge>
            </Example>
            <Example label="pill · tone">
              <Badge shape="pill" tone="success">
                21 h spare
              </Badge>
              <Badge shape="pill" tone="warning">
                3 spare – nearly full
              </Badge>
              <Badge shape="pill" tone="danger">
                Full – no hours left
              </Badge>
              <Badge shape="pill" tone="warning" outlined>
                2 jobs · 6 h
              </Badge>
            </Example>
          </ShowcaseSection>

          {/* ALERTAS */}
          <ShowcaseSection
            id="alertas"
            title="Alertas"
            description="Callout Acora com barra de 4px à esquerda. warning é extra, para o estado “capacidade apertada”."
          >
            <Example label="tone" className="flex flex-col gap-3">
              <Alert tone="info" title="Optimisation in progress">
                The OnePot API builds one request for all jobs, technicians and vans at the depot.
              </Alert>
              <Alert tone="success" title="Routes accepted and sent">
                2 routes, 6 activities written to the intermediate database.
              </Alert>
              <Alert tone="brand" title="View only">
                Routes cannot be edited in this page. Changes after acceptance are made in Medequip Way.
              </Alert>
              <Alert tone="warning" title="Limited spare capacity">
                3 technician hours and 1 heavy left.
              </Alert>
              <Alert tone="danger" title="Over capacity">
                Remove unbooked jobs so booked jobs are not left unallocated.
              </Alert>
            </Example>
            <Example label="layout='inline' · actions" className="flex flex-col gap-3">
              <Alert tone="success" layout="inline" title="Spare capacity">
                21 technician hours and 3 heavies still free.
              </Alert>
              <Alert
                tone="warning"
                title="2 unbooked jobs"
                actions={
                  <Button size="sm" variant="secondary">
                    Review
                  </Button>
                }
              >
                Book them in Medequip Way before the routes are applied.
              </Alert>
            </Example>
          </ShowcaseSection>

          {/* CARDS */}
          <ShowcaseSection
            id="cards"
            title="Cards"
            description="default, muted, dark, accent e interactive são do Acora; warning, danger e EmptyState vêm das telas OnePot."
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <Example label="default" className="contents">
                <Card>
                  <CardHeader title="Default" subtitle="Card simples" />
                  <Text>Conteúdo do card.</Text>
                </Card>
              </Example>
              <Example label="accent" className="contents">
                <Card accent>
                  <CardHeader
                    title="Route 1"
                    subtitle="Technician 01 · Van 01"
                    aside={<span className="text-sm font-bold text-brand-500">Fri 6 Nov · 08:00–13:30</span>}
                  />
                  <Text>Card de rota com borda superior da marca.</Text>
                </Card>
              </Example>
              <Example label="muted" className="contents">
                <Card variant="muted" padding="sm">
                  <CardHeader title="Capacity check" subtitle="Estimate before optimisation" />
                  <Text>Fundo cinza para agrupar blocos.</Text>
                </Card>
              </Example>
              <Example label="dark" className="contents">
                <Card variant="dark">
                  <CardHeader title="Gunmetal" subtitle="Superfície escura" />
                  <Text className="text-white/80">Para destaques e rodapés.</Text>
                </Card>
              </Example>
              <Example label="interactive" className="contents">
                <Card interactive>
                  <CardHeader title="Clicável" />
                  <Text>Passe o mouse para ver a elevação.</Text>
                </Card>
              </Example>
              <Example label="warning" className="contents">
                <Card variant="warning">
                  <CardHeader
                    title="Unbooked jobs added"
                    aside={
                      <Badge shape="pill" tone="warning" outlined>
                        2 jobs · 6 h
                      </Badge>
                    }
                  />
                  <Text>Destaque de atenção.</Text>
                </Card>
              </Example>
              <Example label="danger" className="contents">
                <Card variant="danger">
                  <CardHeader title="Unallocated jobs" aside={<Badge tone="solid">2 jobs</Badge>} />
                  <Text>Itens que precisam de ação.</Text>
                </Card>
              </Example>
              <Example label="<EmptyState>" className="contents">
                <EmptyState
                  action={
                    <Button variant="secondary" size="sm">
                      Get jobs
                    </Button>
                  }
                >
                  No jobs loaded yet.
                </EmptyState>
              </Example>
            </div>
          </ShowcaseSection>

          {/* CAPACIDADE */}
          <ShowcaseSection
            id="capacidade"
            title="Capacidade"
            description="StatCard e ProgressBar. O tom é calculado pelo uso: abaixo de 85% verde, até 100% âmbar, acima vermelho."
          >
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
              <StatCard label="Technicians available" value={10} description="On the rota for Fri 6 Nov" />
              <StatCard
                label="Technician hours"
                value={64}
                suffix="/ 85 h"
                description="Booked hours vs hours available"
                progress={{ value: 64, max: 85, chip: "21 h spare" }}
              />
              <StatCard
                label="Heavies"
                value={37}
                suffix="/ 40"
                description="Heavy items needed vs capacity"
                progress={{ value: 37, max: 40, chip: "3 spare – nearly full" }}
              />
              <StatCard
                label="Jobs routed"
                value={12}
                suffix="/ 11"
                description="Over capacity"
                progress={{ value: 12, max: 11, chip: "Full – no capacity left" }}
              />
            </div>
            <Example label="<ProgressBar>" className="flex max-w-md flex-col gap-3">
              <ProgressBar value={40} max={100} label="40%" />
              <ProgressBar value={90} max={100} label="90%" />
              <ProgressBar value={100} max={100} label="100%" />
            </Example>
          </ShowcaseSection>

          {/* TABELA */}
          <ShowcaseSection id="tabela" title="Tabela" description="Table, TableHead, TableBody, TableRow (tone default | highlight | muted), TableHeader e TableCell.">
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Include</TableHeader>
                  <TableHeader>Job</TableHeader>
                  <TableHeader>Activity</TableHeader>
                  <TableHeader>Address</TableHeader>
                  <TableHeader>Est. hours</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell className="text-sm text-muted">Always</TableCell>
                  <TableCell>J-0001</TableCell>
                  <TableCell>Delivery</TableCell>
                  <TableCell>Address 1, S60</TableCell>
                  <TableCell>8</TableCell>
                  <TableCell>
                    <Badge tone="neutral">Booked</Badge>
                  </TableCell>
                </TableRow>
                <TableRow tone="highlight">
                  <TableCell>
                    <Checkbox label="Included" defaultChecked />
                  </TableCell>
                  <TableCell>J-0010</TableCell>
                  <TableCell>Collection</TableCell>
                  <TableCell>Address 10, S64</TableCell>
                  <TableCell>2</TableCell>
                  <TableCell>
                    <Badge tone="warning">Unbooked</Badge>
                  </TableCell>
                </TableRow>
                <TableRow tone="muted">
                  <TableCell>
                    <Checkbox label="Include" />
                  </TableCell>
                  <TableCell>J-0009</TableCell>
                  <TableCell>Delivery</TableCell>
                  <TableCell>Address 9, S61</TableCell>
                  <TableCell>3</TableCell>
                  <TableCell>
                    <Badge tone="warning">Unbooked</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ShowcaseSection>

          {/* ETAPAS */}
          <ShowcaseSection id="etapas" title="Etapas" description="StepList com status done | in-progress | pending | error.">
            <StepList
              items={[
                { label: "Jobs loaded from Medequip Way", status: "done" },
                { label: "OnePot request sent to GraphHopper", status: "done" },
                { label: "Optimised routes received", status: "in-progress" },
                { label: "Routes accepted", status: "pending" },
                { label: "Write to intermediate database", status: "error", meta: "Retry" },
              ]}
            />
          </ShowcaseSection>

          {/* HEADER */}
          <ShowcaseSection id="header" title="Header" description="AppHeader: faixa vermelha, marca OnePot, título e conteúdo à direita.">
            <div className="overflow-hidden rounded-md border border-line">
              <AppHeader aside="Signed in with Entra ID" />
            </div>
          </ShowcaseSection>
        </main>
      </div>
    </div>
  );
}
