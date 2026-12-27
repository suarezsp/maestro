import { useRef, useState, type MouseEvent } from 'react';
import { Button, IconButton, Link, ScrollMeter, Text } from '../components/01-atoms';
import {
  AccountMenu,
  Card,
  Menu,
  NotchModes,
  NotchPanel,
  NotchSlider,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Toaster,
} from '../components/02-molecules';
import {
  BottomNav,
  Calendar,
  CommandPalette,
  DangerZone,
  EmptyState,
  Sheet,
  Sidebar,
  SkeletonPreset,
  StateBoundary,
  Table,
  Toolbar,
  ToolbarSeparator,
  Topbar,
} from '../components/03-organisms';
import { accountItems, folderEnd, folderItems, sideSections, topItems, type Theme } from './demoData';
import { NewOrganisms } from './NewOrganisms';
import { Row, Section } from './parts';

const go = (set: (id: string) => void) => (id: string, e?: MouseEvent<HTMLAnchorElement>) => {
  e?.preventDefault();
  set(id);
};

const modes = [
  { value: 'ring', label: 'Sonido', icon: 'bell' as const },
  { value: 'silent', label: 'Silencio', icon: 'bell-off' as const, tone: 'danger' as const },
  { value: 'focus', label: 'Concentración', icon: 'moon' as const },
  { value: 'work', label: 'Trabajo', icon: 'briefcase' as const },
  { value: 'sleep', label: 'Descanso', icon: 'bed' as const },
];

export function Organisms({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  return (
    <>
      <NotchSection />
      <AccountSection theme={theme} setTheme={setTheme} />
      <FolderTabsSection />
      <TopbarSection theme={theme} setTheme={setTheme} />
      <SidebarSection theme={theme} setTheme={setTheme} />
      <EmptySection />
      <ToolbarSection />
      <SheetSection />
      <StatesSection />
      <TableSection />
      <CommandSection />
      <BottomNavSection />
      <DangerZoneSection />
      <CalendarSection />
      <NewOrganisms />
      <Section id="org-demo" title="Demo · Topbar + Sidebar + contenido">
        <Text variant="body-sm">
          Página completa: <a href="?page=demo">abrir demo</a> (admite <code>&amp;theme=dark</code>,{' '}
          <code>&amp;dir=rtl</code>, <code>&amp;density=compact</code>).
        </Text>
      </Section>
    </>
  );
}

function NotchSection() {
  const [vol, setVol] = useState(60);
  const [mode, setMode] = useState('ring');
  const [bright, setBright] = useState(70);
  return (
    <Section id="org-notch" title="NotchPanel · el fondo deja sitio (E11 · GSAP)">
      <div className="sc-notch-row">
        <div className="sc-screen">
          <Text variant="caption" className="sc-screen-label">
            Pantalla
          </Text>
          <div className="sc-screen-actions">
            <NotchPanel
              side="end"
              at="30%"
              label="Volumen"
              caption={`${vol} %`}
              trigger={
                <Button size="sm" variant="soft" iconStart="volume">
                  Volumen
                </Button>
              }
            >
              <NotchSlider
                label="Volumen"
                value={vol}
                onValueChange={setVol}
                iconFor={(v) => (v === 0 ? 'volume-x' : v < 50 ? 'volume-low' : 'volume')}
              />
            </NotchPanel>
            <NotchPanel
              side="start"
              at="45%"
              label="Modo"
              caption={modes.find((m) => m.value === mode)?.label}
              trigger={
                <Button size="sm" variant="soft" iconStart="bell">
                  Modo
                </Button>
              }
            >
              <NotchModes label="Modo de sonido" modes={modes} value={mode} onValueChange={setMode} />
            </NotchPanel>
            <NotchPanel
              side="bottom"
              label="Brillo"
              caption={`Brillo ${bright} %`}
              variant="surface"
              trigger={
                <Button size="sm" variant="soft" iconStart="sun">
                  Brillo
                </Button>
              }
            >
              <NotchSlider
                label="Brillo"
                orientation="horizontal"
                icon="sun"
                value={bright}
                onValueChange={setBright}
              />
            </NotchPanel>
          </div>
        </div>
        <Text variant="body-sm" className="sc-notch-note">
          Sale de un borde (top/right/bottom/left, o start/end lógicos) con filetes cóncavos que crecen con el panel; el
          contenido llega 40 ms después. Cierra más rápido (M18). Escape / clic fuera cierran y devuelven el foco.
          Slider: ↑ ↓ Re Pág / Av Pág, Inicio, Fin. Modos: radiogroup con foco itinerante.
        </Text>
      </div>
    </Section>
  );
}

function AccountSection({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  return (
    <Section id="org-account" title="Menu · cuenta (submenú, grupos, actual)">
      <Row label="account">
        <Button size="sm" shape="pill" variant="soft" iconStart="plus">
          Crear
        </Button>
        <AccountMenu name="Alex Rivera" items={accountItems(theme, setTheme)} />
        <Menu
          trigger={
            <Button variant="outline" iconEnd="chevron-down">
              Vista
            </Button>
          }
          items={[
            {
              type: 'group',
              id: 'cols',
              label: 'Columnas',
              selection: 'multiple',
              items: [
                { id: 'c1', label: 'Cliente', checked: true },
                { id: 'c2', label: 'Importe', checked: true },
                { id: 'c3', label: 'Vencimiento' },
              ],
            },
            { type: 'separator', id: 's' },
            { id: 'reset', label: 'Restablecer vista' },
          ]}
        />
      </Row>
    </Section>
  );
}

function FolderTabsSection() {
  return (
    <Section id="org-tabs-folder" title='Tabs variant="folder" (Flip + filetes inversos)'>
      <Tabs defaultValue="explore" variant="folder">
        <TabList label="Espacio de trabajo">
          <Tab value="explore" icon="compass">
            Explorar
          </Tab>
          <Tab value="projects">Proyectos</Tab>
          <Tab value="invoices">Facturas</Tab>
          <Tab value="archive" disabled>
            Archivo
          </Tab>
        </TabList>
        <TabPanel value="explore">
          <Text variant="body-sm">
            La pestaña activa se une al panel con filetes cóncavos; al cambiar, Flip la desliza con sus filetes.
          </Text>
        </TabPanel>
        <TabPanel value="projects">
          <Text variant="body-sm">Fenix, Mecha y Atlas.</Text>
        </TabPanel>
        <TabPanel value="invoices">
          <Text variant="body-sm">12 facturas este trimestre.</Text>
        </TabPanel>
        <TabPanel value="archive">
          <Text variant="body-sm">Archivo.</Text>
        </TabPanel>
      </Tabs>
    </Section>
  );
}

function TopbarSection({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const [a, setA] = useState('invoices');
  const [b, setB] = useState('work');
  return (
    <Section id="org-topbar" title="Topbar · folder y pill (D3)">
      <div className="sc-frame">
        <Topbar
          label="Principal"
          brand={{ label: 'Maestro, inicio', href: '#', icon: 'compass' }}
          items={folderItems}
          endItems={folderEnd}
          current={a}
          onNavigate={go(setA)}
          actions={
            <>
              <Button size="sm" shape="pill" variant="soft" iconStart="plus">
                Crear
              </Button>
              <AccountMenu name="Alex Rivera" items={accountItems(theme, setTheme)} />
            </>
          }
        />
        <div className="m-folder-content sc-frame-body">
          <Text variant="body-sm">Contenido de «{a}».</Text>
        </div>
      </div>
      <div className="sc-pill-stage">
        <Topbar
          variant="pill"
          label="Sitio"
          brand={{
            label: 'Morse, inicio',
            href: '#',
            logo: (
              <span className="sc-logo" aria-hidden="true">
                M
              </span>
            ),
          }}
          items={topItems}
          current={b}
          onNavigate={go(setB)}
          cta={{ label: 'hola@morsetechnologies.es', href: 'mailto:hola@morsetechnologies.es', icon: 'mail' }}
        />
      </div>
      <div className="sc-frame">
        <Text variant="caption">Sin enlaces: marca y acciones. El menú compacto no se pinta.</Text>
        <Topbar
          label="Principal"
          brand={{ label: 'Maestro, inicio', href: '#' }}
          items={[]}
          actions={
            <Button size="sm" shape="pill" variant="soft" iconStart="plus">
              Crear
            </Button>
          }
        />
      </div>
      <div className="sc-narrow">
        <Text variant="caption">Estrecho (consulta de contenedor): los enlaces pasan a un menú.</Text>
        <Topbar
          label="Principal (estrecho)"
          brand={{ label: 'Maestro, inicio', href: '#' }}
          items={folderItems}
          current={a}
          onNavigate={go(setA)}
          actions={<AccountMenu name="Alex Rivera" items={accountItems(theme, setTheme)} />}
        />
      </div>
    </Section>
  );
}

function SidebarSection({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const [c, setC] = useState('inbox');
  const [d, setD] = useState('fenix');
  const footer = (
    <AccountMenu
      name="Alex Rivera"
      detail="alex@example.com"
      showName
      placement="top-start"
      items={accountItems(theme, setTheme)}
    />
  );
  return (
    <Section id="org-sidebar" title="Sidebar · barra y folder, raíl recordado (D3)">
      <div className="sc-side-row">
        <div className="sc-side-frame">
          <Sidebar
            label="Secciones (barra)"
            storageKey="maestro.sc.sidebar.bar"
            sections={sideSections}
            current={c}
            onNavigate={go(setC)}
            header={<Text variant="label">Morse</Text>}
            footer={footer}
          />
          <div className="sc-side-main">
            <Card title={`«${c}»`}>Indicador: fondo redondeado + barra en el borde inicial.</Card>
          </div>
        </div>
        <div className="sc-side-frame" data-folder>
          <Sidebar
            label="Secciones (folder)"
            variant="folder"
            storageKey="maestro.sc.sidebar.folder"
            sections={sideSections}
            current={d}
            onNavigate={go(setD)}
            header={<Text variant="label">Morse</Text>}
            footer={footer}
          />
          <div className="sc-side-main m-folder-content">
            <Card title={`«${d}»`}>
              La pestaña activa se une al contenido con filetes inversos (referencia 2 girada 90°).
            </Card>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CalendarSection() {
  return (
    <Section id="org-calendar" title="Calendario">
      <Row label="Marzo, con un evento">
        <Calendar
          today={{ year: 2026, month: 3, day: 15 }}
          events={[{ date: { year: 2026, month: 3, day: 15 }, label: 'Cierre' }]}
        />
      </Row>
      <Row label="Rango">
        <Calendar
          mode="range"
          today={{ year: 2026, month: 3, day: 15 }}
          defaultValue={{ start: { year: 2026, month: 3, day: 10 }, end: { year: 2026, month: 3, day: 14 } }}
        />
      </Row>
    </Section>
  );
}

function ToolbarSection() {
  return (
    <Section id="org-toolbar" title="Toolbar">
      <Toolbar label="Formato">
        <Button variant="ghost">Negrita</Button>
        <Button variant="ghost">Cursiva</Button>
        <ToolbarSeparator />
        <IconButton icon="plus" label="Añadir" />
      </Toolbar>
    </Section>
  );
}

function SheetSection() {
  return (
    <Section id="org-sheet" title="Sheet">
      <Sheet trigger={<Button>Filtros</Button>} title="Filtros" side="bottom">
        <Text variant="body-sm">Solo abiertas</Text>
      </Sheet>
    </Section>
  );
}

function StatesSection() {
  return (
    <Section id="org-states" title="Estados">
      <Row label="Lista">
        <SkeletonPreset preset="list" />
      </Row>
      <Row label="Tarjeta">
        <SkeletonPreset preset="card" />
      </Row>
      <Row label="Tabla">
        <SkeletonPreset preset="table-row" />
      </Row>
      <Row label="Formulario">
        <SkeletonPreset preset="form" />
      </Row>
      <StateBoundary status="ready">
        <Card title="Facturas">12 emitidas</Card>
      </StateBoundary>
      <StateBoundary status="empty" title="Sin facturas" />
    </Section>
  );
}

function TableSection() {
  const invoices = [
    { id: '1', client: 'Ana', total: 1200 },
    { id: '2', client: 'Luis', total: 80 },
    { id: '3', client: 'Marta', total: 340 },
  ];
  return (
    <Section id="org-table" title="Tabla">
      <Table
        label="Facturas"
        columns={[
          {
            id: 'client',
            header: 'Cliente',
            sortable: true,
            sortValue: (row) => row.client,
            cell: (row) => row.client,
          },
          {
            id: 'total',
            header: 'Total',
            unit: '€',
            numeric: true,
            sortable: true,
            sortValue: (row) => row.total,
            cell: (row) => row.total,
          },
        ]}
        rows={invoices}
        getRowId={(row) => row.id}
        actions={(row) => <IconButton icon="settings" label={`Editar ${row.client}`} />}
      />
    </Section>
  );
}

function CommandSection() {
  return (
    <Section id="org-commands" title="Comandos">
      <CommandPalette
        recent={['clients']}
        commands={[
          { id: 'invoice', label: 'Nueva factura', group: 'Crear', shortcut: ['mod', 'N'], perform: () => {} },
          { id: 'clients', label: 'Clientes', group: 'Ir', perform: () => {} },
          { id: 'settings', label: 'Ajustes', group: 'Ir', perform: () => {} },
        ]}
      />
    </Section>
  );
}

function BottomNavSection() {
  return (
    <Section id="org-bottom-nav" title="Navegación inferior">
      <BottomNav
        label="Principal"
        defaultValue="home"
        items={[
          { id: 'home', label: 'Inicio', icon: 'home', href: '#inicio' },
          { id: 'search', label: 'Buscar', icon: 'search', href: '#buscar', badge: 3 },
          { id: 'bell', label: 'Avisos', icon: 'bell', href: '#avisos' },
          { id: 'user', label: 'Cuenta', icon: 'user', href: '#cuenta' },
        ]}
      />
    </Section>
  );
}

function EmptySection() {
  return (
    <Section id="org-empty" title="Estado vacío">
      <Row label="Vacío">
        <EmptyState
          title="Aún no hay proyectos"
          description="Un proyecto agrupa facturas y equipo. Crea el primero."
          action={<Button iconStart="plus">Crear proyecto</Button>}
          secondary={<Link href="#ejemplo">Ver un ejemplo</Link>}
        />
      </Row>
      <Row label="Sin resultados">
        <EmptyState
          variant="no-results"
          title="Ningún proyecto coincide"
          description="Prueba con otras palabras o quita los filtros."
          onClear={() => {}}
        />
      </Row>
      <Row label="Error">
        <EmptyState
          variant="error"
          title="No se pudieron cargar los proyectos"
          description="Revisa la conexión e inténtalo de nuevo."
          action={<Button>Reintentar</Button>}
        />
      </Row>
      <Row label="Sin conexión">
        <EmptyState variant="offline" title="Estás sin conexión" description="Los cambios se guardan al volver." />
      </Row>
      <Row label="Sin permiso">
        <EmptyState
          variant="no-permission"
          title="No tienes acceso"
          description="Pide acceso a quien administra el espacio."
          action={<Button variant="outline">Solicitar acceso</Button>}
        />
      </Row>
    </Section>
  );
}

/** Full page: Topbar (folder) + Sidebar (folder) + content, with a NotchPanel making room in the content. */
export function AppDemo({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  const [top, setTop] = useState('overview');
  const [side, setSide] = useState('home');
  const [mode, setMode] = useState('focus');
  const main = useRef<HTMLElement>(null);
  return (
    <div className="sc-app">
      <Topbar
        label="Principal"
        brand={{ label: 'Maestro, inicio', href: '?', icon: 'compass' }}
        items={folderItems}
        endItems={folderEnd}
        current={top}
        onNavigate={go(setTop)}
        joinTo={main}
        actions={
          <>
            <Button size="sm" shape="pill" variant="soft" iconStart="plus">
              Crear
            </Button>
            <AccountMenu name="Alex Rivera" items={accountItems(theme, setTheme)} />
          </>
        }
      />
      <div className="sc-app-body">
        <Sidebar
          label="Secciones"
          variant="folder"
          sections={sideSections}
          current={side}
          onNavigate={go(setSide)}
          joinTo={main}
          footer={
            <AccountMenu
              name="Alex Rivera"
              detail="alex@example.com"
              showName
              placement="top-start"
              items={accountItems(theme, setTheme)}
            />
          }
        />
        <main ref={main} className="sc-app-main m-folder-content">
          <ScrollMeter />
          <div className="sc-app-head">
            <Text variant="heading" as="h1">
              {folderItems.find((i) => i.id === top)?.label} ·{' '}
              {sideSections.flatMap((x): { id: string; label: string }[] => x.items).find((i) => i.id === side)?.label}
            </Text>
            <NotchPanel
              side="end"
              at="45%"
              label="Modo de trabajo"
              caption={modes.find((m) => m.value === mode)?.label}
              trigger={
                <Button size="sm" variant="outline" iconStart="moon">
                  Modo
                </Button>
              }
            >
              <NotchModes label="Modo de trabajo" modes={modes} value={mode} onValueChange={setMode} />
            </NotchPanel>
          </div>
          <div className="sc-grid">
            <Card title="Pendientes">3 facturas por cobrar · 4.820 €</Card>
            <Card title="Este trimestre">12 emitidas · 21.300 €</Card>
            <Card title="Clientes">Acme, Globex, Initech</Card>
          </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}

function DangerZoneSection() {
  const [status, setStatus] = useState('Intacto');
  return (
    <Section id="danger-zone" title="DangerZone">
      <DangerZone
        title="Eliminar proyecto"
        description="Esta acción elimina definitivamente todos los despliegues, entornos y registros."
        actionLabel="Eliminar proyecto"
        confirmText="maestro-prod"
        holdToConfirm
        onConfirm={() => setStatus('Confirmado')}
      />
      <Text variant="caption" color="secondary">
        Estado: {status}
      </Text>
    </Section>
  );
}
