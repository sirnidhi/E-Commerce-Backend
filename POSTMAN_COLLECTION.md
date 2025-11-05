# E-Commerce Backend - Complete Postman Collection

## 📋 **Postman Environment Setup**

### **Environment Variables**
Create a new environment in Postman with these variables:

```json
{
  "baseUrl": "http://localhost:3004/api",
  "token": "",
  "adminToken": "",
  "categoryId": "",
  "productId": "",
  "cartItemId": "",
  "orderId": "",
  "userId": "",
  "addressId": "",
  "paymentIntentId": "",
  "razorpayOrderId": ""
}
```

---

## 🔐 **1. AUTHENTICATION ENDPOINTS**

### **1.1 User Signup**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/auth/signup`
- **Headers:**
```json
{
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```
- **Success Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "role": "customer",
    "avatar": null
  }
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set("token", response.token);
    pm.environment.set("userId", response.user.id);
}
```

### **1.2 User Login**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/auth/login`
- **Headers:**
```json
{
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```
- **Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "role": "customer",
    "avatar": null,
    "addresses": []
  }
}
```

### **1.3 Admin Login**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/auth/login`
- **Body (raw JSON):**
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    if (response.user.role === 'admin') {
        pm.environment.set("adminToken", response.token);
    }
}
```

### **1.4 Get Profile**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/auth/profile`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

---

## 📦 **2. CATEGORY ENDPOINTS**

### **2.1 Create Category (Admin)**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/categories`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Body (form-data):**
```
name: Electronics
description: Electronic devices and gadgets
sortOrder: 1
isActive: true
categoryImage: [Select File]
```
- **Success Response (201):**
```json
{
  "message": "Category created successfully",
  "category": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "name": "Electronics",
    "description": "Electronic devices and gadgets",
    "image": "/uploads/products/categoryImage-1234567890-123456789.jpg",
    "parentCategory": null,
    "isActive": true,
    "sortOrder": 1,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set("categoryId", response.category._id);
}
```

### **2.2 Get All Categories**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/categories`
- **Query Parameters:**
```
includeInactive: false
parentOnly: true
```

### **2.3 Get Single Category**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/categories/{{categoryId}}`

### **2.4 Update Category (Admin)**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/categories/{{categoryId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Body (form-data):**
```
name: Updated Electronics
description: Updated electronic devices and gadgets
isActive: true
```

### **2.5 Delete Category (Admin)**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/categories/{{categoryId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```

---

## 🛍️ **3. PRODUCT ENDPOINTS**

### **3.1 Create Product (Admin)**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/products`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Body (form-data):**
```
name: iPhone 15 Pro
description: Latest iPhone with advanced features and A17 Pro chip
shortDescription: Premium smartphone with advanced camera system
price: 999
comparePrice: 1099
costPrice: 750
sku: IPHONE-15-PRO-001
barcode: 1234567890123
category: {{categoryId}}
brand: Apple
inventory[quantity]: 50
inventory[lowStockThreshold]: 5
inventory[trackQuantity]: true
shipping[weight]: 0.5
shipping[shippingRequired]: true
tags: smartphone,apple,premium,5g
isFeatured: true
isActive: true
seo[metaTitle]: iPhone 15 Pro - Premium Smartphone
seo[metaDescription]: Experience the power of iPhone 15 Pro with advanced camera system
productImages: [Select Multiple Files]
```
- **Success Response (201):**
```json
{
  "message": "Product created successfully",
  "product": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with advanced features and A17 Pro chip",
    "shortDescription": "Premium smartphone with advanced camera system",
    "price": 999,
    "comparePrice": 1099,
    "costPrice": 750,
    "sku": "IPHONE-15-PRO-001",
    "barcode": "1234567890123",
    "category": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
      "name": "Electronics"
    },
    "brand": "Apple",
    "images": [
      {
        "url": "/uploads/products/productImages-1234567890-123456789.jpg",
        "alt": "iPhone 15 Pro image 1",
        "isMain": true,
        "_id": "64f8a1b2c3d4e5f6a7b8c9d3"
      }
    ],
    "inventory": {
      "quantity": 50,
      "lowStockThreshold": 5,
      "trackQuantity": true
    },
    "shipping": {
      "weight": 0.5,
      "shippingRequired": true
    },
    "seo": {
      "metaTitle": "iPhone 15 Pro - Premium Smartphone",
      "metaDescription": "Experience the power of iPhone 15 Pro with advanced camera system",
      "slug": "iphone-15-pro"
    },
    "tags": ["smartphone", "apple", "premium", "5g"],
    "isActive": true,
    "isFeatured": true,
    "ratings": {
      "average": 0,
      "count": 0
    },
    "reviews": [],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set("productId", response.product._id);
}
```

### **3.2 Get All Products**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/products`
- **Query Parameters:**
```
page: 1
limit: 12
category: {{categoryId}}
minPrice: 100
maxPrice: 2000
search: iphone
sortBy: price
sortOrder: asc
isFeatured: true
isActive: true
```

### **3.3 Get Single Product**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/products/{{productId}}`

### **3.4 Update Product (Admin)**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/products/{{productId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Body (form-data):**
```
name: iPhone 15 Pro Max
price: 1199
inventory[quantity]: 75
replaceImages: false
productImages: [Select New Files]
```

### **3.5 Delete Product (Admin)**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/products/{{productId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```

### **3.6 Add Product Review**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/products/{{productId}}/reviews`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "rating": 5,
  "comment": "Excellent product! The camera quality is amazing and the performance is top-notch. Highly recommended for anyone looking for a premium smartphone."
}
```

---

## 🛒 **4. CART ENDPOINTS**

### **4.1 Get Cart**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/cart`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **4.2 Add to Cart**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/cart/add`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "productId": "{{productId}}",
  "quantity": 2,
  "selectedVariants": [
    {
      "name": "Storage",
      "value": "256GB"
    },
    {
      "name": "Color",
      "value": "Space Black"
    }
  ]
}
```
- **Success Response (200):**
```json
{
  "message": "Item added to cart",
  "cart": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d4",
    "user": "64f8a1b2c3d4e5f6a7b8c9d0",
    "items": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d5",
        "product": {
          "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
          "name": "iPhone 15 Pro",
          "price": 999,
          "images": [
            {
              "url": "/uploads/products/productImages-1234567890-123456789.jpg",
              "alt": "iPhone 15 Pro image 1",
              "isMain": true
            }
          ],
          "inventory": {
            "quantity": 48
          },
          "isActive": true
        },
        "quantity": 2,
        "selectedVariants": [
          {
            "name": "Storage",
            "value": "256GB"
          },
          {
            "name": "Color",
            "value": "Space Black"
          }
        ],
        "price": 999
      }
    ],
    "totalAmount": 1998,
    "totalItems": 2,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    if (response.cart.items.length > 0) {
        pm.environment.set("cartItemId", response.cart.items[0]._id);
    }
}
```

### **4.3 Update Cart Item**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/cart/items/{{cartItemId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "quantity": 3
}
```

### **4.4 Remove from Cart**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/cart/items/{{cartItemId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **4.5 Clear Cart**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/cart/clear`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

---

## ❤️ **5. WISHLIST ENDPOINTS**

### **5.1 Get Wishlist**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/wishlist`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **5.2 Add to Wishlist**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/wishlist/add`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "productId": "{{productId}}"
}
```

### **5.3 Remove from Wishlist**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/wishlist/remove/{{productId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **5.4 Clear Wishlist**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/wishlist/clear`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

---

## 📋 **6. ORDER ENDPOINTS**

### **6.1 Create Order**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/orders`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "street": "123 Main Street, Apt 4B",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  },
  "billingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "street": "123 Main Street, Apt 4B",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  },
  "paymentMethod": "stripe",
  "notes": "Please deliver after 6 PM on weekdays. Ring doorbell twice."
}
```
- **Success Response (201):**
```json
{
  "message": "Order created successfully",
  "order": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d6",
    "orderNumber": "ORD-1704067200000-ABC123DEF",
    "user": "64f8a1b2c3d4e5f6a7b8c9d0",
    "items": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d7",
        "product": "64f8a1b2c3d4e5f6a7b8c9d2",
        "name": "iPhone 15 Pro",
        "image": "/uploads/products/productImages-1234567890-123456789.jpg",
        "price": 999,
        "quantity": 2,
        "selectedVariants": [
          {
            "name": "Storage",
            "value": "256GB"
          },
          {
            "name": "Color",
            "value": "Space Black"
          }
        ]
      }
    ],
    "shippingAddress": {
      "firstName": "John",
      "lastName": "Doe",
      "street": "123 Main Street, Apt 4B",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA",
      "phone": "+1234567890"
    },
    "billingAddress": {
      "firstName": "John",
      "lastName": "Doe",
      "street": "123 Main Street, Apt 4B",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA",
      "phone": "+1234567890"
    },
    "paymentInfo": {
      "method": "stripe",
      "paymentStatus": "pending"
    },
    "orderStatus": "pending",
    "pricing": {
      "subtotal": 1998,
      "tax": 199.8,
      "shipping": 0,
      "discount": 0,
      "total": 2197.8
    },
    "notes": "Please deliver after 6 PM on weekdays. Ring doorbell twice.",
    "statusHistory": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d8",
        "status": "pending",
        "timestamp": "2024-01-01T00:00:00.000Z",
        "note": "Order created"
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 201) {
    const response = pm.response.json();
    pm.environment.set("orderId", response.order._id);
}
```

### **6.2 Get User Orders**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/orders`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```
- **Query Parameters:**
```
page: 1
limit: 10
status: pending
```

### **6.3 Get Single Order**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/orders/{{orderId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **6.4 Cancel Order**
- **Method:** `PATCH`
- **URL:** `{{baseUrl}}/orders/{{orderId}}/cancel`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **6.5 Get All Orders (Admin)**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/orders/admin/all`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Query Parameters:**
```
page: 1
limit: 20
status: confirmed
userId: {{userId}}
```

### **6.6 Update Order Status (Admin)**
- **Method:** `PATCH`
- **URL:** `{{baseUrl}}/orders/admin/{{orderId}}/status`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "status": "shipped",
  "note": "Order shipped via FedEx Express. Expected delivery in 2-3 business days.",
  "tracking": {
    "carrier": "FedEx",
    "trackingNumber": "1234567890123456",
    "trackingUrl": "https://www.fedex.com/fedextrack/?trknbr=1234567890123456"
  }
}
```

---

## 💳 **7. PAYMENT ENDPOINTS**

### **7.1 Get Payment Methods**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/payments/methods`

### **7.2 Create Stripe Payment Intent**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/payments/stripe/create-intent`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "orderId": "{{orderId}}"
}
```
- **Success Response (200):**
```json
{
  "clientSecret": "pi_1234567890_secret_abcdefghijklmnop",
  "publishableKey": "pk_test_1234567890abcdefghijklmnop"
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.environment.set("paymentIntentId", response.clientSecret.split('_secret_')[0]);
}
```

### **7.3 Verify Stripe Payment**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/payments/stripe/verify`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "paymentIntentId": "{{paymentIntentId}}",
  "orderId": "{{orderId}}"
}
```

### **7.4 Create Razorpay Order**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/payments/razorpay/create-order`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "orderId": "{{orderId}}"
}
```
- **Success Response (200):**
```json
{
  "razorpayOrderId": "order_1234567890abcdef",
  "amount": 219780,
  "currency": "INR",
  "keyId": "rzp_test_1234567890abcdef"
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.environment.set("razorpayOrderId", response.razorpayOrderId);
}
```

### **7.5 Verify Razorpay Payment**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/payments/razorpay/verify`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "razorpay_order_id": "{{razorpayOrderId}}",
  "razorpay_payment_id": "pay_1234567890abcdef",
  "razorpay_signature": "generated_signature_hash_from_frontend",
  "orderId": "{{orderId}}"
}
```

---

## 👤 **8. USER MANAGEMENT ENDPOINTS**

### **8.1 Update Profile**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/users/profile`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```
- **Body (form-data):**
```
firstName: John Updated
lastName: Doe Updated
phone: +1987654321
avatar: [Select File]
```

### **8.2 Add Address**
- **Method:** `POST`
- **URL:** `{{baseUrl}}/users/addresses`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "type": "home",
  "street": "456 Oak Avenue, Suite 200",
  "city": "Los Angeles",
  "state": "CA",
  "zipCode": "90210",
  "country": "USA",
  "isDefault": true
}
```
- **Tests Script:**
```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    if (response.addresses && response.addresses.length > 0) {
        pm.environment.set("addressId", response.addresses[response.addresses.length - 1]._id);
    }
}
```

### **8.3 Update Address**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/users/addresses/{{addressId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "street": "789 Pine Street, Floor 3",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94102",
  "isDefault": false
}
```

### **8.4 Delete Address**
- **Method:** `DELETE`
- **URL:** `{{baseUrl}}/users/addresses/{{addressId}}`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}"
}
```

### **8.5 Change Password**
- **Method:** `PUT`
- **URL:** `{{baseUrl}}/users/change-password`
- **Headers:**
```json
{
  "Authorization": "Bearer {{token}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "currentPassword": "password123",
  "newPassword": "newSecurePassword456"
}
```

### **8.6 Get All Users (Admin)**
- **Method:** `GET`
- **URL:** `{{baseUrl}}/users/admin/all`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}"
}
```
- **Query Parameters:**
```
page: 1
limit: 20
search: john
role: customer
isActive: true
```

### **8.7 Update User Status (Admin)**
- **Method:** `PATCH`
- **URL:** `{{baseUrl}}/users/admin/{{userId}}/status`
- **Headers:**
```json
{
  "Authorization": "Bearer {{adminToken}}",
  "Content-Type": "application/json"
}
```
- **Body (raw JSON):**
```json
{
  "isActive": false
}
```

---

## 🧪 **Testing Workflow**

### **1. Authentication Flow**
1. **Signup** → Save token
2. **Login** → Update token
3. **Get Profile** → Verify authentication

### **2. Admin Setup Flow**
1. **Admin Login** → Save admin token
2. **Create Categories** → Save category IDs
3. **Create Products** → Save product IDs

### **3. Shopping Flow**
1. **Browse Products** → Select products
2. **Add to Cart** → Build cart
3. **Add to Wishlist** → Save favorites
4. **Create Order** → Process checkout
5. **Make Payment** → Complete purchase

### **4. Order Management Flow**
1. **View Orders** → Check order history
2. **Track Order** → Monitor status
3. **Admin Update Status** → Manage fulfillment

## 📊 **Common Response Codes**

- **200** - Success
- **201** - Created
- **400** - Bad Request (validation errors)
- **401** - Unauthorized (invalid/missing token)
- **403** - Forbidden (insufficient permissions)
- **404** - Not Found
- **409** - Conflict (duplicate data)
- **500** - Internal Server Error

## 🔧 **Postman Tips**

1. **Use Environment Variables** - Store dynamic values
2. **Add Tests** - Automatically save response data
3. **Use Pre-request Scripts** - Set up authentication
4. **Organize Collections** - Group related requests
5. **Use Folders** - Structure your collection logically