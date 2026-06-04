# Training Tracker Dashboard

Web Dashboard สำหรับติดตามคอร์สบังคับของพนักงาน (Mandatory Training Tracker) ดึงข้อมูลจาก Google Sheets แบบ Real-time

## Features

- **Overview** — ภาพรวมทั้งองค์กร พร้อม Pie Chart และ Bar Chart
- **By BU** — เปรียบเทียบสถิติแต่ละ Business Unit
- **By Course** — ดูรายชื่อผู้เรียนของแต่ละคอร์ส พร้อม Donut Chart
- **By Employee** — ดูประวัติการเรียนของพนักงานแต่ละคน

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS v4
- Recharts (charts)
- Lucide React (icons)
- React Router DOM v7 (HashRouter)
- Google Sheets API v4

---

## การ Setup

### 1. Clone โปรเจค

```bash
git clone https://github.com/yourusername/training-tracker-dashboard.git
cd training-tracker-dashboard
npm install
```

### 2. ตั้งค่า Environment Variables

```bash
cp .env.example .env
```

แก้ไขไฟล์ `.env`:

```
VITE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
VITE_API_KEY=AIzaSyD...
```

> **หมายเหตุ:** ถ้าไม่ได้ตั้งค่า API Key ระบบจะใช้ Mock Data อัตโนมัติ (แสดงป้าย "Demo" ที่ Nav Bar)

### 3. Setup Google Sheets API

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. สร้าง Project ใหม่ หรือเลือก Project ที่มีอยู่
3. เปิดใช้งาน **Google Sheets API** (APIs & Services > Library)
4. สร้าง **API Key** (APIs & Services > Credentials > Create Credentials > API Key)
5. จำกัดสิทธิ์ API Key ให้ใช้ได้เฉพาะ Google Sheets API เท่านั้น
6. เปิด Google Sheets ที่ต้องการ → Share → เปลี่ยนเป็น "Anyone with the link can view"
7. คัดลอก Sheet ID จาก URL: `https://docs.google.com/spreadsheets/d/**[SHEET_ID]**/edit`

### 4. โครงสร้าง Google Sheets

ต้องมี 3 Sheets ชื่อตามนี้:
- `Employees` — ข้อมูลพนักงาน
- `Courses` — ข้อมูลคอร์ส
- `Enrollment` — ข้อมูลการลงทะเบียน

ดูโครงสร้าง columns ได้ที่ไฟล์ `src/data/mockData.json`

---

## การรัน Development

```bash
npm run dev
```

เปิด http://localhost:5173/training-tracker-dashboard/

---

## Build & Deploy

```bash
# Build
npm run build

# Preview build locally
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

### Deploy ไป GitHub Pages

1. แก้ `homepage` ใน `package.json` ให้ตรง GitHub username:
   ```json
   "homepage": "https://yourusername.github.io/training-tracker-dashboard"
   ```

2. รัน `npm run deploy`

3. ไปที่ Repository Settings > Pages > Source เลือก `gh-pages` branch

เว็บจะพร้อมใช้งานที่: `https://yourusername.github.io/training-tracker-dashboard/`

---

## License

MIT
