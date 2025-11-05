# E-Commerce Backend API

A comprehensive e-commerce backend built with Node.js, Express, and MongoDB featuring product catalog management, shopping cart, wishlist, order processing, and payment integration.

## 🚀 Features

### Core Features
- **User Authentication & Authorization** - JWT-based auth with role management
- **Product Catalog** - Complete CRUD operations with categories, variants, and reviews
- **Shopping Cart** - Add, update, remove items with real-time inventory checking
- **Wishlist** - Save favorite products for later
- **Order Management** - Complete order lifecycle from creation to delivery
- **Payment Integration** - Stripe and Razorpay support with webhook handling
- **File Upload** - Product images and user avatars with multer
- **Search & Filtering** - Advanced product search with pagination

### Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers
- MongoDB injection prevention

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 4.E-Commerce Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   PORT=3004
   MONGODB_URI=mongodb://localhost:27017/ecommerce_db
   JWT_SECRET=your_super_secret_jwt_key
   STRIPE_SECRET_KEY=sk_test_your_stripe_key
   RAZORPAY_KEY_ID=rzp_test_your_key
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 📚 Complete Documentation

### **📋 Essential Guides**
- **[📖 Project Description](PROJECT_DESCRIPTION.md)** - Complete project overview and technical details
- **[🚀 Setup Instructions](SETUP_INSTRUCTIONS.md)** - Step-by-step installation and configuration guide
- **[🔄 Development Workflow](WORKFLOW.md)** - Complete development and deployment workflow
- **[📱 Postman Collection](POSTMAN_COLLECTION.md)** - Comprehensive API testing guide with request/response examples

## 📚 API Documentation

### Authentication Endpoints
```
POST /api/auth/signup     - User registration
POST /api/auth/login      - User login
GET  /api/auth/profile    - Get user profile
```

### Product Endpoints
```
GET    /api/products           - Get all products (with filters)
GET    /api/products/:id       - Get single product
POST   /api/products           - Create product (Admin)
PUT    /api/products/:id       - Update product (Admin)
DELETE /api/products/:id       - Delete product (Admin)
POST   /api/products/:id/reviews - Add product review
```

### Category Endpoints
```
GET    /api/categories         - Get all categories
GET    /api/categories/:id     - Get single category
POST   /api/categories         - Create category (Admin)
PUT    /api/categories/:id     - Update category (Admin)
DELETE /api/categories/:id     - Delete category (Admin)
```

### Cart Endpoints
```
GET    /api/cart              - Get user cart
POST   /api/cart/add          - Add item to cart
PUT    /api/cart/items/:id    - Update cart item
DELETE /api/cart/items/:id    - Remove item from cart
DELETE /api/cart/clear        - Clear entire cart
```

### Wishlist Endpoints
```
GET    /api/wishlist          - Get user wishlist
POST   /api/wishlist/add      - Add item to wishlist
DELETE /api/wishlist/remove/:id - Remove item from wishlist
DELETE /api/wishlist/clear     - Clear wishlist
```

### Order Endpoints
```
POST   /api/orders            - Create new order
GET    /api/orders            - Get user orders
GET    /api/orders/:id        - Get single order
PATCH  /api/orders/:id/cancel - Cancel order
GET    /api/orders/admin/all  - Get all orders (Admin)
PATCH  /api/orders/admin/:id/status - Update order status (Admin)
```

### Payment Endpoints
```
GET  /api/payments/methods           - Get available payment methods
POST /api/payments/stripe/create-intent - Create Stripe payment intent
POST /api/payments/stripe/verify     - Verify Stripe payment
POST /api/payments/razorpay/create-order - Create Razorpay order
POST /api/payments/razorpay/verify   - Verify Razorpay payment
```

### User Management Endpoints
```
PUT    /api/users/profile           - Update user profile
POST   /api/users/addresses         - Add new address
PUT    /api/users/addresses/:id     - Update address
DELETE /api/users/addresses/:id     - Delete address
PUT    /api/users/change-password   - Change password
GET    /api/users/admin/all         - Get all users (Admin)
PATCH  /api/users/admin/:id/status  - Update user status (Admin)
```

## 🔧 Configuration

### Database Models
- **User** - User accounts with authentication and addresses
- **Product** - Product catalog with variants, inventory, and reviews
- **Category** - Product categorization with hierarchy support
- **Cart** - Shopping cart with items and pricing
- **Wishlist** - User favorites
- **Order** - Order management with status tracking

### File Upload
- Product images: `/uploads/products/`
- User avatars: `/uploads/avatars/`
- Supported formats: JPEG, PNG, GIF, WebP
- Max file size: 10MB (configurable)

### Payment Integration

#### Stripe Setup
1. Create Stripe account
2. Get API keys from dashboard
3. Set up webhooks for payment events
4. Configure environment variables

#### Razorpay Setup
1. Create Razorpay account
2. Get Key ID and Secret
3. Configure webhook URLs
4. Set environment variables

## 🚦 Usage Examples

### Create a Product
```javascript
const formData = new FormData();
formData.append('name', 'Smartphone');
formData.append('description', 'Latest smartphone with advanced features');
formData.append('price', 599.99);
formData.append('sku', 'PHONE-001');
formData.append('category', 'categoryId');
formData.append('inventory.quantity', 100);
formData.append('productImages', file1);
formData.append('productImages', file2);

fetch('/api/products', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + token
  },
  body: formData
});
```

### Add to Cart
```javascript
fetch('/api/cart/add', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
  },
  body: JSON.stringify({
    productId: 'productId',
    quantity: 2,
    selectedVariants: [
      { name: 'Size', value: 'Large' },
      { name: 'Color', value: 'Blue' }
    ]
  })
});
```

### Create Order
```javascript
fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
  },
  body: JSON.stringify({
    shippingAddress: {
      firstName: 'John',
      lastName: 'Doe',
      street: '123 Main St',
      city: 'New York',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'stripe'
  })
});
```

## 🔒 Security

- All passwords are hashed using bcrypt
- JWT tokens for authentication
- Input validation on all endpoints
- Rate limiting to prevent abuse
- CORS configuration for cross-origin requests
- File upload restrictions and validation
- MongoDB injection prevention

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port | No (default: 3004) |
| MONGODB_URI | MongoDB connection string | Yes |
| JWT_SECRET | JWT signing secret | Yes |
| JWT_EXPIRES_IN | JWT expiration time | No (default: 7d) |
| STRIPE_SECRET_KEY | Stripe secret key | No |
| STRIPE_PUBLISHABLE_KEY | Stripe publishable key | No |
| RAZORPAY_KEY_ID | Razorpay key ID | No |
| RAZORPAY_KEY_SECRET | Razorpay secret | No |
| MAX_FILE_SIZE | Max upload file size | No (default: 10MB) |
| FRONTEND_URL | Frontend URL for CORS | No |

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## 📦 Deployment

### Using PM2
```bash
npm install -g pm2
pm2 start server.js --name "ecommerce-api"
```

### Using Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3004
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the example usage

## 🔄 Version History

- **v1.0.0** - Initial release with core e-commerce features
  - User authentication and authorization
  - Product catalog management
  - Shopping cart and wishlist
  - Order processing
  - Payment integration (Stripe & Razorpay)
  - File upload support
  - Admin panel features