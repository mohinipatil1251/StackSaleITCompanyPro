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

COPY backend/StackSale.Domain/StackSale.Domain.csproj StackSale.Domain/
COPY backend/StackSale.Application/StackSale.Application.csproj StackSale.Application/
COPY backend/StackSale.Infrastructure/StackSale.Infrastructure.csproj StackSale.Infrastructure/
COPY backend/StackSale.Api/StackSale.Api.csproj StackSale.Api/
RUN dotnet restore StackSale.Api/StackSale.Api.csproj

COPY backend/ .
RUN dotnet publish StackSale.Api/StackSale.Api.csproj -c Release -o /app/publish --no-restore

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

ENTRYPOINT ["dotnet", "StackSale.Api.dll"]
