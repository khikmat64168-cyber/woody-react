# Woody frontend — Deploy

Jonli sayt: **https://woody-shop.eastasia.cloudapp.azure.com**

Bu repo faqat React frontend'ni deploy qiladi. Server, Nginx, SSL, xarajatlar, xavfsizlik va
resurslarni o'chirish haqida to'liq ma'lumot backend repo'sida:
**[woody/DEPLOY.md](https://github.com/khikmat64168-cyber/woody/blob/main/DEPLOY.md)**

## Arxitektura (qisqacha)

```
brauzer ──HTTPS──▶ Nginx (Azure VM)
                     ├── /  → shu repo'ning build'i  (/srv/woody-react/current)
                     └── /client /product /order /uploads /admin → backend konteyner
```

Frontend va API **bitta domenda**, shuning uchun build'da `REACT_APP_API_URL=""`:
so'rovlar nisbiy yo'l bilan ketadi (`/product/all`) va cookie'lar birinchi tomon bo'ladi.

## CI/CD — `.github/workflows/ci-cd.yml`

1. Har push va PR'da: `npm ci --legacy-peer-deps` → `npm run build`.
   `CI=false` — hozir 77 ta ESLint ogohlantirishi bor (asosan unused-vars, `img` alt);
   ular logda ko'rinadi, lekin build'ni to'xtatmaydi. Tozalangach `CI=true` qiling.
2. Faqat `main` ga push'da: build VM'ga `/srv/woody-react/releases/<commit-sha>` sifatida
   rsync qilinadi → `current` symlink'i **atomik** almashtiriladi → oxirgi 3 ta release saqlanadi.
3. Oxirida HTTPS orqali sahifa tekshiriladi.

```bash
git push origin develop          # faqat build
git push origin develop:main     # build + deploy
```

## Secrets

`VM_HOST`, `VM_USER` (`deploy`), `VM_SSH_KEY`, `VM_KNOWN_HOSTS` — backend repo bilan bir xil.

## Rollback

```bash
ssh -i ~/.ssh/woody_azure woodyadmin@woody-shop.eastasia.cloudapp.azure.com
ls -1t /srv/woody-react/releases                                   # yangi → eski
sudo -u deploy ln -sfn /srv/woody-react/releases/<eski-sha> /srv/woody-react/current
```
Yoki GitHub Actions'da eski muvaffaqiyatli run'ni **Re-run** qiling.

## Remote'lar

- `origin` → `khikmat64168-cyber/woody-react` (shu repo)
- `burak-template` → `khikmat64168-cyber/burak-react` (asl shablon, faqat ma'lumot uchun)
