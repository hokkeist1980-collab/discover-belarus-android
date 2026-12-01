# Discover Belarus

Новое мультиплатформенное мобильное приложение (Expo / React Native) для путешествий по Беларуси.

## Что реализовано

- 4 экрана с переключением свайпом влево/вправо (`react-native-pager-view`).
- Экран 1: 5 выпадающих списков (названия/значения-заглушки, легко заменить).
- Экраны 2-4: кликабельные плитки (нажатие показывает alert-заглушку).
- Цветовая схема вынесена в отдельную тему для быстрой замены.

## Где менять цветовые схемы

Клади/редактируй образцы здесь:

- `src/theme/colors.ts` — активная палитра и готовые образцы (`paletteForest`, `paletteLake`, `paletteSand`).
- `src/theme/theme.ts` — общие токены темы (отступы, радиусы, общие стили).
- `src/theme/samples/*.json` — образцы цветовых схем для хранения/обмена/будущего переключения.

Чтобы сменить активную тему сейчас: в `src/theme/colors.ts` замени
`export const colors: ColorPalette = paletteForest;` на нужную палитру.

## Структура

- `App.tsx` — корневой пейджер с 4 экранами.
- `src/screens/MainScreen.tsx` — главный экран с 5 dropdown.
- `src/screens/TilesScreen.tsx` — экран плиток.
- `src/components/DropdownField.tsx`, `src/components/TileCard.tsx` — UI-компоненты.
- `src/data/tiles.ts` — данные плиток.

## Запуск

```bash
npm install
npx expo start
```
