import { EntityMeta } from '../../shared/crud/entity-meta';

export const CLIENTE_META: EntityMeta = {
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
                        "input":  "number",
                        "auto":  false,
                        "kind":  "int",
                        "label":  "Tipo identificacion",
                        "pk":  false,
                        "prop":  "TipoIdentificacionId",
                        "defaultValue":  null,
                        "max":  null,
                        "fkRoute":  "tipo-identificacion",
                        "required":  true
                    },
                    {
                        "input":  "text",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Identificacion",
                        "pk":  false,
                        "prop":  "Identificacion",
                        "defaultValue":  null,
                        "max":  20,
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
                        "input":  "email",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Email",
                        "pk":  false,
                        "prop":  "Email",
                        "defaultValue":  null,
                        "max":  120,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "text",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Telefono",
                        "pk":  false,
                        "prop":  "Telefono",
                        "defaultValue":  null,
                        "max":  30,
                        "fkRoute":  null,
                        "required":  false
                    },
                    {
                        "input":  "textarea",
                        "auto":  false,
                        "kind":  "string",
                        "label":  "Direccion",
                        "pk":  false,
                        "prop":  "Direccion",
                        "defaultValue":  null,
                        "max":  250,
                        "fkRoute":  null,
                        "required":  false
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
                         "label":  "Factura",
                         "path":  "factura",
                         "fk":  "ClienteId",
                         "route":  "factura"
                     }
                 ],
    "route":  "cliente",
    "pk":  "Id",
    "title":  "Cliente",
    "singular":  "Cliente"
};