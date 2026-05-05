# 🏢 CAFlow Enterprise

<div align="center">

**A Production-Grade On-Premise CA Practice Operating System**

[![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)](https://github.com/NIRU0802/CAFlow-Enterprise)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-purple.svg)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-cyan.svg)](https://tailwindcss.com/)

*Designed exclusively for Chartered Accountant firms in India*

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Deployment](#-deployment) • [Tech Stack](#-tech-stack)

</div>

---

## 🌟 Features

<table>
<tr>
<td width="50%">

### 🔐 Authentication & Security
- Role-based access control (Super Admin, Partner, Manager, Staff, Reception)
- JWT-based session management
- Bcrypt password hashing (12 rounds)
- Activity logging & audit trails

### 📊 Dashboard & Analytics
- Real-time statistics and KPIs
- Revenue charts with Recharts
- Task completion analytics
- Upcoming deadlines overview

### 👥 Client Management
- Complete CRUD operations
- PAN/GSTIN tracking
- Multiple client types (Individual, LLP, Pvt Ltd, etc.)
- Document management per client
- Client-wise invoicing

</td>
<td width="50%">

### 📅 Compliance Calendar
- GST, TDS, ITR, ROC deadline tracking
- Calendar and list views
- Automated reminders
- Priority-based color coding

### ✅ Task Management
- Staff task assignment
- Priority levels (Low, Medium, High, Urgent)
- Status tracking (Pending, In Progress, Completed)
- Due date monitoring

### 💰 Invoicing & Payments
- Professional invoice generation
- Automatic tax calculations (CGST, SGST, IGST)
- Payment recording & tracking
- Invoice status management

</td>
</tr>
</table>

### 📈 Additional Features
- **Reports**: Revenue and productivity reports
- **Documents**: Secure client document storage
- **Backup**: One-click local backup system
- **Settings**: User management and security configuration
- **LAN Support**: Access from multiple computers in office network

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### 1️⃣ Clone & Install

```bash
git clone https://github.com/NIRU0802/CAFlow-Enterprise.git
cd CAFlow-Enterprise
npm install
```

### 2️⃣ Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push
```

### 3️⃣ Seed Database (Optional)

```bash
npm run db:seed
```

**Default Login Credentials:**
```
Email:    admin@caflow.local
Password: admin123
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

🌐 Open [http://localhost:3000](http://localhost:3000) in your browser

### 5️⃣ Production Build

```bash
npm run build
npm start
```

---

## 📖 Documentation

### Environment Configuration

Create a `.env` file in the root directory:

```env
DATABASE_URL=file:./caflow-data/caflow.db
JWT_SECRET=your-super-secret-jwt-key-change-this
DATA_DIR=./caflow-data
```

### Database Schema

| Model | Description |
|-------|-------------|
| **Users** | System users with role-based access (Super Admin, Partner, Manager, Staff, Reception) |
| **Clients** | Client information with PAN/GSTIN (Individual, Proprietorship, LLP, Pvt Ltd, Public Ltd) |
| **Deadlines** | Compliance deadlines (GST, TDS, ITR, ROC, Audit, PT) |
| **Tasks** | Task assignments with priorities and statuses |
| **Invoices** | Invoices with line items and tax calculations |
| **Payments** | Payment records with multiple payment modes |
| **Documents** | Client document storage with metadata |
| **ActivityLogs** | Audit trail for all system activities |

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge&logo=recharts&logoColor=white)

### Backend
![Next.js API](https://img.shields.io/badge/Next.js_API-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

### Authentication & Security
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)
![bcrypt](https://img.shields.io/badge/bcrypt-0084C8?style=for-the-badge&logo=bcrypt&logoColor=white)

</div>

---

## 📂 Project Structure

```
caflow-enterprise/
├── 📁 src/
│   ├── 📁 app/                    # Next.js App Router
│   │   ├── 📁 api/                # API Routes
│   │   │   ├── 📁 auth/           # Authentication endpoints
│   │   │   ├── 📁 clients/        # Client management API
│   │   │   ├── 📁 dashboard/      # Dashboard stats API
│   │   │   ├── 📁 invoices/       # Invoicing API
│   │   │   ├── 📁 tasks/          # Task management API
│   │   │   ├── 📁 documents/      # Document management API
│   │   │   ├── 📁 deadlines/      # Compliance calendar API
│   │   │   └── 📁 backup/         # Backup API
│   │   ├── 📁 dashboard/          # Dashboard page
│   │   ├── 📁 clients/            # Client management pages
│   │   ├── 📁 calendar/           # Compliance calendar
│   │   ├── 📁 tasks/              # Task management
│   │   ├── 📁 invoices/           # Invoicing
│   │   ├── 📁 payments/           # Payment tracking
│   │   ├── 📁 documents/          # Document management
│   │   ├── 📁 reports/            # Reports & analytics
│   │   ├── 📁 settings/           # Settings & user management
│   │   ├── 📁 backup/             # Backup & restore
│   │   ├── 📁 login/              # Authentication pages
│   │   ├── 📄 layout.tsx          # Root layout
│   │   ├── 📄 page.tsx            # Home page
│   │   └── 📄 globals.css         # Global styles
│   ├── 📁 components/             # React components
│   │   ├── 📁 ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── table.tsx
│   │   │   └── ...
│   │   ├── 📁 layout/             # Layout components
│   │   │   ├── sidebar.tsx
│   │   │   ├── header.tsx
│   │   │   └── sidebar-wrapper.tsx
│   │   └── 📁 providers/          # Context providers
│   │       └── auth-provider.tsx
│   └── 📁 lib/                    # Utility libraries
│       ├── 📄 db.ts               # Prisma client
│       ├── 📄 auth.ts             # Authentication logic
│       ├── 📄 utils.ts            # Utility functions
│       └── 📄 seed.ts             # Database seed script
├── 📁 prisma/
│   └── 📄 schema.prisma           # Database schema
├── 📁 caflow-data/                # Data directory (gitignored)
│   ├── 📄 caflow.db               # SQLite database
│   ├── 📁 documents/              # Client documents
│   └── 📁 backups/                # Database backups
├── 📄 Dockerfile                  # Docker configuration
├── 📄 docker-compose.yml          # Docker Compose setup
├── 📄 package.json                # Dependencies
├── 📄 next.config.ts              # Next.js configuration
├── 📄 tailwind.config.ts          # Tailwind configuration
├── 📄 tsconfig.json               # TypeScript configuration
└── 📄 .env                        # Environment variables (create this)
```

---

## 🐳 Deployment

### Option 1: Local Deployment (Single PC)

```bash
npm run build
npm start
```

Access at: http://localhost:3000

### Option 2: Docker Deployment

```bash
docker-compose up --build
```

### Option 3: LAN Network Deployment

1. Run on server PC:
   ```bash
   npm run build
   npm start
   ```

2. Find server IP address:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```

3. Access from other PCs in network:
   ```
   http://<server-ip>:3000
   ```

### Option 4: Production with PM2 (Recommended for Always-On)

```bash
npm install -g pm2
npm run build
pm2 start npm --name "caflow" -- start
pm2 save
pm2 startup
```

---

## 🔒 Security Features

- ✅ Passwords hashed with bcrypt (12 rounds)
- ✅ JWT tokens with 24-hour expiry
- ✅ Role-based access control (RBAC)
- ✅ Activity logging for audit trails
- ✅ Environment-based configuration
- ✅ SQL injection protection via Prisma ORM
- ✅ XSS protection headers

---

## 📊 User Roles & Permissions

| Role | Description | Permissions |
|------|-------------|-------------|
| **Super Admin** | Full system access | All operations |
| **Partner** | Firm partner | View all, manage clients/tasks/invoices |
| **Manager** | Department manager | Manage team, clients, review work |
| **Staff** | CA staff | Assigned tasks, client interactions |
| **Reception** | Front desk | Client check-in, basic data entry |

---

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio GUI |

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Follow TypeScript best practices
- Use ESLint configuration provided
- Write meaningful commit messages
- Add comments for complex logic

---

## 📝 License

This project is proprietary software designed exclusively for Chartered Accountant firms in India.

© 2026 CAFlow Enterprise. All rights reserved.

---

## 👨‍💻 Author

**NIRU0802**

- GitHub: [@NIRU0802](https://github.com/NIRU0802)
- Project Link: [https://github.com/NIRU0802/CAFlow-Enterprise](https://github.com/NIRU0802/CAFlow-Enterprise)

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible UI components
- [Recharts](https://recharts.org/) - Composable charting library

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

Made with ❤️ for Chartered Accountants in India

</div>
