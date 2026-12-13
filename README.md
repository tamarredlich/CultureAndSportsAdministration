# מערכת תמיכות – מינהל התרבות והספורט

מערכת פנימית לעובדי המשרד לאיתור ולניהול בקשות תמיכה. היא מאפשרת:

- **חיפוש מובנה:** סינון לפי סוג גוף מגיש, תחום תמיכה, סטטוס בקשה ושנת תמיכה, בכל צירוף.
- **תשאול בשפה חופשית:** משפט בעברית (למשל *"הצג בקשות שאושרו לעמותות בספורט ב-2025"*) מפוענח למסננים. המסננים שזוהו מוצגים לצד התוצאות.
- **שאילתות שמורות:** שמירת החיפוש הנוכחי בשם, הפעלתו בלחיצה אחת ומחיקתו.

המסמכים המלאים נמצאים בתיקייה `docs/`:
- דרישות המוצר: `docs/product_requirements_document_prd.md`
- חוזה ה-API בין הלקוח לשרת: `.claude/skills/implement-server/api-contract.md`

---

## דרישות מקדימות

| כלי | גרסה |
|---|---|
| [.NET SDK](https://dotnet.microsoft.com/download) | 10.0 ומעלה |
| [Node.js](https://nodejs.org/) | ‎20.19 ומעלה, או ‎22.12 ומעלה (כולל npm) |

אין צורך להתקין מסד נתונים: SQLite הוא קובץ מקומי שנוצר אוטומטית.

---

## התקנה והרצה מקומית

יש להריץ את השרת ואת הלקוח **בשני חלונות טרמינל נפרדים**, מתיקיית השורש של הפרויקט.

### 1. השרת (API)

```bash
dotnet run --project server/src/GrantsManagement.Api
```

- השרת עולה בכתובת **http://localhost:5080**. ההרצה מוכנה כשמופיעה השורה `Now listening on: http://localhost:5080`.
- בהרצה הראשונה נוצר מסד הנתונים `grants.db` (בתיקייה `server/src/GrantsManagement.Api`), ומוזנים אליו כ-60 נתוני דוגמה של בקשות תמיכה לשנים 2023–2025.
- תיעוד אינטראקטיבי של ה-API (Swagger): **http://localhost:5080/swagger**

> כדי להתחיל ממסד נתונים נקי, יש לעצור את השרת, למחוק את הקובץ `grants.db` ולהריץ שוב.

### 2. Client Side

```bash
cd client
npm install
npm run dev
```

- הממשק עולה בכתובת **http://localhost:5173**. זוהי גם הכתובת היחידה שהשרת מתיר לה גישה (CORS).
- כברירת מחדל הלקוח פונה ל-API בכתובת `http://localhost:5080/api`. לשינוי הכתובת יש להעתיק את `client/.env.example` לקובץ `client/.env` ולעדכן בו את `VITE_API_BASE_URL`.

> **השרת חייב לפעול לפני פתיחת הממשק.** אחרת תוצג ההודעה "לא ניתן להתחבר לשרת".

---

## Technologies

### שרת – `server/`

- .NET 10 / ASP.NET Core Web API
- 3-layer architecture in separate projects (Api / Application / Infrastructure)
- Entity Framework Core + SQLite
- Built-in Dependency Injection
- Rule-based Hebrew free-text parser (`KeywordQueryParser` behind `IQueryParser`)
- ProblemDetails + `IExceptionHandler`
- OpenAPI + Swagger UI
- xUnit

### לקוח – `client/`

- React 19 + TypeScript
- Vite
- Material UI (MUI) 9
- RTL: Emotion + `stylis-plugin-rtl`
- Redux Toolkit
- RTK Query
- Rubik font (`@fontsource/rubik`)
- Vitest + Testing Library
- oxlint

---

## מבנה הפרויקט

```
├── server/
│   ├── GrantsManagement.slnx
│   ├── src/
│   │   ├── GrantsManagement.Api/             # Controllers, DTOs, טיפול בשגיאות, Program.cs
│   │   ├── GrantsManagement.Application/     # ישויות, enums, שירותים, ממשקים
│   │   └── GrantsManagement.Infrastructure/  # EF Core, Repositories, נתוני דוגמה, מפענח הטקסט
│   └── tests/GrantsManagement.Tests/
├── client/
│   └── src/
│       ├── api/          # RTK Query (grantsApi) והמרת שגיאות להודעות בעברית
│       ├── store/        # Redux store ו-searchSlice
│       ├── hooks/        # useGrantSearch, useSavedQueries
│       ├── components/   # רכיבי התצוגה
│       ├── pages/        # מסך החיפוש
│       ├── theme/        # Theme בצבעי הלוגו ו-RTL
│       ├── constants/    # תוויות בעברית לערכי ה-enums
│       └── types/        # טיפוסים לפי חוזה ה-API
└── docs/                 # PRD, הנחיות פיתוח, לוגו ועיצוב המסך
```
