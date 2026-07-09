# BruCe - Decodificador

![Status](https://img.shields.io/badge/status-online-brightgreen)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Uma aplicação completa de codificação e decodificação com múltiplos dialetos, histórico persistente e interface moderna.

## 🚀 Demo

- **Frontend:** https://bruce-decodificador.vercel.app
- **Backend:** https://bruce-decodificador-backend.vercel.app

## ✨ Funcionalidades

### Dialetos Disponíveis

- 🔐 **VOG** - Substitui vogais por palavras (A→amber, E→enter, etc.)
- 🔢 **NUM** - Substitui letras por números de 2 dígitos (A→01, B→02, etc.)
- 📦 **Base64** - Codificação Base64 padrão
- 🔄 **ROT13** - Cifra de César com deslocamento 13
- 📡 **Morse** - Código Morse internacional

### Recursos

- ✅ Histórico de traduções com CRUD completo
- ⭐ Favoritos e 📌 Pins para organizar
- 🏷️ Tags para categorização
- 🔍 Busca no histórico
- 📤 Exportação em JSON e CSV
- 📥 Importação de JSON
- 🎨 Tema claro/escuro/sistema
- ⌨️ Atalhos de teclado (Ctrl+Enter, Ctrl+K, Ctrl+I, Ctrl+F)
- 📊 Análise de texto (caracteres, palavras, linhas)
- 🔗 Indicador de conexão em tempo real
- 📱 Responsivo para todos os dispositivos

## 🛠️ Tecnologias

### Frontend

- React 19 + TypeScript
- Vite 8
- Framer Motion (animações)
- CSS Modules
- Lucide React (ícones)

### Backend

- Node.js + Express 5
- TypeScript
- MongoDB + Mongoose
- Zod (validação)
- CORS configurado

### Deploy

- Vercel (frontend e backend)
- MongoDB Atlas

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- MongoDB Atlas (ou local)
- npm ou yarn

### Backend

```bash
cd server
npm install
cp .env.example .env
# Edite .env com sua MONGO_URI
npm run dev
```
