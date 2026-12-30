# CloudVault API

A REST API built with Node.js and Express for managing vault items (notes and links). Built as part of the SkillMe Backend Engineer internship.

## Features

- Create, read, update and delete items
- Filter items by type or tag
- View the number of notes and links
- Input validation with clear error messages
- Custom request logger
- Data saved to a JSON file, so it survives server restarts

## Tech Stack

- Node.js
- Express
- File system (`fs`) for JSON storage

## Project Structure

```
├── middleware/
│   ├── logger.js
│   └── validation.js
├── routes/
│   └── items.js
├── controller.js
├── database.json
└── server.js
```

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

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/` | Confirms the API is running | 200 |
| GET | `/api/items` | Returns all items | 200 |
| GET | `/api/items/:id` | Returns one item | 200 |
| GET | `/api/items?type=note` | Filters by type (`note` or `link`) | 200 |
| GET | `/api/items?tag=study` | Filters by tag | 200 |
| GET | `/api/stats` | Counts notes and links | 200 |
| POST | `/api/items` | Creates an item | 201 |
| PUT | `/api/items/:id` | Updates an item | 200 |
| DELETE | `/api/items/:id` | Deletes an item | 200 |

## Request Body

Used by `POST` and `PUT`:

```json
{
  "title": "Express docs",
  "type": "link",
  "content": "https://expressjs.com",
  "tags": ["study"]
}
```

### Validation Rules

| Field | Rule |
|---|---|
| `title` | Required, under 100 characters |
| `type` | Required, `note` or `link` |
| `content` | Required for links and must start with `http` or `https` |
| `tags` | Optional array, set when creating an item |

## Error Responses

| Status | Meaning |
|---|---|
| 400 | Invalid input |
| 404 | Item not found, or no items match the filter |
| 500 | Server error |

## Logging

Each request's time, URL and method are logged.

## Testing

The API was tested with Postman. The exported collection is included in this repository.

## Author

***✨ NeoSageCodes ✨***
