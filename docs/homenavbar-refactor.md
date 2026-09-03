# HomeNavbar.tsx: Eskisidan yangisiga — to'liq o'zgarishlar tarixi

Bu fayl PPT/slayd generatsiya qilish uchun promptlar ko'rinishida yozilgan, shu bilan birga **texnik reference** sifatida ham ishlatilishi mumkin — har bir o'zgarish qaysi faylda, qaysi qatorda, nima uchun qilinganini bildiradi. Maqsad: xuddi shu mantiqni `OtherNavbar.tsx`ga ham qo'llash uchun to'liq qo'llanma bo'lish.

---

## SLAYD 1 — Boshlang'ich holat (o'zgarishlardan oldin)

**Fayl**: `src/app/components/headers/HomeNavbar.tsx`

Original struktura:

```tsx
return (
  <div className="home-navbar">
    <Container className="navbar-container">
      <Stack className="menu">
        {/* logo, linklar, basket, faqat "Login" tugmasi */}
      </Stack>
      <Stack className={'header-frame'}>
        <Stack className={'detail'}>
          <Box className={'head-main-txt'}>World's Most Elegant Furniture</Box>
          <Box className={'wel-txt'}>The Choice, not just a choice</Box>
          <Box className={'service-txt'}> 24hours service</Box>
          <Box className={'signup'}>
            {!authMember ? (
              <Button
                variant={'contained'}
                className={'signup-button'}
                onClick={() => setSignupOpen(true)}
              >
                SIGN UP
              </Button>
            ) : null}
          </Box>
        </Stack>
        <Box className={'logo-frame'}>
          <div className={'logo-img'}></div>
        </Box>
      </Stack>
    </Container>
  </div>
);
```

**Fayl**: `src/css/navbar.css`

```css
.home-navbar {
  width: 100%;
  height: 773px; /* qattiq belgilangan balandlik */
  display: flex;
  background: url('/public/img/banner.webp');
  background-size: cover;
}
.home-navbar .navbar-container {
  margin-top: 55px;
  height: 642px; /* qattiq belgilangan balandlik */
}
```

Xususiyatlar: statik matnli katta banner (`header-frame`), qattiq piksel balandliklar, scroll-animatsiya yo'q, mobil moslashuv yo'q.

---

## SLAYD 2 — Yangi `Hero.tsx` komponenti yaratildi

**Fayl**: `src/app/screens/homePage/Hero.tsx` (**yangi fayl**, to'liq yaratildi)

**Manba**: foydalanuvchi Tailwind CSS + `lucide-react` asosida tayyor dizayn kodi tashladi (Hero banner + Bento grid showcase). Loyihada Tailwind yo'qligi sababli, **1:1 vizual natija MUI `sx` prop bilan qayta yozildi**:

- Tailwind `rounded-3xl` → MUI `sx={{ borderRadius: '24px' }}`
- Tailwind `bg-stone-900` → `sx={{ bgcolor: '#1C1917' }}`
- Tailwind `backdrop-blur-md` → `sx={{ backdropFilter: 'blur(12px)' }}`
- `lucide-react` ikonkalar (`ShoppingBag`, `ArrowUpRight`, `Sparkles`, `Eye`) → `@mui/icons-material` (`RemoveRedEyeIcon`, `NorthEastIcon`, `AutoAwesomeIcon`) — loyihada allaqachon bor kutubxona, yangi dependency qo'shilmadi
- Pulsatsiya animatsiyasi (yashil nuqta) — `@mui/material/styles`dan `keyframes` funksiyasi bilan yozildi:

```tsx
const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  75%, 100% { transform: scale(2.2); opacity: 0; }
`;
```

**Ikkita tugma funksionalligi**:

```tsx
const history = useHistory(); // react-router-dom v5

const scrollToNewFurnitures = () => {
  document.getElementById('new-furnitures-section')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// "Shopping" tugmasi:
onClick={() => history.push('/products')}

// "Explore Recently added Collection" tugmasi:
onClick={scrollToNewFurnitures}
```

**Bog'liq o'zgarish** — `src/app/screens/homePage/NewFurnitures.tsx`, qator 36:

```diff
- <div className={'new-products-frame'}>
+ <div id="new-furnitures-section" className={'new-products-frame'}>
```

(Bu `id` — yuqoridagi `scrollToNewFurnitures` funksiyasining nishoni, ya'ni scroll shu elementga qarab yo'naladi.)

---

## SLAYD 3 — Eski "header-frame" olib tashlandi, `Hero` uning o'rniga qo'yildi

**Fayl**: `src/app/components/headers/HomeNavbar.tsx`

1. Import qo'shildi (qator 17):

```tsx
import Hero from '../../screens/homePage/Hero';
```

2. Butun `<Stack className={'header-frame'}>...</Stack>` bloki (World's Most Elegant Furniture matni, wel-txt, service-txt, signup, logo-frame — hammasi) **butunlay o'chirildi**.

3. **"SIGN UP" tugmasi yo'qolib qolmasligi uchun** — u yagona joy edi qayerdan `AuthenticationModal`ning signup oynasi ochilardi (`OtherNavbar`da bu tugma umuman yo'q edi, faqat prop sifatida ishlatilmay yotardi). Shu sabab, `header-frame` o'chirilishidan oldin, Sign Up tugmasi `menu` Stack ichiga, Login tugmasi yoniga ko'chirildi:

```tsx
{!authMember ? (
  <>
    <Box>
      <Button variant="outlined" onClick={() => setSignupOpen(true)} sx={{ mr: 1 }}>
        Sign Up
      </Button>
    </Box>
    <Box>
      <Button variant="contained" className="login-button" onClick={() => setLoginOpen(true)}>
        Login
      </Button>
    </Box>
  </>
) : (
  /* avatar img — o'zgarmagan */
)}
```

4. Return JSX qayta qurildi — `<Hero />` endi `.home-navbar` divi **tashqarisida**, unga qo'shni (sibling) sifatida chiqadi, shu sabab butun qaytariladigan JSX `<>...</>` Fragment bilan o'ralishi kerak bo'ldi:

```tsx
return (
  <>
    <div className="home-navbar">
      <Container className="navbar-container">
        <Stack className="menu">{/* ... */}</Stack>
      </Container>
    </div>
    <Hero />
  </>
);
```

**Nega tashqarida**: `.home-navbar` ichidagi `Container` MUI'ning ~1200px `maxWidth` cheklovini olib keladi. `Hero` esa to'liq kenglikda (full-width) chiqishi kerak edi — shuning uchun `Container`ning ta'siridan tashqarida joylashtirildi.

**Bog'liq o'zgarish** — `src/app/screens/homePage/index.tsx`:

```diff
- import Hero from './Hero';
  ...
- <Statistics />
- <Hero />
+ <Statistics />
  <PopularFurnitures />
```

(`Hero` endi `HomeNavbar` orqali chiqadi, shuning uchun bu yerdan olib tashlandi — aks holda ikki marta chiqib qolardi.)

---

## SLAYD 4 — CSS: qattiq balandliklar olib tashlandi

**Fayl**: `src/css/navbar.css`

```diff
  .home-navbar {
    width: 100%;
-   height: 773px;
    display: flex;
-   background: url("/public/img/banner.webp");
-   background-size: cover;
+   background-color: #e78a07;
  }

  .home-navbar .navbar-container {
-   margin-top: 55px;
-   height: 642px;
+   padding: 20px 0;
  }
```

**Nega**: eski qattiq balandlik (773px/642px) faqat `header-frame`ning katta matn blokiga mos hisoblangan edi. `header-frame` o'chirilgandan keyin, bu balandlikni saqlab qolsa, nav qatoridan keyin ~700px bo'sh (dekorativ) joy qolib ketardi. Shu sabab avtomatik balandlikka (`padding` bilan) o'tkazildi.

_(Eslatma: `background-color: #e78a07` va background-image'ning izohga olinishi — bu foydalanuvchining o'zi keyinroq qo'lda kiritgan o'zgarish, mendan emas.)_

---

## SLAYD 5 — `Hero.tsx` to'liq kenglikka (full-width) o'tkazildi

**Fayl**: `src/app/screens/homePage/Hero.tsx`

```diff
- import { Box, Container, Stack, Button, Typography } from '@mui/material';
+ import { Box, Stack, Button, Typography } from '@mui/material';

  return (
    <div className={'hero-frame'}>
-     <Container>
+     <Box sx={{ width: '100%', px: { xs: 2, sm: 3, md: 6 } }}>
        {/* Hero Main Banner */}
        ...
-     </Container>
+     </Box>
    </div>
  );
```

**Nega**: MUI `Container`ning default `maxWidth="lg"` (~1200px) cheklovi Hero bannerini ekranning o'rtasida "qisqa" ko'rsatib turgan edi. `Container` olib tashlanib, o'rniga faqat gorizontal padding beruvchi oddiy `Box` qo'yildi — natijada banner deyarli butun brauzer kengligini egallaydi.

---

## SLAYD 6 — Scroll'da kichrayadigan navbar (`framer-motion`)

**O'rnatilgan kutubxona**: `yarn add framer-motion` (loyihada `npm install` emas, **`yarn`** ishlatilishi kerak edi — sababi: loyihada eski `@material-ui/core@4` va yangi `@mui/material@5` bir vaqtda mavjud, ularning `@types/react` talablari zid, `npm`(v7+) buni qat'iy tekshirib rad etadi, `yarn` esa bunga toqat qiladi).

**Fayl**: `src/app/components/headers/HomeNavbar.tsx`

1. Import (qator 19):

```tsx
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
```

2. **MUHIM XATO VA TUZATISH**: dastlab bu uch qator komponent funksiyasidan **tashqarida** (modul darajasida) yozilgan edi:

```tsx
// ❌ NOTO'G'RI — komponentdan tashqarida
const { scrollY } = useScroll();
const [visible, setVisible] = useState(false);
useMotionValueEvent(scrollY, 'change', (latest) => {
  setVisible(latest > 100);
});

interface HomeNavbar { ... }
export default function HomeNavbar(props) { ... }
```

Bu React'ning "Rules of Hooks" qoidasini buzadi ("Hook cannot be called at the top level") va build'ni to'liq to'xtatadi. **Tuzatish** — bu 3 qatorni funksiya ICHIGA, `useGlobals()`dan keyin, `return`dan oldin ko'chirish edi:

```tsx
// ✅ TO'G'RI
export default function HomeNavbar(props: HomeNavbar) {
  const { ...props } = props;
  const { authMember } = useGlobals();

  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 100);
  });

  return ( ... );
}
```

3. `<Container className="navbar-container">` endi `motion.div` bilan o'raldi, `visible` holatiga qarab animatsiyalanadi:

```tsx
<motion.div
  animate={{
    width: visible ? '60%' : '100%',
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
  }}
>
  <Container className="navbar-container">
    <Stack className="menu">{/* ... */}</Stack>
  </Container>
</motion.div>
```

**Mantiq**: `useScroll()` — sahifa scroll pozitsiyasini kuzatadi (`scrollY`, bu "motion value"). `useMotionValueEvent` — `scrollY` o'zgargan sari ishga tushadigan listener; agar 100px'dan ko'p scroll bo'lsa, `visible = true`. `motion.div`ning `animate` prop'i — `visible` holatiga qarab kenglik/radius/blur/soya/vertikal joylashuvni **spring** (tabiiy sakrab-egiluvchi) animatsiya bilan o'zgartiradi.

⚠️ **Yon ta'sir**: `position: 'fixed'` qo'yilgani sababli navbar endi sahifa oqimidan chiqib ketadi (boshqa elementlar uni "hisobga olmaydi") — bu hozircha alohida hal qilinmagan, `Hero`/`.homepage`ga yuqoridan bo'shliq (padding-top) berish kerak bo'lishi mumkin.

---

## SLAYD 7 — `Hero`ni faqat bosh sahifada ko'rsatish (REJALASHTIRILGAN, hali qo'llanilmagan)

Bu qadam **muhokama qilindi, lekin hali to'liq amalga oshirilmagan** — `OtherNavbar`ni olib tashlab, `HomeNavbar`ni barcha sahifalarda universal qilish rejasi bilan bog'liq.

**Muammo**: agar `HomeNavbar` (ichida `<Hero />` bilan) barcha route'larda ishlatilsa, `Hero` banneri Products/Orders/Help sahifalarida ham chiqib qoladi ("hamma joyni Home qilib qo'yadi").

**Taklif qilingan yechim** (`HomeNavbar.tsx` ichida):

```tsx
import { NavLink, useLocation } from 'react-router-dom'; // useLocation qo'shiladi

export default function HomeNavbar(props: HomeNavbar) {
  ...
  const location = useLocation(); // joriy URL yo'lini olish

  return (
    <>
      <div className="home-navbar">...</div>
      {location.pathname === '/' && <Hero />}  {/* faqat "/" da chiqadi */}
    </>
  );
}
```

**Holat**: `import { NavLink, useLocation } from 'react-router-dom';` allaqachon qo'shilgan, lekin `const location = useLocation();` va shartli `{location.pathname === '/' && <Hero />}` **hali yozilmagan** — hozir faylda hali oddiy `<Hero />` (shartsiz) turibdi. Shu ikki qadam qolgan.

---

## SLAYD 8 — `OtherNavbar.tsx`ga qo'llash uchun qo'llanma

Hozirgi `OtherNavbar.tsx` — eski uslubda, `HomeNavbar`dan mustaqil, quyidagi farqlar bilan:

- CSS klassi: `.other-navbar` (`.home-navbar` emas)
- Logo: eski `bumarak.svg` (yangi `woody.svg` emas — bu nomuvofiqlik, albatta almashtiriladi)
- Hech qanday `framer-motion`/scroll-shrink animatsiyasi yo'q
- `Hero` yo'q (va kerak ham emas — Hero faqat home'ga xos)
- `setSignupOpen` prop sifatida bor, lekin **hech qayerda chaqirilmaydi** ("Sign Up" tugmasi yo'q)

**Eng tavsiya etiladigan yo'l** (oldingi suhbatlarda muhokama qilingan): `OtherNavbar.tsx`ni butunlay o'chirib, `HomeNavbar`ni (Slayd 7dagi shart bilan) barcha sahifalarda ishlatish — bu Slayd 2-6dagi barcha ishni takrorlashning oldini oladi.

**Agar baribir `OtherNavbar.tsx`ni alohida saqlab, unga xuddi shu animatsiyani qo'shmoqchi bo'lsangiz**, quyidagi qadamlarni takrorlang:

1. `import { motion, useScroll, useMotionValueEvent } from 'framer-motion';` qo'shing
2. `useScroll()`, `useState(false)`, `useMotionValueEvent(...)`ni **komponent funksiyasi ICHIGA** (Slayd 6dagi xatoni takrorlamang!) joylashtiring
3. `<Container className="navbar-container">`ni Slayd 6dagi `motion.div` bilan o'rang
4. Logo'ni `bumarak.svg`dan `woody.svg`ga almashtiring (izchillik uchun)
5. `Hero` kerak emas — bu sahifalarda banner bo'lmaydi
6. CSS: `.other-navbar` uchun ham `navbar.css`dagi Slayd 4-ga o'xshash — qattiq balandlik bo'lsa, avtomatik balandlikka o'tkazing

---

## Xulosa jadvali

| Fayl                                         | Holat                | Asosiy o'zgarish                                                                                     |
| -------------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------- |
| `src/app/screens/homePage/Hero.tsx`          | Yangi yaratildi      | Tailwind dizayn → MUI `sx`, full-width, 2 ta funksional tugma                                        |
| `src/app/components/headers/HomeNavbar.tsx`  | Katta o'zgartirildi  | `header-frame` o'chirildi, Sign Up ko'chirildi, `Hero` qo'shildi, scroll-shrink animatsiya qo'shildi |
| `src/css/navbar.css`                         | O'zgartirildi        | Qattiq balandliklar (773px/642px) olib tashlandi                                                     |
| `src/app/screens/homePage/index.tsx`         | Kichik o'zgarish     | `<Hero />` bu yerdan olib tashlandi (dublikatning oldini olish)                                      |
| `src/app/screens/homePage/NewFurnitures.tsx` | Kichik o'zgarish     | `id="new-furnitures-section"` qo'shildi (scroll nishoni)                                             |
| `package.json`                               | Dependency qo'shildi | `framer-motion`                                                                                      |
| `src/app/components/headers/OtherNavbar.tsx` | **Tegilmagan**       | Hali eski holatda — shu fayl endi moslashtirilishi kerak                                             |
