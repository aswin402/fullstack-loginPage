# Express.js + MongoDB backend

### Enable ES Modules in your project

In your backend/package.json, add this line:

```json
{
  "type": "module"
}
```
should look like this
```json
{
  "name": "backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "ts-node-dev server.ts"
  }
}
```

### And also

Install missing type declarations

`npm install --save-dev @types/cors`

### Database setup

using mongoose we have to create mongodb database collection named **USER** in backend

-- backend -> model -> usermodel.ts (database connection using mongoose and declare the schema(database structure))

then export user object from usermodel.ts then use it on server.ts


### Server

Enables:

cors() → allows cross-origin requests (important for frontend like React).

express.json() → parses JSON request bodies.
