# E-Commerce Backend - Complete Setup Instructions

## 🚀 **Quick Start Guide**

### **Prerequisites**
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (local or Atlas) - [Download](https://www.mongodb.com/try/download/community)
- Git - [Download](https://git-scm.com/downloads)
- Postman (for API testing) - [Download](https://www.postman.com/downloads/)

## 📦 **Installation Steps**

### **Step 1: Clone Repository**
```bash
# Clone the repository
git clone https://github.com/sirnidhi/E-Commerce-Backend.git

# Navigate to project directory
cd E-Commerce-Backend

# Check project structure
ls -la
```

### **Step 2: Install Dependencies**
```bash
# Install all required packages
npm install

# Verify installation
npm list --depth=0
```

**Dependencies Installed:**
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcrypt` - Password hashing
- `jsonwebtoken` - JWT authentication
- `multer` - File upload handling
- `stripe` - Payment processing
- `razorpay` - Payment gateway
- `helmet` - Security middleware
- `cors` - Cross-origin resource sharing
- `express-rate-limit` - Rate limiting
- `express-validator` - Input validation

### **Step 3: Environment Configuration**
```bash
# Copy environment template
cp .env.example .env

# Edit environment file
nano .env  # or use your preferred editor
```

**Required Environment Variables:**
```env
# Server Configuration
PORT=3004
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/ecommerce_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_make_it_long_and_random
JWT_EXPIRES_IN=7d

# Payment Gateway Configuration (Optional for testing)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# File Upload Configuration
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif,image/webp

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

## 🗄️ **Database Setup**

### **Option A: Local MongoDB**

#### **Windows:**
```bash
# Download MongoDB Community Edition
# Install MongoDB with default settings
# Start MongoDB service
net start MongoDB

# Verify MongoDB is running
mongo --eval "db.adminCommand('ismaster')"
```

#### **macOS:**
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Verify installation
mongo --eval "db.adminCommand('ismaster')"
```

#### **Linux (Ubuntu):**
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify installation
mongo --eval "db.adminCommand('ismaster')"
```

### **Option B: MongoDB Atlas (Cloud)**

1. **Create Account:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free account

2. **Create Cluster:**
   - Choose "Build a Database"
   - Select "Shared" (free tier)
   - Choose cloud provider and region
   - Create cluster

3. **Setup Database Access:**
   - Go to "Database Access"
   - Add new database user
   - Set username and password
   - Grant "Read and write to any database"

4. **Setup Network Access:**
   - Go to "Network Access"
   - Add IP Address
   - Choose "Allow access from anywhere" (0.0.0.0/0) for development

5. **Get Connection String:**
   - Go to "Databases"
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Update `MONGODB_URI` in `.env` file

## 🚀 **Running the Application**

### **Development Mode**
```bash
# Start development server with auto-reload
npm run dev

# Or start normally
npm start
```

### **Production Mode**
```bash
# Set environment to production
export NODE_ENV=production

# Start server
npm start
```

### **Using PM2 (Process Manager)**
```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start server.js --name "ecommerce-api"

# Monitor application
pm2 monit

# View logs
pm2 logs ecommerce-api

# Restart application
pm2 restart ecommerce-api
```

## 🧪 **Testing the Setup**

### **1. Health Check**
```bash
# Test if server is running
curl http://localhost:3004/api/health

# Expected response:
{
  "status": "OK",
  "message": "E-Commerce API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### **2. Database Connection**
Check server logs for:
```
MongoDB Connected: localhost:27017
E-Commerce API Server running on port 3004
Environment: development
```

### **3. Create Test User**
```bash
curl -X POST http://localhost:3004/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

## 📱 **Postman Setup**

### **1. Import Collection**
- Download Postman collection from repository
- Open Postman
- Click "Import" → "Upload Files"
- Select the collection file

### **2. Setup Environment Variables**
Create new environment in Postman with:
```json
{
  "baseUrl": "http://localhost:3004/api",
  "token": "",
  "adminToken": "",
  "productId": "",
  "categoryId": "",
  "orderId": "",
  "userId": ""
}
```

### **3. Authentication Flow**
1. **Signup/Login** → Copy token from response
2. **Set token** in environment variables
3. **Test protected endpoints**

## 🔧 **Troubleshooting**

### **Common Issues & Solutions**

#### **Port Already in Use**
```bash
# Find process using port 3004
lsof -i :3004  # macOS/Linux
netstat -ano | findstr :3004  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Or change port in .env file
PORT=3005
```

#### **MongoDB Connection Failed**
```bash
# Check if MongoDB is running
ps aux | grep mongod  # macOS/Linux
tasklist | findstr mongod  # Windows

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log  # Linux
# Windows: Check Event Viewer

# Restart MongoDB service
sudo systemctl restart mongod  # Linux
brew services restart mongodb-community  # macOS
net stop MongoDB && net start MongoDB  # Windows
```

#### **Module Not Found Errors**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### **Permission Errors**
```bash
# Fix npm permissions (macOS/Linux)
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules

# Or use nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install node
nvm use node
```

## 🔒 **Security Setup**

### **1. JWT Secret Generation**
```bash
# Generate secure JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Update JWT_SECRET in .env file
```

### **2. Environment Security**
```bash
# Never commit .env file
echo ".env" >> .gitignore

# Use different secrets for different environments
# Development: weak secrets OK
# Production: strong, unique secrets required
```

### **3. Database Security**
```bash
# For production MongoDB:
# 1. Enable authentication
# 2. Create database-specific users
# 3. Use SSL/TLS connections
# 4. Regular backups
```

## 📊 **Monitoring Setup**

### **1. Application Logs**
```bash
# View real-time logs
tail -f logs/app.log

# Or use PM2 logs
pm2 logs ecommerce-api --lines 100
```

### **2. Database Monitoring**
```bash
# MongoDB stats
mongo --eval "db.stats()"

# Connection status
mongo --eval "db.adminCommand('connPoolStats')"
```

### **3. Performance Monitoring**
```bash
# Install monitoring tools
npm install --save express-status-monitor

# Add to server.js
app.use(require('express-status-monitor')());

# Access dashboard at: http://localhost:3004/status
```

## 🚀 **Next Steps**

1. **Complete API Testing** - Test all endpoints with Postman
2. **Setup Payment Gateways** - Configure Stripe/Razorpay test accounts
3. **Frontend Integration** - Connect with React/Vue/Angular frontend
4. **Production Deployment** - Deploy to Heroku/AWS/DigitalOcean
5. **Monitoring Setup** - Implement logging and error tracking
6. **Documentation** - Keep API documentation updated

## 📞 **Support**

If you encounter issues:
1. Check the troubleshooting section above
2. Review server logs for error messages
3. Verify environment variables are set correctly
4. Ensure all dependencies are installed
5. Check MongoDB connection status

For additional help, create an issue in the GitHub repository with:
- Error message
- Steps to reproduce
- Environment details (OS, Node.js version, etc.)
- Relevant log files