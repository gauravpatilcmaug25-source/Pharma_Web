# Unified Pharma Project

A unified Spring Boot monolithic application combining three separate pharmacy management modules:
- Products Management
- User Authentication & Cart Management  
- Orders & Invoice Management

## Features

- **User Management**: Registration, login with JWT authentication and role-based access
- **Product Management**: CRUD operations, search, categorization (Admin only for CUD operations)
- **Cart Management**: Add/remove items, update quantities (Authenticated users)
- **Order Management**: Place orders, view history (Authenticated users)
- **Invoice Generation**: PDF invoice generation using iText
- **Role-Based Security**: Admin and Customer roles with different permissions

## User Roles

### ADMIN
- Can create, update, and delete products
- Can access all cart and order functionalities
- Register with email ending in `@admin.com`

### CUSTOMER
- Can view products
- Can manage their cart and orders
- Cannot modify product catalog

## API Endpoints

### Authentication (Public)
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (Public)
- `GET /api/products/{id}` - Get product by ID (Public)
- `POST /api/products` - Create product (**Admin Only**)
- `PUT /api/products/{id}` - Update product (**Admin Only**)
- `DELETE /api/products/{id}` - Delete product (**Admin Only**)
- `GET /api/products/category/{category}` - Get products by category (Public)
- `GET /api/products/search/{keyword}` - Search products (Public)

### Cart (Authenticated Users)
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/{itemId}` - Update item quantity
- `DELETE /api/cart/delete/{itemId}` - Remove item from cart

### Orders (Authenticated Users)
- `GET /api/orders/all` - Get all orders
- `GET /api/orders/{orderId}/invoice` - Download invoice PDF

### Test Endpoints
- `GET /api/test/user` - Test user access (Any authenticated user)
- `GET /api/test/admin` - Test admin access (**Admin Only**)

## Technology Stack

- Spring Boot 3.2.0
- Spring Security with JWT
- Spring Data JPA
- MySQL Database
- iText PDF for invoice generation
- ModelMapper for DTO mapping
- Lombok for boilerplate code reduction
- Swagger/OpenAPI 3 for API documentation

## Database Configuration

Update `application.properties` with your MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/unified_pharmacy_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Running the Application

1. Ensure MySQL is running
2. Update database credentials in `application.properties`
3. Run: `mvn spring-boot:run`
4. Access: `http://localhost:8080`
5. **Swagger UI**: `http://localhost:8080/swagger-ui/index.html`

## Authentication Headers

For protected endpoints, include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Admin Access

Use email ending with `@admin.com` during registration to get admin privileges.

## Using Swagger UI

1. **Open Swagger**: Go to `http://localhost:8080/swagger-ui/index.html`
2. **Register/Login**: Use authentication endpoints to get JWT token
3. **Authorize**: Click "Authorize" button in Swagger UI
4. **Enter Token**: Format: `Bearer <your-jwt-token>`
5. **Test APIs**: Try different endpoints with different roles

## Testing Role-Based Access

### Method 1: Using Swagger UI
1. **Register as Admin**: Use email like `admin@admin.com`
2. **Register as Customer**: Use any other email like `user@example.com`
3. **Login** to get JWT token
4. **Authorize in Swagger**: Click "Authorize" and enter `Bearer <token>`
5. **Test endpoints**: Try admin operations with both roles

### Method 2: Using Postman/cURL
1. Register and login to get JWT token
2. Add `Authorization: Bearer <token>` header
3. Test different endpoints to verify role access