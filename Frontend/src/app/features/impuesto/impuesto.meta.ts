import { EntityMeta } from '../../shared/crud/entity-meta';

export const IMPUESTO_META: EntityMeta = {
    "labelProp":  "Nombre",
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
                        "label":  "Nombre",
                        "pk":  false,
                        "prop":  "Nombre",
                        "defaultValue":  null,
                        "max":  60,
                        "fkRoute":  null,
                        "required":  true
                    },
                    {
                        "input":  "number",
                        "auto":  false,
                        "kind":  "decimal",
                        "label":  "Porcentaje",
                        "pk":  false,
                        "prop":  "Porcentaje",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  true
                    }
                ],
    "children":  [
                     {
                         "label":  "Producto",
                         "path":  "producto",
                         "fk":  "ImpuestoId",
                         "route":  "producto"
                     },
                     {
                         "label":  "Factura detalle",
                         "path":  "factura-detalle",
                         "fk":  "ImpuestoId",
                         "route":  "factura-detalle"
                     }
                 ],
    "route":  "impuesto",
    "pk":  "Id",
    "title":  "Impuesto",
    "singular":  "Impuesto"
};