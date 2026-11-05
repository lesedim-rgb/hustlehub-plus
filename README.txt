 HustleHub+ — Part 1: Secure Foundations

 1. Project Overview

HustleHub+ is a secure freelance marketplace platform designed to connect clients with freelancers. Freelancers will eventually be able to advertise services, while clients will be able to browse and book those services.

The platform will also record financial transactions generated from bookings and provide freelancers with information about income earned and estimated tax obligations.

Part 1 focuses on establishing the secure backend foundation of the platform. The backend has been developed using Node.js and Express and currently provides user registration, authentication, JWT-based protected routes, input validation, role-based access control foundations, HTTPS, rate limiting, secure error handling and file-based user storage.

Future parts will extend the system with MongoDB, React, gig management, bookings, transactions, financial dashboards, automated CI/CD and additional security controls.

---

 2. Intended Users

HustleHub+ has three main user roles:

### Client

Clients will be able to:

* Register and authenticate.
* Browse freelancer services.
* Book gigs.
* Generate simulated transaction records.

### Freelancer

Freelancers will be able to:

* Register and authenticate.
* Create and manage gigs.
* Receive bookings.
* Track income.
* View estimated tax obligations.

### Administrator

Administrators will eventually be responsible for:

* Managing users.
* Managing marketplace content.
* Monitoring platform activity.
* Performing administrative functions.

Administrator privileges are not available through public registration. The registration endpoint only permits client and freelancer roles.

---

 3. Technologies Used

### Backend

* Node.js
* Express
* JavaScript
* JSON Web Tokens
* bcryptjs
* Express Validator
* Helmet
* CORS
* Express Rate Limit

### Storage

Part 1 uses a local JSON file for user storage.

MongoDB will be introduced during a later part of the project.

### Testing

* Postman
* Jest
* Supertest

---
 4. Architecture

The application follows the MERN architecture that will be expanded throughout the project.

The current Part 1 implementation consists primarily of the Node.js and Express backend. React and MongoDB are represented as future components of the complete system.

The architecture contains a security boundary between the external client and the HustleHub+ backend. HTTPS/TLS protects communication between the client and server.

Security controls include:

* HTTPS/TLS
* JWT authentication
* Password hashing
* Input validation
* Input sanitisation
* Role-based access control
* Rate limiting
* Security headers
* Controlled error responses
* Environment variables
* Restricted CORS configuration

---
 5. Architecture Diagram

The architecture diagram is available in:

`architecture/architecture.png`

The diagram shows the React frontend, Node.js/Express API, security controls, current file-based storage and the future MongoDB component.

---

6. Backend Structure

The backend follows a modular structure.

```text
backend/
├── certs/
├── src/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── utils/
├── tests/
├── .env
├── .env.example
├── .gitignore
└── package.json
```

### Controllers

Controllers contain application logic for handling requests.

The authentication controller manages:

* User registration
* User login
* Password verification
* JWT generation

### Middleware

Middleware provides reusable security and request-processing functionality.

Examples include:

* JWT authentication
* Role checking
* Input validation
* Error handling

### Routes

Routes define the API endpoints exposed by the backend.

### Services

The user service handles reading and writing user information to the local JSON file.

### Data

The `users.json` file is the temporary data store used for Part 1.

---

7. API Endpoints

| Method | Endpoint               | Authentication   | Description                   |
| ------ | ---------------------- | ---------------- | ----------------------------- |
| GET    | `/api/health`          | No               | Checks API availability       |
| POST   | `/api/auth/register`   | No               | Registers a user              |
| POST   | `/api/auth/login`      | No               | Authenticates a user          |
| GET    | `/api/protected`       | JWT              | Demonstrates protected access |
| GET    | `/api/client-area`     | JWT + Client     | Client-only endpoint          |
| GET    | `/api/freelancer-area` | JWT + Freelancer | Freelancer-only endpoint      |
| GET    | `/api/admin-area`      | JWT + Admin      | Admin-only endpoint           |

---

 8. User Registration

A user can register by sending a POST request to:

`/api/auth/register`

Example:

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123",
    "role": "client"
}
```

The server validates the supplied information before processing the request.

The password is never stored directly.

Instead, it is converted into a bcrypt password hash.

The response also excludes the password and password hash.

---

 9. Password Hashing

Passwords are protected using bcrypt.

When a user registers, the supplied password is processed using:

```javascript
bcrypt.hash(password, 12)
```

Only the resulting password hash is stored.

During login, the supplied password is compared against the stored hash using:

```javascript
bcrypt.compare(password, user.passwordHash)
```

This means that the application does not need to store plaintext passwords.

Storing plaintext passwords would create a major security risk because anyone who gains access to the user data would immediately be able to see users' passwords.

Password hashing provides an additional layer of protection because the original password is not directly stored.

---

 10. JWT Authentication

After successful authentication, HustleHub+ generates a JSON Web Token.

The token contains non-sensitive information such as:

* User ID
* User role

The token is signed using a secret stored in an environment variable.

The JWT secret is not hard-coded into the source code.

Example:

```env
JWT_SECRET=your_secure_jwt_secret_here
```

The token also has an expiration period.

Protected endpoints require:

```text
Authorization: Bearer <JWT>
```

The authentication middleware validates the JWT on every protected request.

Invalid or expired tokens are rejected.

---

 11. Input Validation and Sanitisation

All registration and login input is validated before application processing.

Registration validation checks:

* Name
* Email
* Password
* Role

Password requirements include:

* Minimum length
* Maximum length
* Uppercase character
* Lowercase character
* Number

Email addresses are validated and normalised.

The role is restricted to:

* `client`
* `freelancer`

A user cannot publicly register as an administrator.

Invalid requests return HTTP 400 responses instead of being processed.

---

12. HTTPS / TLS

The Part 1 backend is served over HTTPS.

A locally generated SSL certificate and private key are used for development.

The server uses Node.js's HTTPS module.

The application is accessed through:

`https://localhost:5000`

HTTPS is important because it encrypts communication between the client and backend.

Without HTTPS, sensitive information such as login credentials and authentication tokens could potentially be intercepted while travelling across a network.

The SSL private key is excluded from Git using `.gitignore`.

---

 13. Secure Error Handling

The application uses centralised error handling.

Internal details such as:

* Stack traces
* File paths
* Environment variables
* Database information
* Configuration details

are not returned to API clients.

For example, an internal server error returns a controlled message:

```json
{
    "success": false,
    "message": "An internal server error occurred."
}
```

Authentication errors are also intentionally generic.

For example, an incorrect login returns:

```json
{
    "success": false,
    "message": "Invalid email or password."
}
```

This prevents unnecessary information from being exposed to attackers.

---

 14. Security Headers

Helmet is used to provide additional HTTP security headers.

The application also disables Express's `X-Powered-By` header:

```javascript
app.disable("x-powered-by");
```

This reduces unnecessary information disclosure about the underlying technology.

---

15. Rate Limiting

Rate limiting is implemented using `express-rate-limit`.

A general API rate limit is applied to requests.

A stricter rate limit is applied to authentication endpoints.

This reduces the risk of attackers repeatedly submitting login requests in an attempt to guess credentials.

---

16. CORS

CORS is configured to allow requests from known local frontend development origins.

The backend allows:

```text
http://localhost:3000
http://localhost:5173
```

Other origins are rejected.

This configuration can be changed when the React frontend is deployed.

---

 17. Role-Based Access Control

The backend contains role-based access control middleware.

The supported roles are:

* Client
* Freelancer
* Admin

Users cannot select the administrator role during public registration.

The role is included in the authenticated user's JWT.

Protected endpoints check the authenticated user's role before granting access.

For example, the freelancer endpoint requires:

```text
freelancer
```

while the admin endpoint requires:

```text
admin
```

This provides the foundation for the complete RBAC implementation in later parts.

---

 18. Testing

Testing was performed using Postman.

The Postman collection is located at:

```text
postman/HustleHub-Part1.postman_collection.json
```

The collection contains tests for:

### Successful registration

A valid user can register successfully.

Expected status:

```text
201 Created
```

### Invalid registration

Invalid names, email addresses and passwords are rejected.

Expected status:

```text
400 Bad Request
```

### Duplicate registration

Attempting to register an existing email address is rejected.

Expected status:

```text
409 Conflict
```

### Admin registration

Public registration of an administrator is rejected.

Expected status:

```text
400 Bad Request
```

### Successful login

Valid credentials generate a JWT.

Expected status:

```text
200 OK
```

### Invalid login

Invalid credentials are rejected.

Expected status:

```text
401 Unauthorized
```

### Protected route without JWT

Requests without authentication are rejected.

Expected status:

```text
401 Unauthorized
```

### Protected route with JWT

A valid JWT allows access to the protected endpoint.

Expected status:

```text
200 OK
```

### Role restriction

A client attempting to access a freelancer or administrator endpoint is rejected.

Expected status:

```text
403 Forbidden
```

---

 19. Automated Tests

Automated tests are implemented using Jest and Supertest.

Tests cover:

* Health endpoint
* Input validation
* Authentication requirements

Tests can be executed with:

```bash
npm test
```

---


 20 Environment Variables

The application uses environment variables for configuration.

Example:

```env
PORT=5000
JWT_SECRET=your_secure_jwt_secret_here
JWT_EXPIRES_IN=1h
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

The actual `.env` file is excluded from Git.

The `.env.example` file is provided as a configuration template.

---
 
21 GitHub Repository

GitHub repository:

`INSERT GITHUB REPOSITORY LINK HERE`

---

* Docker containerisation
* Frontend containerisation
* CI/CD
* Automated frontend testing
* Automated backend testing
* Automated API testing
* Security scanning
* Monitoring
* Logging
* Further security hardening

---

 22. Security Summary

Security was considered during the initial design rather than added after implementation.

The main security controls implemented in Part 1 are:

| Security Control              | Implementation                        |
| ----------------------------- | ------------------------------------- |
| Password protection           | bcrypt hashing                        |
| Authentication                | JWT                                   |
| JWT validation                | Authentication middleware             |
| Token expiry                  | JWT expiration                        |
| Input validation              | Express Validator                     |
| Input sanitisation            | Trim/normalisation/validation         |
| HTTPS                         | Node.js HTTPS server                  |
| Security headers              | Helmet                                |
| Rate limiting                 | Express Rate Limit                    |
| CORS                          | Restricted origins                    |
| Error handling                | Centralised middleware                |
| Role access                   | RBAC middleware                       |
| Secret protection             | Environment variables                 |
| Private key protection        | `.gitignore`                          |
| Sensitive response protection | Password/hash excluded from responses |

The combination of these controls provides a secure foundation for the later HustleHub+ marketplace functionality.
