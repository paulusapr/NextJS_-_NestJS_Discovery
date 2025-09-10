# Employee Leave Management API

A comprehensive NestJS-based REST API for managing employee leave data with MySQL database integration, JWT authentication, and Swagger documentation.

## 🚀 Features

- **Admin Management**: Complete CRUD operations for admin users with authentication
- **Employee Management**: Full CRUD operations for employee data with leave records
- **Leave Management**: CRUD operations for leave requests with business rule enforcement
- **Authentication**: JWT-based authentication with secure password hashing
- **API Documentation**: Interactive Swagger UI for testing endpoints
- **Validation**: Comprehensive input validation using class-validator
- **Business Rules**: 
  - Maximum 12 leave days per year per employee
  - Only 1 leave request per month per employee
  - Date validation and email uniqueness

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL database server
- Database named `nest_discovery_db` (already created)

## 🛠️ Installation

1. **Install dependencies:**
```bash
npm install --legacy-peer-deps
```

2. **Create environment file:**
```bash
# Create .env file with the following content:
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_NAME=nest_discovery_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=1d
PORT=3001
```

3. **Run database migrations and seed data:**
```bash
# Run migrations to create tables
npm run migration:run

# Seed the database with dummy data
npm run seed

# Or run both commands together
npm run seed:run
```

4. **Start the application:**
```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run start:prod
```

## 🗄️ Database Management

### Migration Commands
```bash
# Generate a new migration based on entity changes
npm run migration:generate -- src/migrations/YourMigrationName

# Create an empty migration file
npm run migration:create -- src/migrations/YourMigrationName

# Run all pending migrations
npm run migration:run

# Revert the last migration
npm run migration:revert

# Drop all tables (use with caution!)
npm run schema:drop

# Sync schema without migrations (development only)
npm run schema:sync
```

### Seeding Commands
```bash
# Seed the database with dummy data
npm run seed

# Run migrations and seed data together
npm run seed:run
```

### Default Login Credentials
After running the seed command, you can login with:
- **Email**: `admin@company.com`
- **Password**: `admin123`

Additional admin accounts:
- **Email**: `jane.admin@company.com`, **Password**: `admin123`
- **Email**: `mike.admin@company.com`, **Password**: `admin123`

## 📚 API Documentation

Once the server is running, visit:
- **API Base URL**: `http://localhost:3001`
- **Swagger Documentation**: `http://localhost:3001/api`

The Swagger UI provides interactive documentation where you can test all endpoints directly from your browser.

## 🔐 Authentication

### Getting Started
1. Create an admin user using `POST /admins`
2. Login using `POST /auth/login` to get a JWT token
3. Use the token in the Authorization header for protected endpoints

### Using JWT Tokens
All protected endpoints require a Bearer token:
```
Authorization: Bearer <your_jwt_token>
```

## 📡 API Endpoints

### 🔑 Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/login` | Admin login | No |

### 👨‍💼 Admin Management
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/admins` | List all admins | Yes |
| GET | `/admins/:id` | Get admin by ID | Yes |
| POST | `/admins` | Create new admin | No |
| PATCH | `/admins/:id` | Update admin | Yes |
| DELETE | `/admins/:id` | Delete admin | Yes |

### 👥 Employee Management
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/employees` | List all employees with leave records | Yes |
| GET | `/employees/:id` | Get employee by ID with leave records | Yes |
| POST | `/employees` | Create new employee | Yes |
| PATCH | `/employees/:id` | Update employee | Yes |
| DELETE | `/employees/:id` | Delete employee | Yes |

### 🏖️ Leave Management
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/leaves` | List all leave requests | Yes |
| GET | `/leaves/:id` | Get leave request by ID | Yes |
| POST | `/leaves` | Create new leave request | Yes |
| PATCH | `/leaves/:id` | Update leave request | Yes |
| DELETE | `/leaves/:id` | Delete leave request | Yes |

## 📊 Data Models

### Admin
```typescript
{
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth?: Date;
  gender: 'male' | 'female' | 'other';
  passwordHash: string; // Hidden in responses
  createdAt: Date;
  updatedAt: Date;
}
```

### Employee
```typescript
{
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address: string;
  gender: 'male' | 'female' | 'other';
  leaves: Leave[]; // Included in responses
  createdAt: Date;
  updatedAt: Date;
}
```

### Leave
```typescript
{
  id: number;
  employee: Employee;
  reason: string;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## ⚖️ Business Rules

1. **Annual Leave Limit**: Each employee can use a maximum of 12 leave days per year
2. **Monthly Leave Limit**: Each employee can only take 1 leave request per month
3. **Date Validation**: End date must be after start date
4. **Email Uniqueness**: Email addresses must be unique across admins and employees
5. **Password Security**: Passwords are hashed using bcrypt

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Linting
npm run lint
```

## 🔧 Development

### Project Structure
```
src/
├── admin/           # Admin module (CRUD, DTOs, Service, Controller)
├── auth/            # Authentication module (JWT, Guards, Strategy)
├── employee/        # Employee module (CRUD, DTOs, Service, Controller)
├── leave/           # Leave module (CRUD, DTOs, Service, Controller)
├── app.module.ts    # Main application module
└── main.ts          # Application bootstrap with Swagger
```

### Key Technologies
- **NestJS**: Progressive Node.js framework
- **TypeORM**: Object-relational mapping
- **MySQL**: Database
- **JWT**: Authentication
- **Swagger**: API documentation
- **class-validator**: Input validation
- **bcrypt**: Password hashing

## 🌐 CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000` (Next.js frontend)
- `http://localhost:3001` (API server)

## 📝 Example Usage

### 1. Create Admin
```bash
curl -X POST http://localhost:3001/admins \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "admin@example.com",
    "gender": "male",
    "password": "password123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

### 3. Create Employee (with token)
```bash
curl -X POST http://localhost:3001/employees \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@company.com",
    "phoneNumber": "+1234567890",
    "address": "123 Main St",
    "gender": "female"
  }'
```

## 🚨 Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid credentials)
- `404`: Not Found
- `409`: Conflict (duplicate email)

## 📄 License

MIT License - see LICENSE file for details.