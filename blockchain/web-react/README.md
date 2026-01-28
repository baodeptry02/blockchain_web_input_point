# 🎓 Student Grade Blockchain - React App

Ứng dụng quản lý điểm sinh viên sử dụng công nghệ Blockchain với giao diện React + Tailwind CSS.

## ✨ Tính năng

- 📝 **Admin**: Ghi điểm sinh viên lên blockchain
- 🔍 **Học sinh**: Tra cứu điểm số minh bạch
- 🔐 **Blockchain**: Lưu trữ không thể chỉnh sửa, có timestamp
- 🎨 **Giao diện đẹp**: React + Tailwind CSS hiện đại

## 🚀 Hướng dẫn chạy

### Bước 1: Chạy Hardhat Node

Mở terminal thứ nhất và chạy:

```bash
cd D:\workspace\student-grade-blockchain\blockchain
npx hardhat node
```

Giữ terminal này chạy (đừng tắt).

### Bước 2: Deploy Smart Contract

Mở terminal thứ hai và chạy:

```bash
cd D:\workspace\student-grade-blockchain\blockchain
npx hardhat run scripts/deploy.js --network localhost
```

Copy địa chỉ contract in ra (ví dụ: `0xe7f1725e7734ce288f8367e1bb143e90bb3f0512`).

### Bước 3: Cập nhật địa chỉ contract (nếu cần)

Mở file `src/App.jsx`, tìm dòng:

```javascript
const CONTRACT_ADDRESS = "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512";
```

Thay bằng địa chỉ vừa deploy (nếu khác).

### Bước 4: Chạy React App

Mở terminal thứ ba:

```bash
cd D:\workspace\student-grade-blockchain\blockchain\web-react
npm run dev
```

### Bước 5: Mở trình duyệt

Truy cập: **http://localhost:5173**

## 📖 Hướng dẫn sử dụng

### 1. Kết nối Hardhat

- Bấm nút **"🔗 Kết nối Hardhat"** ở góc phải trên.
- Ứng dụng sẽ tự kết nối với Hardhat local node.

### 2. Ghi điểm (Admin)

Ở panel bên trái:

1. Nhập **Mã sinh viên** (VD: `SV001`)
2. Nhập **Môn học** (VD: `Blockchain`)
3. Nhập **Điểm số** từ 0-100 (VD: `85`)
4. Bấm **"✍️ Lưu Điểm"**

### 3. Tra điểm (Học sinh)

Ở panel bên phải:

1. Nhập **Mã sinh viên** (VD: `SV001`)
2. Nhập **Môn học** (VD: `Blockchain`)
3. Bấm **"🔍 Tra Cứu"**

Kết quả sẽ hiển thị:
- Mã sinh viên
- Môn học
- Điểm số
- Thời gian lưu

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Blockchain**: Hardhat + Solidity 0.8.20
- **Web3**: ethers.js v5.7.2

## 📝 Lưu ý

- Ứng dụng kết nối trực tiếp với Hardhat node (`http://127.0.0.1:8545`), không cần MetaMask.
- Mỗi cặp (Mã sinh viên + Môn học) chỉ lưu được **1 lần duy nhất**.
- Điểm đã lưu **không thể sửa** (đặc tính của blockchain).

## 🎨 Screenshots

Giao diện bao gồm:
- Header với nút kết nối
- Panel Admin (màu đỏ) để ghi điểm
- Panel Student (màu xanh) để tra điểm
- Kết quả hiển thị đẹp mắt
- Footer thông tin hệ thống

---

**Phát triển bởi**: Student Grade Blockchain Team  
**Công nghệ**: React + Tailwind CSS + Blockchain 🚀
