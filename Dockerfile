FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY src/Facturacion/Facturacion.csproj src/Facturacion/
RUN dotnet restore src/Facturacion/Facturacion.csproj
COPY src/ src/
RUN dotnet publish src/Facturacion/Facturacion.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "Facturacion.dll"]