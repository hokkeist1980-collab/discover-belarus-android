# DISCOVER BELARUS — Android MVP

Мобильное приложение (Expo / React Native) для путешествий по Беларуси.

## Что внутри
- Пять разделов: Главная, Каталог, Маршруты, Избранное, Профиль.
- Каталог мест с поиском и фильтрами по типам.
- Экран детали места и сохранение в избранное (в памяти сессии).

## Сборка APK (GitHub Actions)
Workflow **Android APK** (`.github/workflows/android-apk.yml`) запускается при push в `main` и вручную: **Actions → Android APK → Run workflow**.  
После сборки APK лежит в артефактах как **`discover-belarus-android-release`** (`android/app/build/outputs/apk/release/app-release.apk`).

## Запуск локально
```bash
npm install
npx expo start
```

Пакет Android: `by.discoverbelarus.app`.
