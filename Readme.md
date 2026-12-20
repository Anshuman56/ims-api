# IMS API

IMS is a project where an admin can assign task to interns where intern can submit the link of there work when it completed.

## How to Run It Locally

```bash
git clone https://github.com/Anshuman56/ims-api
cd img-api
npm install
create the .env file similar to .env.example
node seed.js
node server.js
```

- You have to first run the node seed.js to create the admin. you don't need to run seed.js for every time it's one time only.

## API Endpoints

| Method | Path              | Auth required | What it does                                              |
| ------ | ----------------- | ------------- | --------------------------------------------------------- |
| GET    | `/`               | No            | It will show the welcome page.                            |
| POST   | `/api/auth/login` | No            | Log in and receive an authentication token                |
| GET    | `/api/auth/me`    | Yes           | Give you the login user data like name, email and user_id |
