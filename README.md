# 💎 KryptonitaMpeg — Premium Achievement Gallery

![Banner](https://img.shields.io/badge/Design-Neon--Retro-blueviolet?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production--Ready-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite)

O **KrytonitaMpeg** é uma aplicação para compartilhar conquistas seja ela qual for com seu parceiro(a) de jogo. Por conta da ideia ser fechada para apenas 2 pessoas, não permiti a tela de criar conta. Foi projetado com uma estética **neon-retro** com interface e transições fluídas. O sistema usa o poder do Firebase (firestore e auth) pra combinar uma experiência em tempo real focada na **UX**. 
A mágica da atualização em tempo real de atualização, exclusão ou adição de uma nova conquista é usando **snapshots** do banco. Por conta a aplicação ser feita para apenas 2 usuários, raramente irá ultrapassar o plano grátis do Firebase + Cloudinary. 

O sistema foi pensado para rodar 100% gratuíto. Não ferindo limites do Firebase, Cloudinary nem Netlify. 

*Isso é apenas um MVP*

---

## 🚀 Stack Tecnológica

| Camada | Tecnologia | Propósito |
| :--- | :--- | :--- |
| **Core** | `React 19` + `TypeScript` | Base sólida e tipagem estrita para evitar erros. |
| **Build Tool** | `Vite 8` | Hot Reload instantâneo e build otimizado. |
| **Estilização** | `Tailwind CSS` | Design responsivo. |
| **Animações** | `Framer Motion` | Micro-interações, gestos e transições de rota. |
| **Backend** | `Firebase` | Firestore (DB) para armezenar strings, Cloudinary para image storage em tempo real, Auth e Storage em tempo real. |
| **Games API** | `RAWG API` | Para sugestão de imagem de capa de jogo caso não queira fazer upload. Preenche a url da imagem baseado na pesquisa. |
| **Google Books** | `RAWG API` | Para sugestão de imagem de capa de livro caso não queira fazer upload. Preenche a url da imagem baseado em na pesquisa. |
| **PWA** | `Vite PWA Plugin` | Experiência de aplicativo no mobile. |

---

## 🛠️ Detalhamento dos Módulos

### 1. Sistema de Autenticação (`/services/AuthService.ts`)
Implementa um fluxo de segurança robusto utilizando **Firebase Authentication**. 
- **ProtectedRoute**
- **LoginPage**

### 2. O Motor da Galeria (`/pages/GalleryPage.tsx`)
A peça central do projeto. Utiliza o componente `AchievementCard` para renderizar conquistas com:
- **Lazy Loading**
- **Pagination**
- **ActivityTicker**

### 3. Gerenciamento de Dados (`/components/gallery/CreateItemModal.tsx`)
Um formulário inteligente de alta complexidade que gerencia:
- **Smart Upload**
- **Duplicate Invoice Detection**
- **Visual FeedBack**

### 4. Experiência PWA & Mobile
O sistema é 100% instalável. Através do `vite-plugin-pwa`, o usuário pode adicionar o KryptonitaMpeg à tela inicial do celular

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

## 📝 Próximos Updates
- **Página de Métricas** --em andamento--
- **Personalização de Perfil**
- **WishList**
- **Rating de Atividades**
- **Mais...**
---
*Desenvolvido com foco em resolver problemas!*
