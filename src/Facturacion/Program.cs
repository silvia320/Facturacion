using FluentValidation;
using Facturacion.Application;
using Facturacion.Extensions;
using Facturacion.Infrastructure;

try { DotNetEnv.Env.NoClobber().TraversePath().Load(); } catch (FileNotFoundException) { }

ValidatorOptions.Global.LanguageManager.Culture = new System.Globalization.CultureInfo("es");

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers(options =>
{
    options.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
    options.Filters.Add<ApiExceptionFilter>();
}).AddJsonOptions(o =>
{
    o.JsonSerializerOptions.PropertyNamingPolicy = null;
    o.JsonSerializerOptions.DictionaryKeyPolicy = null;
});

builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddJwtSecurity(builder.Configuration);
builder.Services.AddFrontCors(builder.Configuration);
builder.Services.AddApiSwagger();

var app = builder.Build();

await app.ApplyMigrationsAsync();

app.UseSwagger();
app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "Facturacion API v1"));

app.UseCors("Front");
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/", () => Results.Redirect("/swagger")).ExcludeFromDescription();
app.MapControllers();

app.Run();