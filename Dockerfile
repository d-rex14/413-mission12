# ── Frontend (Vite + React) ───────────────────────────────────────────────
FROM node:20-alpine AS frontend
WORKDIR /src/bookstore-client

COPY bookstore-client/package.json ./
RUN npm install

COPY bookstore-client/ ./
RUN npm run build

# ── API publish ─────────────────────────────────────────────────────────────
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY BookstoreAPI/BookstoreAPI.csproj ./BookstoreAPI/
RUN dotnet restore ./BookstoreAPI/BookstoreAPI.csproj

COPY BookstoreAPI/ ./BookstoreAPI/
RUN test -f BookstoreAPI/Bookstore.sqlite || (echo "ERROR: Add Bookstore.sqlite to BookstoreAPI/ (BYU Box link in instructions.md / README)." && exit 1)

COPY --from=frontend /src/bookstore-client/dist ./BookstoreAPI/wwwroot/

RUN dotnet publish ./BookstoreAPI/BookstoreAPI.csproj -c Release -o /app/publish /p:UseAppHost=false \
    && cp BookstoreAPI/Bookstore.sqlite /app/publish/

# ── Runtime ─────────────────────────────────────────────────────────────────
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

# Default when PORT / WEBSITES_PORT are unset (local Docker). Program.cs binds 0.0.0.0 using those env vars on Azure.
ENV ASPNETCORE_URLS=http://0.0.0.0:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "BookstoreAPI.dll"]
