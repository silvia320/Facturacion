import { EntityMeta } from '../../shared/crud/entity-meta';

export const PRODUCTO_META: EntityMeta = {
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
                        "label":  "Codigo",
                        "pk":  false,
                        "prop":  "Codigo",
                        "defaultValue":  null,
                        "max":  30,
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
                        "max":  150,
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
                        "input":  "checkbox",
                        "auto":  false,
                        "kind":  "bool",
                        "label":  "Activo",
                        "pk":  false,
                        "prop":  "Activo",
                        "defaultValue":  true,
                        "max":  null,
                        "fkRoute":  null,
                        "required":  false
                    }
                ],
    "children":  [
                     {
                         "label":  "Factura detalle",
                         "path":  "factura-detalle",
                         "fk":  "ProductoId",
                         "route":  "factura-detalle"
                     }
                 ],
    "route":  "producto",
    "pk":  "Id",
    "title":  "Producto",
    "singular":  "Producto"
};