# Components Documentation - Chuyển đổi dặm

## Tổng quan

Dự án đã implement các components theo Atomic Design pattern để xây dựng form chuyển đổi dặm Vietnam Airlines.

---

## 📦 Atoms (Building Blocks)

### 1. Radio

Component input radio cơ bản với styling custom.

**Props:**
```typescript
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}
```

**Usage:**
```tsx
import { Radio } from '@atoms/Radio';

<Radio
  name="option"
  value="value1"
  label="Option 1"
  checked={isChecked}
  onChange={handleChange}
/>
```

**Features:**
- Custom styled radio button
- Hover và focus states
- Support disabled state
- Prefix `vna-`

---

### 2. Icon

Component hiển thị SVG icons.

**Props:**
```typescript
interface IconProps {
  name: 'flight' | 'rank';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'gray' | 'inherit';
  className?: string;
}
```

**Usage:**
```tsx
import { Icon } from '@atoms/Icon';

<Icon name="flight" size="lg" color="primary" />
<Icon name="rank" size="md" color="gray" />
```

**Icons Available:**
- `flight` - Biểu tượng máy bay (flight.svg)
- `rank` - Biểu tượng xếp hạng (rank.svg)

**Sizes:**
- `sm` - 20x20px
- `md` - 24x24px (default)
- `lg` - 32x32px

---

## 🧩 Molecules (Combinations)

### 1. RadioCard

Card component kết hợp icon, text và radio button. Toàn bộ card có thể click.

**Props:**
```typescript
interface RadioCardProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  icon: 'flight' | 'rank';
  label: string;
  description?: string;
  value: string;
  name: string;
}
```

**Usage:**
```tsx
import { RadioCard } from '@molecules/RadioCard';

<RadioCard
  icon="flight"
  label="Dặm xét hạng"
  description="Chuyển đổi dặm thưởng sang"
  value="miles"
  name="conversion-type"
  checked={selected === 'miles'}
  onChange={() => setSelected('miles')}
/>
```

**Features:**
- Clickable card với radio button
- Icon với background tròn
- Description text (optional)
- Hover và active states
- Highlight khi được chọn (màu xanh primary)
- Smooth transitions

**Styling:**
- Background: `vna-gray-50` (default), `vna-primary-50` (checked)
- Border: `vna-gray-200` (default), `vna-primary-500` (checked)
- Padding: 16px-20px
- Border radius: `vna-radius-xl`

---

### 2. RadioGroup

Component quản lý nhóm radio buttons/cards.

**Props:**
```typescript
interface RadioGroupOption {
  value: string;
  label: string;
  [key: string]: any; // Cho phép thêm custom props
}

interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioGroupOption[];
  value?: string; // Controlled
  defaultValue?: string; // Uncontrolled
  onChange?: (value: string) => void;
  children?: (option: RadioGroupOption, isChecked: boolean) => React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  className?: string;
}
```

**Usage - Basic:**
```tsx
import { RadioGroup } from '@molecules/RadioGroup';

<RadioGroup
  name="conversion-type"
  label="Chọn loại chuyển đổi"
  options={[
    { value: 'flights', label: 'Chặng bay xét hạng' },
    { value: 'miles', label: 'Dặm xét hạng' }
  ]}
  value={selected}
  onChange={setSelected}
  direction="horizontal"
/>
```

**Usage - With RadioCard (Custom Render):**
```tsx
import { RadioGroup } from '@molecules/RadioGroup';
import { RadioCard } from '@molecules/RadioCard';

const options = [
  {
    value: 'flights',
    label: 'Chặng bay xét hạng',
    description: 'Chuyển đổi dặm thưởng sang',
    icon: 'rank' as const,
  },
  {
    value: 'miles',
    label: 'Dặm xét hạng',
    description: 'Chuyển đổi dặm thưởng sang',
    icon: 'flight' as const,
  },
];

<RadioGroup
  name="conversion-type"
  value={conversionType}
  onChange={setConversionType}
  options={options}
  direction="horizontal"
>
  {(option, isChecked) => (
    <RadioCard
      icon={option.icon}
      label={option.label}
      description={option.description}
      value={option.value}
      name="conversion-type"
      checked={isChecked}
      onChange={() => setConversionType(option.value)}
    />
  )}
</RadioGroup>
```

**Features:**
- Controlled và Uncontrolled modes
- Custom render với children function
- Horizontal hoặc Vertical layout
- Auto state management
- Type-safe với TypeScript

---

## 📄 Pages

### MilesConversionPage

Page demo form chuyển đổi dặm với RadioCard selection.

**Location:** `src/pages/MilesConversionPage/`

**Features:**
- Header với navigation
- Loyalty card display (placeholder)
- Radio card selection cho conversion type
- Current selection display
- Responsive layout

**Usage:**
```tsx
import { MilesConversionPage } from '@pages/MilesConversionPage';

function App() {
  return <MilesConversionPage />;
}
```

---

## 🎨 Styling Guide

### SCSS Variables

Tất cả components sử dụng SCSS variables với prefix `vna-`:

**Colors:**
- `vars.$vna-primary-*` - Primary colors (50-900)
- `vars.$vna-gray-*` - Gray scale
- `vars.$vna-error`, `vars.$vna-success`, etc.

**Spacing:**
- `vars.$vna-spacing-1` to `vars.$vna-spacing-24`

**Border Radius:**
- `vars.$vna-radius-md`, `vars.$vna-radius-lg`, `vars.$vna-radius-xl`

**Shadows:**
- `vars.$vna-shadow-sm`, `vars.$vna-shadow-md`, `vars.$vna-shadow-lg`

### Mixins

```scss
@use '@styles/variables' as vars;
@use '@styles/mixins' as mixins;

.my-component {
  @include mixins.vna-flex-center;
  @include mixins.vna-transition(background-color, border-color);
  padding: vars.$vna-spacing-4;
}
```

---

## 🚀 Development

### Chạy dev server:
```bash
npm run dev
```

### Build production:
```bash
npm run build
```

### Type check:
```bash
npm run lint
```

---

## 📝 Next Steps

Components đã sẵn sàng để mở rộng:

1. **Thêm form fields:**
   - Dropdown cho số dặm chuyển đổi
   - Input cho mã ưu đãi
   - Checkbox cho điều khoản

2. **Payment methods:**
   - RadioCard cho phương thức thanh toán
   - Thẻ quốc tế / Thẻ nội địa

3. **Validation:**
   - Form validation với error states
   - Toast notifications

4. **API Integration:**
   - Connect với backend API
   - Loading states

---

## 📚 Component Hierarchy

```
Atoms
├── Radio
├── Icon
├── Button
├── Input
└── Text

Molecules
├── RadioCard (uses: Icon, Text, Radio concept)
├── RadioGroup (manages: Radio/RadioCard)
├── FormField (uses: Input, Text)
└── Card

Organisms
├── Header
└── LoginForm

Templates
└── MainLayout

Pages
├── HomePage
└── MilesConversionPage
```
