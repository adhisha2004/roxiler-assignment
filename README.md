# Roxiler Backend Challenge

A Node.js + Express (TypeScript) + PostgreSQL backend with:
- JWT Authentication
- Role-based Authorization (USER / OWNER / ADMIN)
- Stores, Transactions, Ratings modules

---

## 🚀 Setup (Local)

1) **Install dependencies**
```bash
npm install
```

2) **Create `.env`** (in the same folder as `package.json`)
```env
PORT=5000
JWT_SECRET=your_secret_key
DB_URL=postgres://user:password@localhost:5432/your_db_name
```

3) **Run the server**
```bash
npm run dev
```
Default URL: `http://localhost:5000`

> If you are in a monorepo, make sure you are inside the **server** folder (the one that contains `package.json`).

---

## 🔑 1) Authentication APIs

### Register
```
POST /auth/register
```
**Body**
```json
{
  "name": "Test User",
  "email": "test@gmail.com",
  "password": "123456",
  "role": "USER"   // USER | OWNER | ADMIN
}
```

### Login
```
POST /auth/login
```
**Body**
```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```
**Response**
```json
{
  "user": { "id": 1, "email": "test@gmail.com", "role": "USER" },
  "token": "<JWT_TOKEN>"
}
```

> Use the token for protected routes by setting a header: `Authorization: Bearer <JWT_TOKEN>`

---

## 🏪 2) Store APIs
- `GET /stores` → list all stores  
- `POST /stores` → create a store (OWNER only)

---

## 💰 3) Transaction APIs
- `POST /transactions` → add transaction `{ "storeId": 1, "amount": 500, "type": "CREDIT" }`  
- `GET /transactions` → list all  
- `GET /transactions/store/:id` → list one store’s transactions

---

## ⭐ 4) Rating APIs
- `POST /ratings/:storeId` → submit rating (USER only)  
- `GET /ratings/store/:id/average` → average rating  
- `GET /ratings/store/:id/users` → list users who rated

---

## 👥 5) Role Routes (Authorization Demo)
- `GET /user`  → require role USER  
- `GET /owner` → require role OWNER  
- `GET /admin` → require role ADMIN

**Sample success responses**
```json
{ "message": "User router working!" }
{ "message": "Owner router working!" }
{ "message": "Admin router working!" }
```

---

## 📸 Where to Paste Screenshots (Checklist)

Create a folder `screenshots/` next to this README and save images with these names:
- `auth-register.png`
- `auth-login.png`
- `stores-list.png`
- `stores-create.png`
- `tx-create.png`
- `tx-list.png`
- `tx-by-store.png`
- `rating-add.png`
- `rating-average.png`
- `rating-users.png`
- `role-user.png`
- `role-owner.png`
- `role-admin.png`

Then embed them below:

### Auth
- Register → ![Auth Register](screenshots/auth-register.png)  
- Login → ![Auth Login](screenshots/auth-login.png)

### Stores
- List → ![Stores List](screenshots/stores-list.png)  
- Create → ![Create Store](screenshots/stores-create.png)

### Transactions
- Add → ![Add Tx](screenshots/tx-create.png)  
- List all → ![List Tx](screenshots/tx-list.png)  
- By store → ![Tx By Store](screenshots/tx-by-store.png)

### Ratings
- Add → ![Add Rating](screenshots/rating-add.png)  
- Average → ![Avg Rating](screenshots/rating-average.png)  
- Users → ![Users Rated](screenshots/rating-users.png)

### Role Routes
- User → ![User Route](screenshots/role-user.png)  
- Owner → ![Owner Route](screenshots/role-owner.png)  
- Admin → ![Admin Route](screenshots/role-admin.png)

---

## ✅ Final Status (tick as you finish)

- [x] Auth (register + login)
- [x] Stores (list + create)
- [x] Transactions (add + list + by store)
- [x] Ratings (add + average + users)
- [x] Role routes (user/owner/admin)

**Completed on:** 9 Sept 2025

---

## 🧰 Troubleshooting

- **`npm run dev` says package.json not found** → You’re in the wrong folder. `cd` into the folder that contains `package.json` (e.g., `roxiler-challenge/server`).  
- **401 Unauthorized** → You forgot the `Authorization` header or pasted an expired token. Login again and copy a fresh token.  
- **Images not showing in README** → Confirm files exist in `screenshots/` and names match exactly (case-sensitive on GitHub). Commit the images too.

---
