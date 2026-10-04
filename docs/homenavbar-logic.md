# HomeNavbar — texnik qo'llanma

**Fayl**: [`src/app/components/headers/HomeNavbar.tsx`](../src/app/components/headers/HomeNavbar.tsx)
**CSS**: [`src/css/navbar.css`](../src/css/navbar.css) (`.home-navbar` bilan boshlanadigan qoidalar)

Bu hujjat faqat Home sahifasida (`location.pathname === '/'`) ishlatiladigan `HomeNavbar` komponentining mantig'ini tushuntiradi. Boshqa barcha sahifalarda (`/products`, `/orders`, `/help`, `/member-page` va h.k.) o'rniga `OtherNavbar` ishlatiladi — u alohida, soddaroq komponent.

---

## 1. Umumiy tuzilma

```
<div className="home-navbar">        ← to'liq kenglikdagi, to'q sariq fon (banner o'rnini bosuvchi)
  <motion.div ...>                   ← framer-motion bilan animatsiya qilinadigan "pill"
    <Container className="navbar-container">
      <Stack className="menu">
        logo | links (Home/Products/Orders/My Page/About Us) | Basket | Sign Up/Login yoki avatar
      </Stack>
    </Container>
  </motion.div>
</div>
<Hero />                             ← HomeNavbar'dan keyin, bosh sahifaning hero banneri
```

`<Hero />` shu komponent ichida chaqiriladi — ya'ni HomeNavbar hech qachon Hero'siz ko'rinmaydi (ikkalasi birga ishlaydi).

---

## 2. Scroll qilinganda "pill"ga aylanish effekti

Bu — HomeNavbar'ning eng muhim, "ajoyib" deb atalgan qismi: foydalanuvchi pastga scroll qilganda, to'liq kengликdagi navbar kichrayib, yuqorida suzib turuvchi, dumaloq ("pill") shaklga aylanadi.

### Holatni kuzatish

```tsx
const { scrollY } = useScroll();              // framer-motion hook — sahifa scroll pozitsiyasini kuzatadi
const [visible, setVisible] = useState(false);

useMotionValueEvent(scrollY, 'change', (latest) => {
  setVisible(latest > 100);                    // 100px dan ko'proq scroll qilinsa — pill holatiga o'tadi
});
```

### Animatsiya

```tsx
<motion.div
  animate={{
    width: visible ? 'fit-content' : '100%',
    borderRadius: visible ? '999px' : '0px',
    backdropFilter: visible ? 'blur(10px)' : 'none',
    boxShadow: visible ? '0 4px 20px rgba(0,0,0,0.15)' : 'none',
    y: visible ? 12 : 0,
  }}
  transition={{ type: 'spring', stiffness: 200, damping: 40 }}
  style={{
    position: 'fixed',
    top: 0,
    left: '50%',
    translateX: '-50%',
    zIndex: 50,
    maxWidth: '95vw',
    overflow: 'hidden',
  }}
>
```

`visible` holatiga qarab 5 ta xususiyat bir vaqtda, "spring" fizikasi bilan yumshoq o'zgaradi:

| Xususiyat | Oddiy holat | Scroll qilingan (pill) holat |
|---|---|---|
| `width` | `100%` (butun sahifa kengligi) | `fit-content` (faqat ichidagi kontentga mos) |
| `borderRadius` | `0px` (to'rtburchak) | `999px` (to'liq oval/pill) |
| `backdropFilter` | yo'q | `blur(10px)` (fon xiralashadi) |
| `boxShadow` | yo'q | yumshoq soya |
| `y` (vertikal joylashuv) | `0` | `12px` pastga (sahifa yuqori chetidan biroz ajraladi) |

`position: 'fixed'` + `left: '50%'` + `translateX: '-50%'` — bu klassik "gorizontal markazga joylashtirish" texnikasi, element kengligi o'zgarsa ham (100% → fit-content) u doim ekran markazida qoladi.

### Nega `width: 'fit-content'`, qattiq foiz (masalan `60%`) emas?

Bu loyihada **uzoq sinov-xato yo'li bosib o'tilgan** joy, shuning uchun alohida eslatib o'tiladi:

1. Avval `width: '60%'` ishlatilgan edi — bu ko'pincha ichidagi kontentdan (logo + linklar + tugmalar) KATTAROQ bo'lib, `justify-content: space-between` ortiqcha bo'sh joyni logo bilan linklar orasiga yoyib, ularni bir-biridan uzoqlashtirib yuborgan.
2. Keyin `45%`, so'ng `38%`ga tushirilgan — bu safar, aksincha, ba'zi ekran o'lchamlarida TOR bo'lib qolib, tugmalar (masalan "Login") pastki chekkadan "toshib" chiqqandek ko'ringan.
3. **Yakuniy, to'g'ri yechim**: foiz bilan taxmin qilish o'rniga `width: 'fit-content'` — pill har doim, qaysi ekranda bo'lishidan qat'i nazar, aniq ichidagi kontentga mos keladi, hech qachon ortiqcha bo'sh joy ham, toshib chiqish ham bo'lmaydi.

### `Container`ning qo'shimcha sozlamasi

```tsx
<Container
  className="navbar-container"
  sx={{
    width: visible ? 'auto' : '100%',
    px: visible ? '56px' : undefined,
  }}
>
```

MUI `Container` komponenti sukut bo'yicha `width: 100%` qo'yadi — agar buni `visible` holatida `auto`ga o'tkazmasak, u tashqi `motion.div`ning `fit-content` xususiyatini "zo'rlab" yana 100%ga kengaytirib yuboradi. `px: '56px'` esa pill ichida kontent bilan dumaloq chetlar orasida bo'shliq (padding) yaratadi — bo'lmasa kontent chetga tegib turib, hunuk ko'rinadi.

### `overflow: 'hidden'` — nega muhim

Agar bu bo'lmasa, pill fonining o'zi dumaloq bo'lsa-da, ICHIDAGI elementlar (masalan Login tugmasi) o'z to'rtburchak shaklida chetga "chiqib" ko'rinishi mumkin, chunki hech narsa ularni pillning dumaloq chegarasiga kesib qo'ymaydi. `overflow: 'hidden'` barcha ichki kontentni aynan pill shakliga moslab kesadi.

---

## 3. Navigatsiya linklari

```tsx
<Stack className="links">
  <NavLink to="/">Home</NavLink>
  <NavLink to="/products">Products</NavLink>
  {authMember && <NavLink to="/orders">Orders</NavLink>}
  {authMember && <NavLink to="/member-page">My Page</NavLink>}
  <NavLink to="/help">About Us</NavLink>
  <Basket ... />
  {!authMember ? (Sign Up + Login tugmalari) : (avatar + logout menyu)}
</Stack>
```

**Diqqat**: "My Page" linki avval noto'g'ri `/client-page`ga ishora qilar edi (bunday route `App.tsx`da mavjud emas edi) — bu `App.tsx`dagi `<Route path="/">` da `exact` yo'qligi sabab, HomePage'ga "tushib ketar" edi (route mos kelmasa ham). Ikkala joy ham tuzatilgan:
- `HomeNavbar.tsx`: `/client-page` → `/member-page`
- `App.tsx`: `<Route path="/">` → `<Route path="/" exact>` (kelajakda shunga o'xshash xatolarni oldini olish uchun)

`Orders` va `My Page` linklari faqat `authMember` mavjud bo'lganda (foydalanuvchi tizimga kirgan bo'lsa) ko'rinadi.

---

## 4. Auth tugmalari (`nav-auth-btn`)

```css
.home-navbar .navbar-container .menu .links .nav-auth-btn {
  border: 2px solid #f8f8ff;
  color: #f8f8ff;
  font-weight: 700;
}

.home-navbar .navbar-container .menu .links .nav-auth-btn:hover {
  border: 2px solid #f8f8ff;
  background: rgba(248, 248, 255, 0.15);
}
```

Sign Up va Login — ikkalasi ham bir xil `variant="outlined"` + `nav-auth-btn` klassidan foydalanadi (oldin ikkalasi har xil uslubda — biri shaffof, biri ko'k fon — edi, bu birlashtirilgan). Shu qalin (2px) oq border va qalin (bold) matn, to'q sariq fon (`.home-navbar`ning o'zi) ustida yaxshi ko'rinishi uchun tanlangan.

`OtherNavbar.tsx`da ham xuddi shu `nav-auth-btn` klassi ishlatiladi, lekin `.other-navbar` doirasida alohida CSS qoidasi bilan (bir xil uslub, boshqa fon rangiga moslashtirilgan).

---

## 5. Logo o'lchami

```css
.home-navbar .navbar-container .menu .brand-logo {
  width: 220px;
  height: 60px;
}
```

`OtherNavbar`dagi logo ham aynan shu o'lchamga moslashtirilgan (avval `180x40px` edi, ikkalasi bir xil bo'lishi uchun tenglashtirildi).

---

## 6. Savat (Basket)

`<Basket />` — alohida komponent ([`src/app/components/headers/Basket.tsx`](../src/app/components/headers/Basket.tsx)), `.links` qatorida o'rnatilgan. Bosilganda MUI `Menu` (popup) ochiladi — savatdagi mahsulotlar, `+`/`-` miqdor tugmalari, umumiy narx va "Order" tugmasini ko'rsatadi. Dizayni `.basket-frame` klassi orqali `navbar.css`da (oq fon, yashil urg'u ranglar) boshqariladi.

---

## 7. Foydalanuvchi avatari va Logout

```tsx
{!authMember ? (
  <> Sign Up va Login tugmalari </>
) : (
  <img
    className="user-avatar"
    src={authMember?.clientImage ? `${serverApi}/${authMember.clientImage}` : '/icons/default-user.svg'}
    onClick={handleLogoutClick}
  />
)}
```

Tizimga kirilgan bo'lsa, Sign Up/Login tugmalari o'rniga foydalanuvchi rasmi (yoki standart avatar) chiqadi. Shu rasm bosilganda MUI `Menu` ochilib, "Logout" tugmasini ko'rsatadi.

---

## 8. `OtherNavbar`ga qo'llash uchun eslatma

`OtherNavbar.tsx` — bu komponentning soddalashtirilgan, scroll-effektsiz versiyasi (chunki u Home bo'lmagan sahifalarda, odatda qisqaroq kontent bilan ishlatiladi). Agar kelajakda `OtherNavbar`ga ham shu "scroll qilinganda pillga aylanish" effektini qo'shish kerak bo'lsa:

1. Xuddi shu `useScroll`/`useMotionValueEvent`/`visible` state naqshini ko'chiring
2. `width: 'fit-content'` yondashuvini ishlating (foiz bilan EMAS — yuqoridagi 2-bo'limdagi sabablarga qarang)
3. `overflow: 'hidden'`ni unutmang
4. `Container`ning `width`/`px` sozlamalarini `visible`ga bog'lang
