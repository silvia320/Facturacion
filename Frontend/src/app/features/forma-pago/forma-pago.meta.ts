import { EntityMeta } from '../../shared/crud/entity-meta';

export const FORMA_PAGO_META: EntityMeta = {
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
                    }
                ],
    "children":  [
                     {
                         "label":  "Factura",
                         "path":  "factura",
                         "fk":  "FormaPagoId",
                         "route":  "factura"
                     }
                 ],
    "route":  "forma-pago",
    "pk":  "Id",
    "title":  "Forma pago",
    "singular":  "Forma pago"
};