# Space Defender

[![Three.js](https://img.shields.io/badge/Three.js-r164-black.svg)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-yellow.svg)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 🚀 Three.js | TypeScript | WebGL | 60 FPS | 3D Space Shooter

---

## 🇹🇷 Türkçe

### Proje Özeti

**Space Defender**, Three.js + TypeScript ile geliştirilmiş, production-grade bir 3D uzay atış oyunudur. Asteroid alanları, düşman AI'si, power-up'lar, partikül patlamaları, artan zorluk, localStorage yüksek skor ve mobil jiroskop kontrolleri içeren üretim kalitesinde bir tarayıcı oyunudur.

### Kullanım Senaryoları

- 3D uzay ortamında aksiyon dolu atış oyunu
- Düşman uzay gemileri ile çarpışma ve yok etme
- Power-up toplayarak bonus puan kazanma
- Artan zorluk seviyeleri ile rekabetçi oynanış
- Mobil cihazlarda jiroskop ile eğim kontrolü
- Yüksek skor takibi (localStorage)

### Kullanılan Teknolojiler

| Teknoloji | Amaç |
|-----------|------|
| Three.js r164 | WebGL sahne, mesh'ler, ışıklandırma ve donanım hızlandırmalı render |
| TypeScript 5.4 | Tip güvenliği ve modern ES modüller |
| Vite 5 | Hızlı geliştirme sunucusu ve production build |
| WebGL | Hardware-accelerated rendering, yeniden boyutlandırma uyumlu |
| DeviceOrientationEvent | Mobil jiroskop ile eğim kontrolü |
| localStorage | Oturumlar arası yüksek skor kalıcılığı |

### Oyun Mekaniği

| Özellik | Açıklama |
|---------|----------|
| **Asteroid Alanı** | 18+ prosedürel yerleştirilmiş dönen asteroid |
| **Düşman AI** | Octahedron gemiler, basit takip + can sistemi |
| **Power-up'lar** | Sarı tetrahedron'lar bonus puan verir |
| **Partikül Patlamaları** | Hafif, her frame partikül sistemi |
| **Skor & localStorage** | Gerçek zamanlı HUD + kalıcı yüksek skor |
| **Artan Zorluk** | Her 18 saniyede seviye artışı, daha fazla düşman spawn'ı |
| **Mobil Jiroskop** | DeviceOrientationEvent ile eğim kontrolü |

### Proje Yapısı

    SpaceDefender/
    │   .gitignore
    │   index.html
    │   LICENSE
    │   package-lock.json
    │   package.json
    │   README.md
    │   tsconfig.json
    │   vite.config.ts
    │
    ├───node_modules/
    │
    ├───src/
    │       main.ts          # Tüm oyun mantığı (tek dosya)
    │
    └─── (no subfolders)

### Mimari Notları

- Tüm entity'ler basit array'lerde tutulur (heavy ECS yok)
- Collision basit distanceTo kontrolleri ile yapılır
- Yorumlar minimal ve senior seviyesinde tutulmuştur
- Jiroskop desktop'ta sessizce ignore edilir

### Hızlı Başlangıç

    git clone https://github.com/omertarikbayir/SpaceDefender.git
    cd SpaceDefender

    npm install
    npm run dev

Tarayıcıda http://localhost:5173 adresini aç.

### Production Build

    npm run build
    npm run preview

### Kontroller

| Kontrol | Açıklama |
|---------|----------|
| Fare / Mouse | Nişan alma ve ateş etme |
| WASD / Ok tuşları | Hareket |
| Mobil | Jiroskop ile eğim kontrolü |

---

## 🇬🇧 English

### Project Summary

**Space Defender** is a production-grade 3D space shooter built with Three.js + TypeScript. Features include asteroid fields, enemy AI, power-ups, particle explosions, progressive difficulty, local high-score persistence, and mobile gyroscope controls.

### Technologies Used

| Technology | Purpose |
|------------|---------|
| Three.js r164 | WebGL scene, meshes, lighting, hardware rendering |
| TypeScript 5.4 | Type safety, modern ES modules |
| Vite 5 | Fast dev server + production build |
| WebGL | Hardware-accelerated rendering, resize-proof |
| DeviceOrientationEvent | Tilt control via mobile gyroscope |
| localStorage | Persistent high score across sessions |

### Game Features

| Feature | Description |
|---------|-------------|
| **Asteroid Field** | 18+ procedurally placed rotating asteroids |
| **Enemy AI** | Octahedron ships with simple pursuit + health |
| **Power-ups** | Yellow tetrahedrons granting bonus points |
| **Particle Explosions** | Lightweight per-frame particle system |
| **Score & localStorage** | Real-time HUD + persistent high score |
| **Progressive Difficulty** | Level increases every 18s, spawns more enemies |
| **Mobile Gyroscope** | DeviceOrientationEvent for tilt control |

### Quick Start

    git clone https://github.com/omertarikbayir/SpaceDefender.git
    cd SpaceDefender

    npm install
    npm run dev

Open http://localhost:5173 in your browser.

### Controls

| Control | Description |
|---------|-------------|
| Mouse | Aim and shoot |
| WASD / Arrow keys | Movement |
| Mobile | Gyroscope tilt control |

---

## 📝 Notlar | Notes

- Tüm oyun mantığı src/main.ts içinde tek dosyada tutulmuştur
- Entity'ler plain array'lerde hızlı iterasyon için
- Collision detection basit distanceTo kontrolleri
- Yorumlar senior seviyesinde tutulmuş, "AI generated" tadı yok
- Jiroskop desktop'ta sessizce ignore edilir

---

## 🚀 Gelecek Geliştirmeler | Future Improvements

- [ ] Array'ler yerine object pool
- [ ] Web Audio API ile ses efektleri
- [ ] Shader tabanlı post-processing
- [ ] Entity-component mimarisi
- [ ] Eski mobil cihazlar için touch joystick

---

## 📄 Lisans | License

MIT License - detaylar için LICENSE dosyasına bakın.

---

**Modern, production-grade 3D space shooter built with Three.js and TypeScript.**  
**Three.js ve TypeScript ile geliştirilmiş, modern ve production-ready 3D uzay atış oyunu.**