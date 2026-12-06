# Woody — furniture shop frontend

[![CI/CD](https://github.com/khikmat64168-cyber/woody-react/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/khikmat64168-cyber/woody-react/actions/workflows/ci-cd.yml)

**Live:** https://woody-shop.eastasia.cloudapp.azure.com
· Backend: [woody](https://github.com/khikmat64168-cyber/woody)

React 18 + TypeScript (Create React App), Redux Toolkit, MUI.

```bash
npm ci --legacy-peer-deps   # MUI v4 + React 18 types peer-dep conflict
npm start                   # http://localhost:3000, API from REACT_APP_API_URL in .env
```

Deployed by GitHub Actions on every push to `main`. See **[DEPLOY.md](DEPLOY.md)**.

---

## Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app), using the [Redux] and [Redux Toolkit] TS template.

## Publishing Rules

- Layout Components

```
Container 1300px
Stack
Box
```

- Type of Components

```
- Screen Components: HomePage & ProductsPage
- Sectional Components: Statistics & PopularDishes
- Common (Reusable) Component: Header & Footer
```

## Available Scripts

In the project directory, you can run:

### `yarn run start`

Runs the app in the development mode.

### `yarn run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

### Hook lar orqali biz funcsiyalarimiz ichida huddi classlar kabi funksiyalarning suniy statelarini hosil qiamiz

### Functional componentlarimiz ichida ---- class componentimizning suniy statini hosil qilib beradigan vosita use state hook i va har uchala phaseni hosil qilishga yordam beradigan hook use effect hisoblanadi

### mvc vs flux vs redux architecture lari. farqlari bular?.. redux da ikkita oqim bor va reduxda reducer degan tushuncha bor . Redux 4 qisimdan iborat view , action , reducer ,store .

action creator va action typelar
dispatch(slice) va subscribe(selector). jarayonlar

mvc va redux da flow directionlar farqlari :
mvc ---- bidirectional

redux --- unidirectional

storelar : mvc store yo'q , redux single store

react component initiating change with and without redux

reduxda controller o'rnida reducer amal bajaradi

debugging farqi

redux toolkit -- avfzalliklari
