# ===== Stage 1: Build React frontend =====
FROM node:20-alpine AS frontend-build
WORKDIR /frontend
COPY frontend/package.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# ===== Stage 2: Build & publish .NET backend =====
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS backend-build
WORKDIR /src

COPY backend/ITCompanyPro.Domain/ITCompanyPro.Domain.csproj ITCompanyPro.Domain/
COPY backend/ITCompanyPro.Application/ITCompanyPro.Application.csproj ITCompanyPro.Application/
COPY backend/ITCompanyPro.Infrastructure/ITCompanyPro.Infrastructure.csproj ITCompanyPro.Infrastructure/
COPY backend/ITCompanyPro.Api/ITCompanyPro.Api.csproj ITCompanyPro.Api/
RUN dotnet restore ITCompanyPro.Api/ITCompanyPro.Api.csproj

COPY backend/ .
RUN dotnet publish ITCompanyPro.Api/ITCompanyPro.Api.csproj -c Release -o /app/publish --no-restore

# ===== Stage 3: Final runtime image =====
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

# Avoid inotify exhaustion on constrained hosting containers (e.g. Render) —
# use polling instead of FileSystemWatcher for any file providers.
ENV DOTNET_USE_POLLING_FILE_WATCHER=true
ENV ASPNETCORE_ENVIRONMENT=Production

COPY --from=backend-build /app/publish .
COPY --from=frontend-build /frontend/dist ./wwwroot

# Render (and most Docker hosts) inject PORT at runtime — Program.cs reads it,
# this EXPOSE is documentation only and does not fix the port.
EXPOSE 8080

ENTRYPOINT ["dotnet", "ITCompanyPro.Api.dll"]
