# โปรเจค TypeScript Merge Function

## รายละเอียดโจทย์

สร้างฟังก์ชันที่มี interface ดังนี้:
```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

## วิธีการทำงานของอัลกอริทึม

ใช้เทคนิค **three-pointer merge algorithm**:

1. **การจัดการ Pointer**: 
   - Pointer สองตัว (`i`, `j`) เริ่มที่ตำแหน่งแรกของ `collection_1` และ `collection_2`
   - Pointer หนึ่งตัว (`k`) เริ่มที่ตำแหน่งสุดท้ายของ `collection_3` (เพราะเรียงจากมากไปน้อย)

2. **การเปรียบเทียบและรวม**:
   - แต่ละขั้นตอน เปรียบเทียบค่าปัจจุบันจากทั้งสามอาร์เรย์
   - เลือกค่าที่น้อยที่สุดและเพิ่มเข้าไปในผลลัพธ์
   - เลื่อน pointer ที่เกี่ยวข้องไปข้างหน้า

3. **Time Complexity**: O(n)


## วิธีติดตั้งโปรเจค

### ความต้อง
- Node.js (เวอร์ชัน 14 ขึ้นไป)
- npm 

### วิธีการติดตั้ง

1. **เข้าไปยัง repository:**

2. **ติดตั้ง dependencies:**
```bash
npm install
```


## การรันโค้ด

### Build โปรเจค TypeScript
```bash
npm run build
```



### รันตัวอย่างการใช้งาน
```bash
npm start
```



## การรัน Unit Tests

### รันเทสต์ทั้งหมด
```bash
npm test
```



## ความครอบคลุมของการทดสอบ

unit tests ครอบคลุม:
- ✅ การทำงานพื้นฐานกับหลายองค์ประกอบ
- ✅ กรณีขอบเขต (อาร์เรย์ว่าง, องค์ประกอบเดียว)
- ✅ อาร์เรย์ที่มีค่าซ้ำกัน
- ✅ ตัวเลขติดลบ
- ✅ ตัวเลขขนาดใหญ่
- ✅ อาร์เรย์ที่มีความยาวต่างกัน
- ✅ ค่าศูนย์
- ✅ การตรวจสอบความถูกต้องของการเรียงลำดับ

## โครงสร้างโปรเจค

```
TypescriptProjectWithUnitTest/
├── src/
│   ├── merge.ts          # ฟังก์ชัน merge หลัก
│   ├── merge.test.ts     # Unit tests สำหรับฟังก์ชัน merge
│   └── index.ts          # ตัวอย่างการใช้งาน
├── dist/                 # JavaScript ที่ compile แล้ว (สร้างหลัง build)
├── coverage/             # รายงาน test coverage (สร้างหลังรัน npm run test:coverage)
├── package.json          # Dependencies และ scripts ของโปรเจค
├── tsconfig.json         # การตั้งค่า TypeScript
├── jest.config.js        # การตั้งค่า Jest testing
└── README.md            
```

## ตัวอย่างการใช้งาน

```typescript
import { merge } from './merge';

const collection1 = [1, 3, 5, 7, 9];
const collection2 = [2, 4, 6, 8, 10];
const collection3 = [15, 13, 11, 5, 3]; 

const result = merge(collection1, collection2, collection3);
console.log(result);
// ผลลัพธ์: [1, 2, 3, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 13, 15]
```

