import { useState } from 'react';
import {
  AnimatedNumber,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Input,
  Slider,
  TextReveal,
  TextSwap,
} from '../components/01-atoms';
import { AutoHeight, Card, CardStack, DropZone, ImageZoom, View, ViewStack } from '../components/02-molecules';
import { Row, Section } from './parts';

const PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><rect width="640" height="400" fill="#7c5cd6"/><circle cx="470" cy="120" r="54" fill="#f4d35e"/><path d="M0 400 L180 190 L300 300 L420 210 L640 400 Z" fill="#2d1f5e"/></svg>',
  );
const STATES = ['Procesando transacción…', 'Transacción completada', 'Recibo enviado'];

/** Transitions borrowed as ideas from transitions.dev, rebuilt on Maestro tokens (t238u). */
export function Transitions() {
  const [n, setN] = useState(6578);
  const [s, setS] = useState(0);
  const [count, setCount] = useState(1);
  const [reveal, setReveal] = useState(0);
  const [more, setMore] = useState(false);
  const [page, setPage] = useState<{ id: string; dir: 'forward' | 'back' }>({ id: 'list', dir: 'forward' });
  return (
    <Section id="transitions" title="Transitions">
      <Row label="AnimatedNumber">
        <span className="sc-trans-number">
          <AnimatedNumber value={n} locale="es-ES" format={{ style: 'currency', currency: 'EUR' }} />
        </span>
        <Button variant="outline" size="sm" onClick={() => setN((v) => v + 1234)}>
          Sumar
        </Button>
        <Button variant="outline" size="sm" onClick={() => setN((v) => Math.max(0, v - 987))}>
          Restar
        </Button>
      </Row>
      <Row label="TextSwap">
        <TextSwap value={STATES[s]} live />
        <Button variant="outline" size="sm" onClick={() => setS((v) => (v + 1) % STATES.length)}>
          Siguiente estado
        </Button>
      </Row>
      <Row label="Badge pop">
        <Badge key={count} pop tone="danger" variant="solid">
          {count}
        </Badge>
        <Button variant="outline" size="sm" onClick={() => setCount((v) => v + 1)}>
          Nueva notificación
        </Button>
      </Row>
      <Row label="TextReveal">
        <TextReveal key={reveal} lines={['Pull request abierta', 'Revisión pedida a 3 personas']} />
        <Button variant="outline" size="sm" onClick={() => setReveal((v) => v + 1)}>
          Repetir
        </Button>
      </Row>
      <Row label="AvatarGroup">
        <AvatarGroup label="Revisores">
          {['Jane Cooper', 'Ana Ruiz', 'Luis Pardo', 'Marta Gil', 'Iago Vila'].map((name) => (
            <Avatar key={name} name={name} tabIndex={0} />
          ))}
        </AvatarGroup>
      </Row>
      <Row label="ViewStack">
        <ViewStack className="sc-trans-pages" active={page.id} direction={page.dir}>
          <View id="list" aria-label="Lista">
            <p>Facturas pendientes: 12</p>
            <Button size="sm" onClick={() => setPage({ id: 'detail', dir: 'forward' })}>
              Ver detalle
            </Button>
          </View>
          <View id="detail" aria-label="Detalle">
            <p>Factura F-2026-118 · 1.240 €</p>
            <Button variant="outline" size="sm" onClick={() => setPage({ id: 'list', dir: 'back' })}>
              Volver
            </Button>
          </View>
        </ViewStack>
      </Row>
      <Row label="Input clearable">
        <Input
          label="Buscar factura"
          clearable
          defaultValue="Factura marzo cliente demo"
          wrapperClassName="sc-trans-input"
        />
      </Row>
      <Row label="CardStack">
        <CardStack label="Facturas recientes" className="sc-trans-stack">
          <Card title="F-2026-118" description="1.240 € · pagada" />
          <Card title="F-2026-117" description="860 € · pendiente" />
          <Card title="F-2026-116" description="2.310 € · vencida" />
        </CardStack>
      </Row>
      <Row label="AutoHeight">
        <AutoHeight className="sc-trans-autoheight">
          <Card title="Resumen del proyecto" description="Haz clic para ver más o menos detalle.">
            {more && (
              <p>
                Entrega prevista el 20 de enero. Dos revisiones abiertas, una factura pendiente y el informe de
                auditoría en borrador.
              </p>
            )}
            <Button variant="outline" size="sm" onClick={() => setMore((v) => !v)}>
              {more ? 'Ver menos' : 'Ver más'}
            </Button>
          </Card>
        </AutoHeight>
      </Row>
      <Row label="Slider magnético">
        <Slider label="Calidad" defaultValue={25} stops={[0, 25, 50, 75, 100]} format={(v) => v + ' %'} />
      </Row>
      <Row label="ImageZoom">
        <ImageZoom src={PHOTO} alt="Paisaje morado con sol" caption="Paisaje de ejemplo" width={160} height={100} />
      </Row>
      <Row label="DropZone">
        <DropZone label="Foto de portada" className="sc-trans-drop" />
      </Row>
    </Section>
  );
}
