# Finance API

Teaching API for Flutter students using Node.js, TypeScript, Express and Aiven MySQL.

## APIs

| Method | URL | Purpose |
|---|---|---|
| `POST` | `/api/register` | Register user |
| `POST` | `/api/login` | Login user |
| `GET` | `/api/expenses?userId=1` | Get expenses for user |
| `POST` | `/api/expenses` | Add expense |
| `PUT` | `/api/expenses/:id` | Edit expense |

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Update `.env` with Aiven password before running.

## Environment Variables

```env
PORT=3000
DB_HOST=mysql-19e02cc5-shariqh311-9c73.a.aivencloud.com
DB_PORT=27448
DB_USER=avnadmin
DB_PASSWORD=replace_with_aiven_password
DB_NAME=student_finance_app
DB_SSL=true
```

## Request Examples

### Register

```http
POST /api/register
Content-Type: application/json

{
  "name": "Ali",
  "email": "ali@test.com",
  "password": "123456"
}
```

### Login

```http
POST /api/login
Content-Type: application/json

{
  "email": "ali@test.com",
  "password": "123456"
}
```

### Get Expenses

```http
GET /api/expenses?userId=1
```

### Add Expense

```http
POST /api/expenses
Content-Type: application/json

{
  "userId": 1,
  "title": "Food",
  "amount": 1200,
  "location": "Islamabad",
  "expenseDate": "2026-09-20"
}
```

### Edit Expense

```http
PUT /api/expenses/1
Content-Type: application/json

{
  "userId": 1,
  "title": "Food updated",
  "amount": 1500,
  "location": "Islamabad",
  "expenseDate": "2026-09-20"
}
```

## Deploy On Render

1. Push this `finance_api` folder to GitHub.
2. Open Render.
3. Create **New Web Service**.
4. Connect GitHub repo.
5. Root directory:

```text
finance_api
```

6. Build command:

```bash
npm install && npm run build
```

7. Start command:

```bash
npm start
```

8. Add environment variables from `.env.example`.
9. Deploy.

After deploy, your API base URL will look like:

```text
https://your-service-name.onrender.com
```

Flutter will call:

```text
https://your-service-name.onrender.com/api/login
https://your-service-name.onrender.com/api/register
https://your-service-name.onrender.com/api/expenses
```

## Flutter HTTP Example

Add package:

```bash
flutter pub add http
```

Login example:

```dart
final response = await http.post(
  Uri.parse('https://your-service-name.onrender.com/api/login'),
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({
    'email': email,
    'password': password,
  }),
);
```
