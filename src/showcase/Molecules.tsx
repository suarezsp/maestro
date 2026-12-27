import { useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  IconButton,
  Input,
  ScrollArea,
  Select,
  SkipLink,
  Text,
  Textarea,
} from '../components/01-atoms';
import {
  Accordion,
  Alert,
  Breadcrumbs,
  BulkBar,
  Card,
  Combobox,
  DatePicker,
  DateRangePicker,
  Field,
  FileUpload,
  Menu,
  OtpInput,
  Pagination,
  Popover,
  Rating,
  GooeyActions,
  GooeyMorph,
  GooeySearch,
  SearchField,
  SegmentedControl,
  Stepper,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TagInput,
  Toaster,
  toast,
  useSelection,
} from '../components/02-molecules';
import { Dialog } from '../components/03-organisms';
import { Row, Section } from './parts';

export function Molecules() {
  return (
    <>
      <FieldSection />
      <TabsSection />
      <SegmentedSection />
      <ToastSection />
      <AlertSection />
      <MenuSection />
      <DialogSection />
      <ScrollMeterSection />
      <CardSection />
      <AccordionSection />
      <PaginationSection />
      <BreadcrumbsSection />
      <StepperSection />
      <DateSection />
      <UploadSection />
      <OtpSection />
      <ComboSection />
      <TagSection />
      <RatingSection />
      <BulkSection />
      <SearchSection />
      <GooeySection />
      <Toaster />
    </>
  );
}

function FieldSection() {
  const [email, setEmail] = useState('ana@');
  const [touched, setTouched] = useState(true);
  const error =
    touched && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
      ? 'Falta el dominio: escribe un correo como ana@empresa.es'
      : undefined;
  return (
    <Section id="mol-field" title="Field (D2)">
      <div className="sc-grid">
        <Field hint="Como aparece en el DNI">
          <Input label="Nombre completo" />
        </Field>
        <Field hint="Te enviaremos la factura aquí" error={error} required>
          <Input
            label="Correo"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
          />
        </Field>
        <Field success="IBAN verificado">
          <Input label="IBAN" defaultValue="ES91 2100 0418 4502 0005 1332" />
        </Field>
        <Field hint="Lo usamos para calcular el IVA">
          <Select
            label="País"
            options={[
              { value: 'es', label: 'España' },
              { value: 'pt', label: 'Portugal' },
              { value: 'fr', label: 'Francia' },
            ]}
          />
        </Field>
        <Field hint="Máximo 140 caracteres">
          <Textarea label="Nota para el cliente" optional maxLength={140} />
        </Field>
      </div>
    </Section>
  );
}

function TabsSection() {
  return (
    <Section id="mol-tabs" title="Tabs (D2 · Flip)">
      <Tabs defaultValue="summary">
        <TabList label="Proyecto">
          <Tab value="summary" icon="info">
            Resumen
          </Tab>
          <Tab
            value="invoices"
            end={
              <Badge size="sm" tone="accent">
                12
              </Badge>
            }
          >
            Facturas
          </Tab>
          <Tab value="people" icon="user">
            Equipo
          </Tab>
          <Tab value="archive" disabled>
            Archivo
          </Tab>
          <Tab value="settings" icon="settings">
            Ajustes del proyecto
          </Tab>
        </TabList>
        <TabPanel value="summary">
          <Text variant="body-sm">Resumen del proyecto: 3 facturas pendientes.</Text>
        </TabPanel>
        <TabPanel value="invoices">
          <Text variant="body-sm">12 facturas emitidas este trimestre.</Text>
        </TabPanel>
        <TabPanel value="people">
          <Text variant="body-sm">Ana, Luis y Marta.</Text>
        </TabPanel>
        <TabPanel value="archive">
          <Text variant="body-sm">Archivo.</Text>
        </TabPanel>
        <TabPanel value="settings">
          <Text variant="body-sm">Ajustes.</Text>
        </TabPanel>
      </Tabs>
      <Tabs defaultValue="a" size="sm" tone="success">
        <TabList label="Estado">
          <Tab value="a">Pagadas</Tab>
          <Tab value="b">Pendientes</Tab>
          <Tab value="c">Vencidas</Tab>
        </TabList>
      </Tabs>
    </Section>
  );
}

function SegmentedSection() {
  return (
    <Section id="mol-segmented" title="SegmentedControl (D2)">
      <Row label="single">
        <SegmentedControl
          label="Periodo"
          defaultValue="week"
          options={[
            { value: 'day', label: 'Día' },
            { value: 'week', label: 'Semana' },
            { value: 'month', label: 'Mes' },
            { value: 'year', label: 'Año' },
          ]}
        />
        <SegmentedControl
          label="Vista"
          size="sm"
          options={[
            { value: 'grid', label: 'Cuadrícula', icon: 'star', iconOnly: true },
            { value: 'list', label: 'Lista', icon: 'user', iconOnly: true },
            { value: 'cal', label: 'Calendario', icon: 'clock', iconOnly: true },
          ]}
        />
        <SegmentedControl
          label="Tema"
          size="lg"
          motion="expressive"
          defaultValue="light"
          options={[
            { value: 'light', label: 'Claro', icon: 'sun' },
            { value: 'dark', label: 'Oscuro', icon: 'moon' },
          ]}
        />
      </Row>
      <Row label="multiple">
        <SegmentedControl
          type="multiple"
          label="Días laborables"
          defaultValue={['l', 'x']}
          options={['L', 'M', 'X', 'J', 'V'].map((d) => ({ value: d.toLowerCase(), label: d }))}
        />
      </Row>
      <Row label="block">
        <div style={{ inlineSize: '100%', maxInlineSize: '28rem' }}>
          <SegmentedControl
            block
            label="Plan"
            tone="accent"
            defaultValue="pro"
            options={[
              { value: 'free', label: 'Gratis' },
              { value: 'pro', label: 'Pro' },
              { value: 'team', label: 'Equipo' },
            ]}
          />
        </div>
      </Row>
    </Section>
  );
}

function ToastSection() {
  return (
    <Section id="mol-toast" title="Toast · Toaster (U19)">
      <Row label="trigger">
        <Button variant="soft" onClick={() => toast('Borrador guardado')}>
          Neutral
        </Button>
        <Button
          variant="soft"
          tone="success"
          onClick={() => toast.success('Factura enviada', { description: 'Ana recibirá un correo con el PDF.' })}
        >
          Éxito
        </Button>
        <Button
          variant="soft"
          tone="warning"
          onClick={() =>
            toast('Factura archivada', {
              action: { label: 'Deshacer', onClick: () => toast.info('Factura restaurada') },
            })
          }
        >
          Con deshacer
        </Button>
        <Button
          variant="soft"
          tone="danger"
          onClick={() => toast.error('No se pudo sincronizar', { description: 'Lo reintentaremos en 1 minuto.' })}
        >
          Error
        </Button>
        <Button variant="ghost" onClick={() => toast.dismiss()}>
          Cerrar todas
        </Button>
      </Row>
    </Section>
  );
}

function AlertSection() {
  return (
    <Section id="mol-alert" title="Aviso">
      <Row label="En línea">
        <Alert tone="success" title="Factura enviada">
          El cliente la recibirá en unos minutos.
        </Alert>
        <Alert tone="warning" dismissible title="Queda 1 día">
          La factura vence mañana.
        </Alert>
        <Alert tone="danger" title="No se envió" action={<Button size="sm">Reintentar</Button>}>
          Revisa el correo del cliente.
        </Alert>
      </Row>
      <Row label="Banner">
        <Alert variant="banner" tone="info">
          Mantenimiento el domingo de 02:00 a 04:00.
        </Alert>
      </Row>
    </Section>
  );
}

function MenuSection() {
  return (
    <Section id="mol-menu" title="Menu · Popover (D2)">
      <Row label="menu">
        <Menu
          trigger={
            <Button variant="outline" iconEnd="chevron-down">
              Acciones
            </Button>
          }
          items={[
            { id: 'edit', label: 'Editar', icon: 'settings', shortcut: ['mod', 'E'], onSelect: () => toast('Editar') },
            { id: 'dup', label: 'Duplicar', icon: 'copy', shortcut: ['mod', 'D'], onSelect: () => toast('Duplicada') },
            { id: 'send', label: 'Enviar por correo', icon: 'mail', onSelect: () => toast('Enviada') },
            { id: 'lock', label: 'Bloquear', icon: 'lock', disabled: true },
            { type: 'separator', id: 's' },
            { id: 'del', label: 'Eliminar', icon: 'trash', tone: 'danger', onSelect: () => toast.error('Eliminada') },
          ]}
        />
        <Menu
          placement="bottom-end"
          trigger={<IconButton icon="settings" label="Más opciones" variant="ghost" />}
          items={[
            { id: 'a', label: 'Exportar CSV', icon: 'external' },
            { id: 'b', label: 'Imprimir', icon: 'copy' },
          ]}
        />
      </Row>
      <Row label="popover">
        <Popover
          trigger={
            <Button variant="soft" iconStart="info">
              Detalles del IVA
            </Button>
          }
          title="IVA 21 %"
        >
          Tipo general en España. Las facturas a clientes de la UE con NIF-IVA van con inversión del sujeto pasivo.
        </Popover>
      </Row>
    </Section>
  );
}

function DialogSection() {
  return (
    <Section id="mol-dialog" title="Dialog (D3)">
      <Row label="dialog">
        <Dialog
          trigger={<Button variant="outline">Renombrar proyecto</Button>}
          title="Renombrar proyecto"
          description="El nombre aparece en todas las facturas nuevas."
          dismissible={false}
          footer={(close) => (
            <>
              <Button variant="ghost" onClick={close}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  close();
                  toast.success('Proyecto renombrado');
                }}
              >
                Guardar nombre
              </Button>
            </>
          )}
        >
          <Field hint="Entre 3 y 40 caracteres">
            <Input label="Nombre" defaultValue="Acme Corp" />
          </Field>
        </Dialog>
        <Dialog
          tone="danger"
          trigger={
            <Button tone="danger" variant="soft" iconStart="trash">
              Eliminar proyecto
            </Button>
          }
          title="¿Eliminar el proyecto?"
          description="Se borrarán 42 facturas y su historial. No se puede deshacer."
          footer={(close) => (
            <>
              <Button variant="ghost" onClick={close}>
                Cancelar
              </Button>
              <Button
                tone="danger"
                importantAction
                iconStart="trash"
                onConfirm={() => {
                  close();
                  toast.error('Proyecto eliminado');
                }}
              >
                Mantén para eliminar
              </Button>
            </>
          )}
        />
      </Row>
    </Section>
  );
}

function CardSection() {
  return (
    <Section id="mol-card" title="Card (D2)">
      <div className="sc-grid">
        <Card
          href="#mol-card"
          eyebrow="Proyecto · Industria"
          title="Acme Corp"
          description="12 facturas este trimestre, 3 pendientes de cobro."
          footer={
            <>
              <Badge tone="warning" icon="clock">
                3 pendientes
              </Badge>
              <Avatar size="sm" name="Ana Pérez" />
            </>
          }
          actions={<IconButton icon="star" label="Marcar como favorito" variant="ghost" size="sm" />}
        />
        <Card
          eyebrow="Resumen"
          title="Cobrado en diciembre"
          description="18.420 € · +12 % frente a noviembre."
          footer={
            <Badge tone="success" icon="check">
              Al día
            </Badge>
          }
        />
        <Card tone="info" title="Novedad" description="Ya puedes exportar a Facturae 3.2.2." />
      </div>
    </Section>
  );
}

function AccordionSection() {
  return (
    <Section id="mol-accordion" title="Accordion (D2 · interpolate-size)">
      <Accordion
        type="single"
        defaultOpen={['a']}
        items={[
          {
            id: 'a',
            title: '¿Cómo emito una factura?',
            content: 'Desde Proyectos → Facturas → Nueva. El número se asigna al emitirla.',
          },
          {
            id: 'b',
            title: '¿Puedo anular una factura emitida?',
            content: 'Sí, con una factura rectificativa. La original se conserva.',
          },
          {
            id: 'c',
            title: '¿Qué pasa con las facturas a la UE?',
            content: 'Si el cliente tiene NIF-IVA, se aplica inversión del sujeto pasivo.',
          },
          { id: 'd', title: 'Integración bancaria (próximamente)', content: '—', disabled: true },
        ]}
      />
    </Section>
  );
}

function BreadcrumbsSection() {
  const items = [
    { id: 'home', label: 'Inicio', href: '#home' },
    { id: 'work', label: 'Proyectos', href: '#work' },
    { id: 'one', label: 'Fenix', href: '#fenix' },
    { id: 'here', label: 'Facturas' },
  ];
  return (
    <Section id="mol-breadcrumbs" title="Breadcrumbs (D2)">
      <Row label="Ruta">
        <Breadcrumbs items={items} />
      </Row>
      <div className="sc-narrow">
        <Text variant="caption">Estrecho: el medio pasa a un menú.</Text>
        <Breadcrumbs items={items} />
      </div>
    </Section>
  );
}

function StepperSection() {
  const steps = [
    { id: 'cuenta', label: 'Cuenta', description: 'Ya creada' },
    { id: 'datos', label: 'Datos' },
    { id: 'pago', label: 'Pago' },
  ];
  return (
    <Section id="mol-stepper" title="Pasos">
      <Row label="Con ventaja">
        <Stepper steps={steps} />
      </Row>
      <Row label="Vertical">
        <Stepper steps={steps} orientation="vertical" value="pago" />
      </Row>
    </Section>
  );
}

function DateSection() {
  const today = { year: 2026, month: 3, day: 15 };
  return (
    <Section id="mol-date" title="Fecha">
      <Row label="Escribir o elegir">
        <DatePicker label="Fecha de la factura" name="fecha" today={today} />
      </Row>
      <Row label="Rango">
        <DateRangePicker
          label="Periodo"
          today={today}
          defaultValue={{ start: { year: 2026, month: 3, day: 9 }, end: today }}
        />
      </Row>
    </Section>
  );
}

function UploadSection() {
  return (
    <Section id="mol-upload" title="Subir archivos">
      <FileUpload
        label="Suelta las facturas"
        hint="PDF o imagen, hasta 2 MB."
        accept="image/*,.pdf"
        onUpload={async (_file, { onProgress }) => {
          onProgress(100);
        }}
      />
    </Section>
  );
}

function OtpSection() {
  return (
    <Section id="mol-otp" title="Código">
      <OtpInput label="Código de acceso" name="otp" cooldown={30} onResend={() => {}} onComplete={() => {}} />
    </Section>
  );
}

function ComboSection() {
  const options = [
    { value: 'es', label: 'España', group: 'Europa' },
    { value: 'fr', label: 'Francia', group: 'Europa' },
    { value: 'mx', label: 'México', group: 'América' },
  ];
  return (
    <Section id="mol-combo" title="Combobox">
      <Row label="Uno">
        <Combobox label="País" options={options} />
      </Row>
      <Row label="Varios">
        <Combobox label="Países" options={options} multiple creatable />
      </Row>
    </Section>
  );
}

function TagSection() {
  return (
    <Section id="mol-tags" title="Etiquetas">
      <TagInput
        label="Correos"
        defaultValue={['ana@morse.es']}
        suggestions={[{ value: 'luis', label: 'luis@morse.es' }]}
      />
    </Section>
  );
}

function RatingSection() {
  return (
    <Section id="mol-rating" title="Valoración">
      <Row label="Editable">
        <Rating label="Nota" defaultValue={3} />
      </Row>
      <Row label="Mitades">
        <Rating label="Nota con mitades" half defaultValue={2.5} />
      </Row>
      <Row label="Lectura">
        <Rating label="Nota media" readOnly value={4} />
      </Row>
    </Section>
  );
}

function BulkSection() {
  const people = ['Ana', 'Luis', 'Marta'];
  const selection = useSelection({ ids: people });
  return (
    <Section id="mol-bulk" title="Selección">
      <Row label="Filas">
        {people.map((name) => (
          <Checkbox
            key={name}
            label={name}
            checked={selection.isSelected(name)}
            onCheckedChange={() => selection.toggle(name, false)}
          />
        ))}
      </Row>
      <BulkBar
        count={selection.selected.length}
        onClear={selection.clear}
        actions={[
          { id: 'archive', label: 'Archivar', onSelect: () => {} },
          { id: 'del', label: `Eliminar ${selection.selected.length}`, tone: 'danger', onSelect: () => {} },
        ]}
      />
    </Section>
  );
}

function PaginationSection() {
  return (
    <Section id="mol-pagination" title="Pagination (D2)">
      <Row label="20 páginas">
        <Pagination count={20} defaultPage={7} />
      </Row>
      <Row label="5 · sm">
        <Pagination count={5} size="sm" />
      </Row>
    </Section>
  );
}

function SearchSection() {
  return (
    <Section id="mol-search" title="SearchField (D2 · Flip)">
      <Row label="field">
        <SearchField label="Buscar facturas" defaultValue="alas" onSearch={(v) => toast(`Buscando «${v}»`)} />
      </Row>
      <Row label="collapsible">
        <SearchField label="Buscar clientes" collapsible />
      </Row>
    </Section>
  );
}

function GooeySection() {
  const [last, setLast] = useState('—');
  const actions = [
    { id: 'file', label: 'Nuevo archivo', icon: 'plus' as const, onSelect: () => setLast('Nuevo archivo') },
    { id: 'folder', label: 'Nueva carpeta', icon: 'folder' as const, onSelect: () => setLast('Nueva carpeta') },
    { id: 'image', label: 'Añadir imagen', icon: 'star' as const, onSelect: () => setLast('Añadir imagen') },
  ];
  return (
    <Section id="mol-gooey" title="Gooey · acciones, morph-move y botón → buscador">
      <Row label="GooeyActions">
        <div className="sc-gooey-stage">
          <GooeyActions label="Crear" actions={actions} direction="up" />
          <GooeyActions label="Crear (derecha)" actions={actions} direction="end" />
          <GooeyActions label="Crear (expresivo)" actions={actions} direction="down" motion="expressive" />
        </div>
        <Text variant="body-sm">Última acción: {last}</Text>
      </Row>
      <Row label="GooeyMorph">
        <GooeyMorph
          label="Vista"
          defaultValue="list"
          options={[
            { value: 'list', label: 'Lista' },
            { value: 'board', label: 'Tablero' },
            { value: 'cal', label: 'Calendario' },
          ]}
        />
        <GooeyMorph
          label="Vista expresiva"
          motion="expressive"
          defaultValue="day"
          options={[
            { value: 'day', label: 'Día' },
            { value: 'week', label: 'Semana' },
            { value: 'month', label: 'Mes' },
          ]}
        />
      </Row>
      <Row label="GooeySearch">
        <div className="sc-gooey-search-slot">
          <GooeySearch label="Buscar facturas" />
        </div>
        <div className="sc-gooey-search-slot">
          <GooeySearch label="Buscar clientes" motion="expressive" />
        </div>
      </Row>
      <Text variant="body-sm">
        Solo las formas (blobs) pasan por el filtro goo; iconos y textos están en una capa encima, nítidos. El filtro se
        activa únicamente durante el movimiento y se apaga con movimiento reducido o data-motion="none".
      </Text>
    </Section>
  );
}

const manyItems = Array.from({ length: 24 }, (_, i) => ({
  id: `m${i}`,
  label: `Cliente ${String(i + 1).padStart(2, '0')}`,
  icon: 'user' as const,
}));
const manyTabs = [
  'Resumen',
  'Facturas',
  'Presupuestos',
  'Clientes',
  'Proveedores',
  'Informes',
  'Impuestos',
  'Bancos',
  'Ajustes',
  'Archivo',
];

function ScrollMeterSection() {
  return (
    <Section id="mol-scroll-meter" title="ScrollMeter · el scroll es una barra fina arriba">
      <Text variant="body-sm" tone="secondary">
        Sin barras nativas: cada contenedor con scroll muestra una barra fina en su borde superior que se llena de
        izquierda a derecha (de derecha a izquierda en RTL) con el progreso. Se oculta si no hay desbordamiento. CSS
        scroll-driven (<code>animation-timeline</code>) con respaldo rAF; solo <code>transform: scaleX</code>.
      </Text>
      <Row label="ScrollArea">
        <ScrollArea label="Notas" maxHeight="10rem">
          {Array.from({ length: 10 }, (_, i) => (
            <Text key={i} variant="body-sm">
              Entrada {i + 1}: panel público con ScrollMeter integrado.
            </Text>
          ))}
        </ScrollArea>
      </Row>
      <Row label="SkipLink">
        <div id="atom-skip-link" style={{ position: 'relative', minBlockSize: '3rem' }}>
          <SkipLink href="#sc-skip-target">Saltar al contenido</SkipLink>
          <Text variant="body-sm">
            Oculto hasta recibir el foco con Tab; entonces aparece en la esquina superior inicial y lleva el foco al
            contenido principal. <span id="sc-skip-target" tabIndex={-1} />
          </Text>
        </div>
      </Row>
      <Row label="textarea">
        <div className="sc-scroll-meter-slot">
          <Textarea
            label="Crece de 2 a 5 líneas"
            minRows={2}
            maxRows={5}
            id="sm-textarea"
            defaultValue={'Línea 1\nLínea 2\nLínea 3\nLínea 4\nLínea 5\nLínea 6\nLínea 7\nLínea 8\nLínea 9\nLínea 10'}
          />
        </div>
      </Row>
      <Row label="menu · dialog">
        <Menu
          trigger={
            <Button variant="outline" iconEnd="chevron-down" data-sm="menu">
              Muchos clientes
            </Button>
          }
          items={manyItems}
        />
        <Dialog
          trigger={
            <Button variant="outline" data-sm="dialog">
              Condiciones largas
            </Button>
          }
          title="Condiciones del servicio"
          description="Desplázate: la barra superior marca cuánto llevas leído."
          footer={(close) => <Button onClick={close}>Entendido</Button>}
        >
          {Array.from({ length: 26 }, (_, i) => (
            <Text key={i} variant="body-sm">
              {i + 1}. Cláusula de ejemplo: las facturas se emiten dentro de los cinco días hábiles siguientes a la
              prestación del servicio.
            </Text>
          ))}
        </Dialog>
      </Row>
      <Row label="tabs (scroll horizontal)">
        <div className="sc-scroll-meter-tabs">
          <Tabs defaultValue="Resumen">
            <TabList label="Secciones">
              {manyTabs.map((t) => (
                <Tab key={t} value={t}>
                  {t}
                </Tab>
              ))}
            </TabList>
          </Tabs>
        </div>
      </Row>
    </Section>
  );
}
