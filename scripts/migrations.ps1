<#
  Uso:  .\scripts\migrations.ps1 -Name AddAlgo
  Crea una migracion nueva en Infrastructure/Persistence/Migrations (despues de cambiar el modelo o regenerar).
  Se aplican solas al arrancar la API (AUTO_MIGRATE=true).
  Equivalente en Visual Studio (Package Manager Console, proyecto por defecto = Facturacion):
        Add-Migration AddAlgo -OutputDir Infrastructure/Persistence/Migrations
#>
param([Parameter(Mandatory = $true)][string]$Name)

$root = Split-Path $PSScriptRoot -Parent
$proj = Join-Path $root 'src\Facturacion\Facturacion.csproj'

dotnet ef migrations add $Name `
    --project $proj --startup-project $proj `
    --context AppDbContext `
    --output-dir Infrastructure/Persistence/Migrations