# CloudVault API

A REST API built with Node.js and Express that serves vault items (notes and links) from an in-memory array. This is the Week 1 task of the SkillMe Backend Engineer internship.

## Features

- Retrieve all vault items
- Retrieve a single item by ID
- Filter items by type (`note` or `link`)
- View the number of notes and links
- Error response for items that do not exist

## Tech Stack

- Node.js
- Express

## Getting Started

### Prerequisites

Node.js and npm installed.

### Installation

```bash
git clone https://github.com/NeoSageCodes/cloud-vault-skillme.git
cd cloud_vault_skillme
npm install
```

### Run the server

```bash
node server.js
```

The server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Confirms the API is running |
| GET | `/api/items` | Returns all items |
| GET | `/api/items/:id` | Returns one item by ID |
| GET | `/api/items?type=note` | Returns only notes |
| GET | `/api/items?type=link` | Returns only links |
| GET | `/api/stats` | Returns the count of notes and links |

## Example Responses

`GET /api/items/1`

```json
{
  "message": "Item found",
  "data": {
    "id": 1,
    "title": "A backend",
    "type": "note",
    "content": "Backend is not for the weak"
  }
}
```

`GET /api/items/999` (status 404)

```json
{
  "error": "Item not found"
}
```

## Author

***✨ NeoSageCodes ✨***
