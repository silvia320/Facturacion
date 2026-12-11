import { EntityMeta } from '../../shared/crud/entity-meta';

export const TIPO_IDENTIFICACION_META: EntityMeta = {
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
                        "max":  10,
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
                        "max":  80,
                        "fkRoute":  null,
                        "required":  true
                    }
                ],
    "children":  [
                     {
                         "label":  "Cliente",
                         "path":  "cliente",
                         "fk":  "TipoIdentificacionId",
                         "route":  "cliente"
                     }
                 ],
    "route":  "tipo-identificacion",
    "pk":  "Id",
    "title":  "Tipo identificacion",
    "singular":  "Tipo identificacion"
};