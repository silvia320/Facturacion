import { EntityMeta } from '../../shared/crud/entity-meta';

export const FACTURA_META: EntityMeta = {
    "labelProp":  "Numero",
    "columns":  [
                    {
                        "input":  "number",
                        "auto":  true,
                        "kind":  "int",
                        "label":  "Id",
                        "pk":  true,
                        "prop":  "Id",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  true
                    },
                    {
                        "input":  "text",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Numero",
                        "pk":  false,
                        "prop":  "Numero",
                        "defaultValue":  null,
                        "max":  20,
                        "fkRoute":  null,
                        "required":  true
                    },
                    {
                        "input":  "date",
                        "auto":  false,
                        "kind":  "date",
                        "label":  "Fecha emision",
                        "pk":  false,
                        "prop":  "FechaEmision",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "date",
                        "auto":  false,
                        "kind":  "date",
                        "label":  "Fecha vencimiento",
                        "pk":  false,
                        "prop":  "FechaVencimiento",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "int",
                        "label":  "Cliente",
                        "pk":  false,
                        "prop":  "ClienteId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "cliente",
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "int",
                        "label":  "Forma pago",
                        "pk":  false,
                        "prop":  "FormaPagoId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "forma-pago",
                        "required":  true
                    },
                    {
                        "input":  "text",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Estado",
                        "pk":  false,
                        "prop":  "Estado",
                        "defaultValue":  null,
                        "max":  15,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Subtotal",
                        "pk":  false,
                        "prop":  "Subtotal",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Descuento",
                        "pk":  false,
                        "prop":  "Descuento",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Impuestos",
                        "pk":  false,
                        "prop":  "Impuestos",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Total",
                        "pk":  false,
                        "prop":  "Total",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "textarea",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Observaciones",
                        "pk":  false,
                        "prop":  "Observaciones",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    }
                ],
    "children":  [
                     {
                         "label":  "Factura detalle",
                         "path":  "factura-detalle",
                         "fk":  "FacturaId",
                         "route":  "factura-detalle"
                     }
                 ],
    "route":  "factura",
    "pk":  "Id",
    "title":  "Factura",
    "singular":  "Factura"
};