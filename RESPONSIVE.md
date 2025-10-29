# Responsive Design Documentation

## 📱 Breakpoints

Project sử dụng breakpoints được định nghĩa trong `src/styles/variables.scss`:

```scss
$vna-breakpoint-sm: 640px;   // Mobile landscape
$vna-breakpoint-md: 768px;   // Tablet
$vna-breakpoint-lg: 1024px;  // Desktop
$vna-breakpoint-xl: 1280px;  // Large desktop
$vna-breakpoint-2xl: 1536px; // Extra large
```

### Usage với Mixin:

```scss
@use '@styles/mixins' as mixins;

.my-component {
  // Mobile first - styles mặc định cho mobile
  padding: 12px;

  // Tablet and up (>= 768px)
  @include mixins.vna-respond-to('md') {
    padding: 20px;
  }
}
```

---

## 🎨 Component Responsive Behaviors

### 1. RadioCard

**Mobile (< 768px):**
- Padding: `12px` (spacing-3)
- Gap: `8px` (spacing-2)
- Icon size: `40x40px`
- Description: `11px`
- Label: `14px`
- Border radius: `8px` (radius-lg)
- Min height: `70px`

**Tablet+ (>= 768px):**
- Padding: `20px`
- Gap: `12px`
- Icon size: `48x48px`
- Description: `12px` (font-size-xs)
- Label: `16px` (font-size-base)
- Border radius: `16px`
- Min height: `84px`

```scss
.vna-radio-card {
  // Mobile styles
  padding: vars.$vna-spacing-3;
  gap: vars.$vna-spacing-2;

  // Tablet+
  @include mixins.vna-respond-to('md') {
    padding: 20px;
    gap: 12px;
  }
}
```

---

### 2. RadioGroup

**Mobile (< 768px):**
- **Always vertical layout** (bất kể prop `direction`)
- Gap: `8px` (spacing-2)
- Full width options
- Label: `14px` (font-size-sm)

**Tablet+ (>= 768px):**
- Respects `direction` prop (horizontal/vertical)
- Gap: `12px` (spacing-3)
- Flexible width options
- Label: `16px` (font-size-base)

```tsx
// Component sẽ tự động responsive
<RadioGroup
  direction="horizontal"  // Chỉ horizontal trên tablet+, vertical trên mobile
  options={options}
>
  {/* ... */}
</RadioGroup>
```

```scss
.vna-radio-group {
  &__options {
    flex-direction: column; // Always vertical on mobile

    @include mixins.vna-respond-to('md') {
      // horizontal class được apply ở đây
    }
  }
}
```

---

### 3. MilesConversionPage

**Mobile (< 768px):**
- Page padding: `16px 0` (spacing-4)
- Section padding: `16px` (spacing-4)
- Section gap: `16px` (spacing-4)
- Card padding: `20px` (spacing-5)
- Border radius: `8px` (radius-lg)
- H1: `24px` (font-size-2xl)
- Section title: `18px` (font-size-lg)

**Tablet+ (>= 768px):**
- Page padding: `32px 0` (spacing-8)
- Section padding: `24px` (spacing-6)
- Section gap: `24px` (spacing-6)
- Card padding: `32px` (spacing-8)
- Border radius: `16px` (radius-xl)
- H1: `30px` (font-size-3xl)
- Section title: `20px` (font-size-xl)

---

## 🎯 Responsive Strategy: Mobile First

Tất cả components được thiết kế theo **mobile-first approach**:

1. **Default styles** = Mobile styles
2. **Media queries** = Progressive enhancement cho màn hình lớn hơn

### Example Pattern:

```scss
.component {
  // Mobile styles (default)
  padding: 12px;
  font-size: 14px;
  flex-direction: column;

  // Tablet (768px+)
  @include mixins.vna-respond-to('md') {
    padding: 20px;
    font-size: 16px;
    flex-direction: row;
  }

  // Desktop (1024px+)
  @include mixins.vna-respond-to('lg') {
    padding: 24px;
  }
}
```

---

## 📊 Testing Responsive Design

### Browser DevTools:

**Chrome/Edge:**
1. F12 để mở DevTools
2. Ctrl/Cmd + Shift + M để toggle Device toolbar
3. Chọn device presets hoặc tùy chỉnh width

**Common Test Viewports:**
- iPhone SE: 375px
- iPhone 12/13/14: 390px
- iPad: 768px
- Desktop: 1280px

### VS Code Extension:

Có thể dùng extension "Browser Preview" để test trực tiếp trong VS Code.

---

## 🚀 Build & Dev

### Development:
```bash
npm run dev
```
Server: http://localhost:5174/

### Production Build:
```bash
npm run build
```

CSS file size: ~16.5KB (compressed: ~4KB)

---

## 📝 Best Practices

### 1. Touch Targets (Mobile)

Tất cả clickable elements có **minimum size 44x44px** (Apple/Google recommendation):
- RadioCard min-height: `70px` (mobile)
- Radio indicator: `20x20px`
- Button min-height: `32px` (sm), `40px` (md), `48px` (lg)

### 2. Text Readability

- Minimum font-size: `11px` (description on mobile)
- Body text: `14px` (mobile), `16px` (desktop)
- Line-height: `1.2-1.5` cho readability

### 3. Spacing

Mobile có ít không gian hơn:
- Gap giảm: `12px → 8px`
- Padding giảm: `20px → 12px`
- Margin giảm: `24px → 16px`

### 4. Layout Shifts

**RadioGroup tự động chuyển layout:**
- Desktop: Horizontal (2 cards cạnh nhau)
- Mobile: Vertical (2 cards chồng lên nhau)

Tránh horizontal scrolling trên mobile!

---

## 🎨 Visual Comparison

### RadioCard Size Comparison:

```
Mobile:
┌─────────────────────────┐
│ [icon] Text             │ Height: 70px
│        Description    ○ │ Padding: 12px
└─────────────────────────┘

Desktop:
┌───────────────────────────────┐
│ [icon] Text                   │ Height: 84px
│        Description          ○ │ Padding: 20px
└───────────────────────────────┘
```

### RadioGroup Layout:

```
Mobile (Vertical):
┌─────────────┐
│   Option 1  │
└─────────────┘
┌─────────────┐
│   Option 2  │
└─────────────┘

Desktop (Horizontal):
┌─────────────┐  ┌─────────────┐
│   Option 1  │  │   Option 2  │
└─────────────┘  └─────────────┘
```

---

## 🔧 Customization

Muốn điều chỉnh breakpoints? Edit `src/styles/variables.scss`:

```scss
// Ví dụ: Muốn tablet breakpoint sớm hơn
$vna-breakpoint-md: 600px;  // Thay vì 768px
```

Tất cả components sẽ tự động responsive theo breakpoint mới!

---

## 📱 Supported Devices

**Tested and optimized for:**
- ✅ iPhone SE (375px)
- ✅ iPhone 12/13/14 (390px)
- ✅ iPhone 14 Pro Max (430px)
- ✅ iPad (768px)
- ✅ iPad Pro (1024px)
- ✅ Desktop (1280px+)

**Browser Support:**
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+
