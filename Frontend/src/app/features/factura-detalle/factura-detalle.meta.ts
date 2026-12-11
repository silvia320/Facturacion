import { EntityMeta } from '../../shared/crud/entity-meta';

export const FACTURA_DETALLE_META: EntityMeta = {
    "labelProp":  "Descripcion",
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
                        "input":  "number",
                        "auto":  false,
                        "kind":  "int",
                        "label":  "Factura",
                        "pk":  false,
                        "prop":  "FacturaId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "factura",
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "int",
                        "label":  "Producto",
                        "pk":  false,
                        "prop":  "ProductoId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "producto",
                        "required":  true
                    },
                    {
                        "input":  "textarea",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Descripcion",
                        "pk":  false,
                        "prop":  "Descripcion",
                        "defaultValue":  null,
                        "max":  250,
                        "fkRoute":  null,
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Cantidad",
                        "pk":  false,
                        "prop":  "Cantidad",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Precio unitario",
                        "pk":  false,
                        "prop":  "PrecioUnitario",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  true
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
                        "kind":  "int",
                        "label":  "Impuesto",
                        "pk":  false,
                        "prop":  "ImpuestoId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "impuesto",
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Porcentaje impuesto",
                        "pk":  false,
                        "prop":  "PorcentajeImpuesto",
                        "defaultValue":  null,
                        "max":  null,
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
                        "label":  "Valor impuesto",
                        "pk":  false,
                        "prop":  "ValorImpuesto",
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
                    }
                ],
    "children":  [

                 ],
    "route":  "factura-detalle",
    "pk":  "Id",
    "title":  "Factura detalle",
    "singular":  "Factura detalle"
};