# Сайн ус

"Сайн ус" — ус хангамжийн цогц шийдэл үзүүлдэг компанийн албан ёсны вэбсайт. Гүйн худаг, усны нөөцийн сав, шүүлтүүрийн систем, ариутгалын үйлчилгээг хэрэглэгчийн хэрэгцээнд тохируулан санал болгодог.

## Технологи

- **Next.js 15** (App Router)
- **React 19**, **TypeScript**
- **CSS Modules** — анимацийн сан ашиглаагүй, усны эффектүүдийг canvas болон CSS-ээр хийсэн
- Шрифт: `@fontsource-variable/geologica`, `@fontsource-variable/onest`

## Сайтын бүтэц

| Бүлэг | Тайлбар |
|---|---|
| `Preloader` | Нэвтрэх анимаци — ус чанадаж хуваагдаж хуудас нээгдэнэ |
| `Navbar` | Гарчиг, меню, fullscreen навигаци |
| `Hero` | Том гарчиг, усны canvas, савлах цийдэн (bubbles) |
| `Services` | Үйлчилгээний жагсаалт: худаг, нөөцийн сав, шүүлтүүр, ариутгал |
| `CompanyContent` | Танилцуулга, төсөл, түнш, Түгээмэл асуулт (FAQ), холбогдох |
| `Gallery` | Бүтээгдэхүүний каталог + `/uilchilgee` зургийн(lightbox) харагдац |
| `PartnerShowcase` / `Partners` | Түншийн лого автоматаар эргэх мөр |
| `Labs` | Усны шинжилгээ хийдэг байгууллагуудын танилцуулга |
| `RequestForm` | Үйлчилгээ хүсэх маягт |
| `/uilchilgee` | Үйлчилгээний дэлгэрэнгүй хуудас |

## Ажлуулж эхлэх

```bash
npm install
npm run dev
```

Дараагийн командууд:

```bash
npm run build   #
npm run start   # сервер
```

## Төслийн бүтэц

```
app/                    layout, globals.css, гол хуудас, /uilchilgee
components/             Бүх UI компонент (Preloader, Navbar, Hero, Services ...)
hooks/useMagnetic.ts    Соронзон товчнуудын эффект
public/                 Зураг, медиа (media/, uilchilgee/, зураг/ г.м.)
```

## Брэнд токен

Брэндийн өнгө, фонт, хязгаарлалт `app/globals.css` доторх `:root`-д хадгалагдсан. Wordmark-ийг `Navbar.tsx` (BRAND) болон `Preloader.tsx` (WORD)-аас өөрчлөх.
