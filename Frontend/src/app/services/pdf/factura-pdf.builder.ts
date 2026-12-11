import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Cliente } from '../../../types/cliente';
import { Factura } from '../../../types/factura';
import { FacturaDetalle } from '../../../types/factura-detalle';

type Rgb = [number, number, number];
type DocTabla = jsPDF & { lastAutoTable: { finalY: number } };

export interface LineaFactura {
  codigo: string;
  detalle: FacturaDetalle;
}

export interface DatosFactura {
  factura: Factura;
  cliente: Cliente;
  tipoIdentificacion: string;
  formaPago: string;
  lineas: LineaFactura[];
}

export interface FilaListado {
  factura: Factura;
  cliente: string;
  formaPago: string;
}

export const EMISOR = {
  nombre: 'IMANTECH S.A.S.',
  identificacion: 'NIT / RUC 1003224563-001',
  direccion: 'Calle Modesto Jaramillo, Ibarra, Ecuador',
  contacto: 'Tel. +593 0988826216  |  facturacion@imantech.com'
};

const AZUL: Rgb = [30, 64, 175];
const AZUL_SUAVE: Rgb = [235, 240, 252];
const FILA_ALTERNA: Rgb = [246, 248, 252];
const GRIS: Rgb = [100, 108, 120];
const LINEA: Rgb = [220, 224, 230];
const TINTA: Rgb = [30, 34, 40];
const MARGEN = 15;

export function moneda(valor: number | null | undefined): string {
  return '$ ' + (valor ?? 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function importe(v: number | null | undefined): string {
  return (v ?? 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function numero(valor: number | null | undefined): string {
  return (valor ?? 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function fecha(valor: string | null | undefined): string {
  if (!valor) { return ''; }
  const [y, m, d] = valor.slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

function ahora(): string {
  const n = new Date();
  const p = (v: number) => String(v).padStart(2, '0');
  return `${p(n.getDate())}/${p(n.getMonth() + 1)}/${n.getFullYear()} ${p(n.getHours())}:${p(n.getMinutes())}`;
}

function pie(doc: DocTabla, izquierda: string): void {
  const ancho = doc.internal.pageSize.getWidth();
  const alto = doc.internal.pageSize.getHeight();
  const paginas = doc.getNumberOfPages();
  for (let p = 1; p <= paginas; p++) {
    doc.setPage(p);
    doc.setDrawColor(...LINEA);
    doc.setLineWidth(0.2);
    doc.line(MARGEN, alto - 14, ancho - MARGEN, alto - 14);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...GRIS);
    doc.text(izquierda, MARGEN, alto - 9);
    doc.text(`Generado ${ahora()}`, ancho / 2, alto - 9, { align: 'center' });
    doc.text(`Pagina ${p} de ${paginas}`, ancho - MARGEN, alto - 9, { align: 'right' });
  }
}

function marcaDeAgua(doc: DocTabla, texto: string): void {
  const ancho = doc.internal.pageSize.getWidth();
  const alto = doc.internal.pageSize.getHeight();
  const paginas = doc.getNumberOfPages();
  for (let p = 1; p <= paginas; p++) {
    doc.setPage(p);
    doc.setGState(doc.GState({ opacity: 0.14 }));
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(90);
    doc.setTextColor(200, 40, 40);
    doc.text(texto, ancho / 2 - 62, alto / 2 + 52, { angle: 35 });
    doc.setGState(doc.GState({ opacity: 1 }));
  }
}

function agruparImpuestos(lineas: FacturaDetalle[]): { porcentaje: number; base: number; impuesto: number }[] {
  const grupos = new Map<number, { porcentaje: number; base: number; impuesto: number }>();
  for (const l of lineas) {
    const porcentaje = l.PorcentajeImpuesto ?? 0;
    const g = grupos.get(porcentaje) ?? { porcentaje, base: 0, impuesto: 0 };
    g.base += l.Subtotal ?? 0;
    g.impuesto += l.ValorImpuesto ?? 0;
    grupos.set(porcentaje, g);
  }
  return [...grupos.values()].sort((a, b) => a.porcentaje - b.porcentaje);
}

export function construirFactura(d: DatosFactura): jsPDF {
  const f = d.factura;
  const c = d.cliente;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' }) as DocTabla;
  const ancho = doc.internal.pageSize.getWidth();
  const alto = doc.internal.pageSize.getHeight();
  const derecha = ancho - MARGEN;
  const estado = f.Estado ?? 'BORRADOR';

  doc.setFillColor(...AZUL);
  doc.rect(0, 0, ancho, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...TINTA);
  doc.text(EMISOR.nombre, MARGEN, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...GRIS);
  doc.text([EMISOR.identificacion, EMISOR.direccion, EMISOR.contacto], MARGEN, 26);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...AZUL);
  doc.text('FACTURA', derecha, 21, { align: 'right' });
  doc.setFontSize(11);
  doc.setTextColor(...TINTA);
  doc.text(`No. ${f.Numero}`, derecha, 28, { align: 'right' });

  const yInfo = 38;
  doc.setFillColor(...AZUL_SUAVE);
  doc.roundedRect(MARGEN, yInfo, ancho - 2 * MARGEN, 16, 2, 2, 'F');
  const bloques: [string, string][] = [
    ['FECHA DE EMISION', fecha(f.FechaEmision)],
    ['VENCIMIENTO', fecha(f.FechaVencimiento) || '-'],
    ['FORMA DE PAGO', d.formaPago],
    ['ESTADO', estado]
  ];
  const columna = (ancho - 2 * MARGEN) / bloques.length;
  bloques.forEach(([etiqueta, valor], i) => {
    const x = MARGEN + 4 + i * columna;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...GRIS);
    doc.text(etiqueta, x, yInfo + 6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...TINTA);
    doc.text(valor, x, yInfo + 12);
  });

  let y = 62;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...AZUL);
  doc.text('FACTURAR A', MARGEN, y);
  doc.setDrawColor(...AZUL);
  doc.setLineWidth(0.4);
  doc.line(MARGEN, y + 1.5, derecha, y + 1.5);
  y += 7;
  doc.setFontSize(11);
  doc.setTextColor(...TINTA);
  doc.text(c.Nombre, MARGEN, y);
  const datos = [
    `${d.tipoIdentificacion}: ${c.Identificacion}`,
    c.Direccion,
    c.Telefono ? `Tel. ${c.Telefono}` : null,
    c.Email
  ].filter((x): x is string => !!x);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...GRIS);
  doc.text(datos, MARGEN, y + 5);
  y += 5 + datos.length * 4 + 5;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGEN, right: MARGEN, bottom: 22 },
    head: [['#', 'Codigo', 'Descripcion', 'Cant.', 'P. unitario', 'Descuento', 'Imp. %', 'Total']],
    body: d.lineas.map((l, i) => [
      i + 1,
      l.codigo,
      l.detalle.Descripcion,
      numero(l.detalle.Cantidad),
      importe(l.detalle.PrecioUnitario),
      importe(l.detalle.Descuento),
      `${numero(l.detalle.PorcentajeImpuesto)}%`,
      importe(l.detalle.Total)
    ]),
    theme: 'striped',
    styles: { fontSize: 9, cellPadding: 2.2, textColor: TINTA, valign: 'middle' },
    headStyles: { fillColor: AZUL, textColor: 255, fontSize: 8.5, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: FILA_ALTERNA },
    columnStyles: {
      0: { cellWidth: 9, halign: 'center' },
      1: { cellWidth: 22 },
      3: { cellWidth: 15, halign: 'right' },
      4: { cellWidth: 25, halign: 'right' },
      5: { cellWidth: 23, halign: 'right' },
      6: { cellWidth: 15, halign: 'right' },
      7: { cellWidth: 27, halign: 'right' }
    },
    didParseCell: h => {
      if (h.section === 'head' && h.column.index >= 3) { h.cell.styles.halign = 'right'; }
      if (h.section === 'head' && h.column.index === 0) { h.cell.styles.halign = 'center'; }
    }
  });

  let yResumen = doc.lastAutoTable.finalY + 8;
  if (yResumen + 48 > alto - 20) {
    doc.addPage();
    yResumen = 20;
  }

  autoTable(doc, {
    startY: yResumen,
    margin: { left: MARGEN, right: ancho - MARGEN - 84 },
    tableWidth: 84,
    head: [['Tarifa', 'Base', 'Impuesto']],
    body: agruparImpuestos(d.lineas.map(l => l.detalle)).map(g => [
      `${numero(g.porcentaje)}%`,
      moneda(g.base),
      moneda(g.impuesto)
    ]),
    theme: 'grid',
    styles: { fontSize: 8.5, cellPadding: 1.8, textColor: TINTA, lineColor: LINEA, lineWidth: 0.2 },
    headStyles: { fillColor: AZUL_SUAVE, textColor: AZUL, fontStyle: 'bold' },
    columnStyles: { 0: { cellWidth: 18 }, 1: { halign: 'right' }, 2: { halign: 'right' } },
    didParseCell: h => {
      if (h.section === 'head' && h.column.index > 0) { h.cell.styles.halign = 'right'; }
    }
  });
  const finImpuestos = doc.lastAutoTable.finalY;

  autoTable(doc, {
    startY: yResumen,
    margin: { left: derecha - 80, right: MARGEN },
    tableWidth: 80,
    body: [
      ['Subtotal', moneda((f.Subtotal ?? 0) + (f.Descuento ?? 0))],
      ['Descuento', `- ${moneda(f.Descuento)}`],
      ['Impuestos', moneda(f.Impuestos)],
      ['TOTAL', moneda(f.Total)]
    ],
    theme: 'plain',
    styles: { fontSize: 9.5, cellPadding: 2, textColor: TINTA },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 28 }, 1: { halign: 'right' } },
    didParseCell: h => {
      if (h.row.index === 3) {
        h.cell.styles.fillColor = AZUL;
        h.cell.styles.textColor = 255;
        h.cell.styles.fontStyle = 'bold';
        h.cell.styles.fontSize = 11;
      }
    }
  });

  y = Math.max(finImpuestos, doc.lastAutoTable.finalY) + 10;

  if (f.Observaciones) {
    const texto = doc.splitTextToSize(f.Observaciones, ancho - 2 * MARGEN) as string[];
    if (y + 10 + texto.length * 4 > alto - 20) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...AZUL);
    doc.text('OBSERVACIONES', MARGEN, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...GRIS);
    doc.text(texto, MARGEN, y + 5);
  }

  if (estado === 'ANULADA') { marcaDeAgua(doc, 'ANULADA'); }
  pie(doc, `Factura No. ${f.Numero}`);
  return doc;
}

export function construirListado(filas: FilaListado[], filtro: string): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' }) as DocTabla;
  const ancho = doc.internal.pageSize.getWidth();
  const derecha = ancho - MARGEN;

  doc.setFillColor(...AZUL);
  doc.rect(0, 0, ancho, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...AZUL);
  doc.text('Reporte de facturas', MARGEN, 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...GRIS);
  doc.text(EMISOR.nombre, derecha, 17, { align: 'right' });
  doc.text(EMISOR.identificacion, derecha, 22, { align: 'right' });
  const detalle = [`Registros: ${filas.length}`];
  if (filtro) { detalle.push(`Busqueda: "${filtro}"`); }
  doc.text(detalle.join('    |    '), MARGEN, 27);

  const vigentes = filas.filter(r => r.factura.Estado !== 'ANULADA');
  const suma = (k: 'Subtotal' | 'Descuento' | 'Impuestos' | 'Total'): number =>
    vigentes.reduce((acc, r) => acc + (r.factura[k] ?? 0), 0);

  autoTable(doc, {
    startY: 32,
    margin: { left: MARGEN, right: MARGEN, bottom: 22 },
    head: [['No.', 'Emision', 'Vencimiento', 'Cliente', 'Forma de pago', 'Estado', 'Subtotal', 'Descuento', 'Impuestos', 'Total']],
    body: filas.map(r => [
      r.factura.Numero,
      fecha(r.factura.FechaEmision),
      fecha(r.factura.FechaVencimiento),
      r.cliente,
      r.formaPago,
      r.factura.Estado ?? '',
      moneda(r.factura.Subtotal),
      moneda(r.factura.Descuento),
      moneda(r.factura.Impuestos),
      moneda(r.factura.Total)
    ]),
    foot: [[
      { content: 'Totales (sin facturas anuladas)', colSpan: 6, styles: { halign: 'right' } },
      moneda(suma('Subtotal')),
      moneda(suma('Descuento')),
      moneda(suma('Impuestos')),
      moneda(suma('Total'))
    ]],
    showFoot: 'lastPage',
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 2, textColor: TINTA, valign: 'middle' },
    headStyles: { fillColor: AZUL, textColor: 255, fontStyle: 'bold' },
    footStyles: { fillColor: AZUL_SUAVE, textColor: AZUL, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: FILA_ALTERNA },
    columnStyles: {
      6: { halign: 'right' },
      7: { halign: 'right' },
      8: { halign: 'right' },
      9: { halign: 'right' }
    },
    didParseCell: h => {
      if (h.section === 'head' && h.column.index >= 6) { h.cell.styles.halign = 'right'; }
    }
  });

  pie(doc, 'Reporte de facturas');
  return doc;
}
