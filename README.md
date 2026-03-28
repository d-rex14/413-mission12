# Bookstore App – IS 413 Mission #11

## Project Structure

```
BookstoreApp/
├── BookstoreAPI/          # ASP.NET Core 8 Web API
│   ├── Controllers/
│   │   └── BooksController.cs
│   ├── Data/
│   │   └── BookstoreContext.cs
│   ├── Models/
│   │   └── Book.cs
│   ├── Bookstore.sqlite
│   ├── appsettings.json
│   └── Program.cs
└── bookstore-client/      # React + TypeScript + Vite frontend
    └── src/
        ├── components/
        │   └── BookList.tsx
        ├── App.tsx
        └── main.tsx
```

## How to Run

### 1. Backend (ASP.NET Core API)

```bash
cd BookstoreAPI
dotnet run
```

The API will run at `http://localhost:5000`.

### 2. Frontend (React)

```bash
cd bookstore-client
npm install
npm run dev
```

The app will run at `http://localhost:5173`.

## Features

- Lists all books from the Bookstore.sqlite database
- **Pagination** – defaults to 5 books per page
- **Adjustable page size** – choose 5, 10, or 25 per page
- **Sort by title** – toggle A–Z / Z–A
- Styled with Bootstrap 5

## API Endpoint

```
GET /api/books?page=1&pageSize=5&sortAsc=true
```

Returns:
```json
{
  "totalCount": 16,
  "page": 1,
  "pageSize": 5,
  "books": [ ... ]
}
```
