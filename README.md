# אתר תדמית - מעצבת פנים (Angular, שכבת Frontend)

## הרצה מקומית
```
npm install
npm start
```
האתר ייפתח בכתובת http://localhost:4200

## מבנה הפרויקט
- `src/app/core/models` - הטיפוסים (interfaces) התואמים למבנה טבלאות ה-SQL
- `src/app/core/services/site-data.service.ts` - שירות דאטה מרכזי. כרגע עם נתוני דמה,
  ובעתיד יוחלף בקריאות HttpClient אמיתיות ל-Web API - בלי לשנות אף קומפוננטה
- `src/app/shared` - הדר, פוטר, כפתור וואטסאפ (משותפים לכל העמודים)
- `src/app/pages` - עמודי האתר: דף בית, פרויקטים, פרויקט בודד, הדמיות, הדמיה בודדת, מדיניות פרטיות

## תמונות
כל התמונות באתר הן כרגע placeholder מ-Lorem Picsum (שירות חינמי לתמונות דמה, ללא
זכויות יוצרים) - יש להחליף בתמונות האמיתיות של הלקוחה כשיהיו זמינות.

## חיבור עתידי ל-Web API
כשה-API יהיה מוכן, יש לערוך רק את `site-data.service.ts` ולהחליף את גוף כל פונקציה
בקריאת HttpClient אמיתית, לדוגמה:

```typescript
getProjects(categoryId?: number): Observable<Project[]> {
  const url = categoryId ? `/api/projects?categoryId=${categoryId}` : '/api/projects';
  return this.http.get<Project[]>(url);
}
```
