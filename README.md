# 💎 KryptonitaMpeg — Premium Achievement Gallery

![Banner](https://img.shields.io/badge/Design-Neon--Retro-blueviolet?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production--Ready-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)

O **KryptonitaMpeg** é uma plataforma de galeria de conquistas de elite, projetada com uma estética **neon-retro** e interface ultra-fluida. O sistema combina o poder do Firebase com uma experiência de usuário (UX) focada em animações premium e performance instantânea.

---

## 🚀 Stack Tecnológica

| Camada | Tecnologia | Propósito |
| :--- | :--- | :--- |
| **Core** | `React 19` + `TypeScript` | Base sólida e tipagem estrita para evitar erros. |
| **Build Tool** | `Vite 8` | Hot Reload instantâneo e build otimizado. |
| **Estilização** | `Tailwind CSS` | Design responsivo e utilitário de alta performance. |
| **Animações** | `Framer Motion` | Micro-interações, gestos e transições de rota. |
| **Backend** | `Firebase` | Firestore (DB), Auth e Storage em tempo real. |
| **Media** | `Cloudinary` | Gerenciamento e otimização de imagens na nuvem. |
| **Games API** | `RAWG API` | Enriquecimento de dados sobre jogos e conquistas. |
| **PWA** | `Vite PWA Plugin` | Experiência de app nativo em dispositivos móveis. |

---

## 📁 Arquitetura do Sistema

A estrutura de diretórios foi planejada para escalabilidade e separação clara de responsabilidades:

```bash
src/
├── components/
│   ├── auth/        # Proteção de rotas e lógica de acesso.
│   ├── gallery/     # Núcleo da galeria (Cards, Modais, Paginação).
│   ├── layout/      # Estrutura base (Navbar, Sidebar responsiva).
│   └── shared/      # UI Atoms (Buttons, Inputs, Spinners neon).
├── config/          # Instâncias do Firebase e Cloudinary.
├── context/         # AuthContext para estado global do usuário.
├── services/        # Camada de abstração de APIs e Banco de Dados.
├── pages/           # Views principais (Dashboard, Gallery, Login).
├── types/           # Interfaces e Enums do TypeScript.
└── utils/           # Formatadores e validadores lógicos.
```

---

## 🛠️ Detalhamento dos Módulos

### 1. Sistema de Autenticação (`/services/AuthService.ts`)
Implementa um fluxo de segurança robusto utilizando **Firebase Authentication**. 
- **ProtectedRoute**: Garante que apenas usuários autenticados acessem a galeria.
- **LoginPage**: Uma interface premium com efeitos de brilho neon e validação em tempo real.

### 2. O Motor da Galeria (`/pages/GalleryPage.tsx`)
A peça central do projeto. Utiliza o componente `AchievementCard` para renderizar conquistas com:
- **Lazy Loading**: Carregamento sob demanda para performance.
- **PaginationControls**: Navegação fluida entre páginas de itens.
- **ActivityTicker**: Um feed dinâmico que exibe as últimas interações.

### 3. Gerenciamento de Dados (`/components/gallery/CreateItemModal.tsx`)
Um formulário inteligente de alta complexidade que gerencia:
- **Upload Inteligente**: Integração com Cloudinary para redimensionamento automático de imagens.
- **Detecção de Duplicatas**: Evita a criação de conquistas repetidas.
- **Feedback Visual**: Estados de "carregando" e "sucesso" animados.

### 4. Experiência PWA & Mobile
O sistema é 100% instalável. Através do `vite-plugin-pwa`, o usuário pode adicionar o KryptonitaMpeg à tela inicial do celular, garantindo:
- Cache offline de assets críticos.
- Splash screens personalizadas.
- Navegação por gestos otimizada.

---

## 🎨 Identidade Visual (Design System)

O projeto não segue padrões genéricos. Ele foi construído sobre três pilares:
1.  **Vibrance**: Cores HSL personalizadas com efeitos de brilho (glow) e sombras profundas.
2.  **Glassmorphism**: Painéis translúcidos que criam profundidade visual.
3.  **Motion Design**: Cada interação (hover, clique, troca de página) possui um feedback animado via `framer-motion`, elevando o valor percebido da plataforma.

---

## ⚙️ Guia de Execução

### Configuração do Ambiente
Crie um arquivo `.env` na raiz baseado no `.env.example`:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

VITE_CLOUDINARY_CLOUD_NAME=...
VITE_CLOUDINARY_UPLOAD_PRESET=...

VITE_RAWG_API_KEY=...
```

### Comandos Principais
- `npm install`: Instala as dependências.
- `npm run dev`: Inicia o servidor de desenvolvimento com HMR.
- `npm run build`: Gera o pacote otimizado para produção.
- `npm run preview`: Testa o build localmente.

---

## 📝 Notas de Desenvolvimento
- **Clean Code**: Funções curtas e tipagem TypeScript em 100% dos arquivos.
- **SEO**: Tags meta e estrutura semântica para indexação e acessibilidade.
- **PWA**: Configurações de manifesto e service worker no `vite.config.ts`.

---
*Desenvolvido com foco em excelência visual e performance extrema.*
