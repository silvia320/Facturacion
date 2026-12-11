using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace Facturacion.Extensions;

public static class DbErrors
{
    public static string Describe(DbUpdateException ex) => (ex.InnerException as PostgresException)?.SqlState switch
    {
        PostgresErrorCodes.UniqueViolation => "Ya existe un registro con ese valor (campo unico).",
        PostgresErrorCodes.ForeignKeyViolation => "Operacion no permitida: el registro tiene datos relacionados o la relacion no existe.",
        PostgresErrorCodes.NotNullViolation => "Falta un campo obligatorio.",
        PostgresErrorCodes.StringDataRightTruncation => "Un texto supera el largo permitido.",
        _ => "No se pudo guardar los cambios."
    };
}