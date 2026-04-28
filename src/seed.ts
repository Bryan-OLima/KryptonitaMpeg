import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from './config/FirebaseConfig';
import { getAllUsers, determineUserIds } from './services/userService';

const achievements = [
  {
    type: 'game',
    title: 'Elden Ring',
    imageUrl: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=500&auto=format&fit=crop',
    playerName: 'Bryan',
    status: 'Concluído',
    rating: 5,
    platinum: true,
    completedAt: '15/02/2024'
  },
  {
    type: 'game',
    title: 'Cyberpunk 2077',
    imageUrl: 'https://images.unsplash.com/photo-1605898960764-7bc604445a47?q=80&w=500&auto=format&fit=crop',
    playerName: 'Amanda',
    status: 'Jogando',
    rating: 4,
    completedAt: null
  },
  {
    type: 'game',
    title: 'Minecraft',
    imageUrl: 'https://images.unsplash.com/photo-1615659223393-27768523c137?q=80&w=500&auto=format&fit=crop',
    playerName: 'Juntos',
    status: 'Jogando',
    rating: 5,
    completedAt: null
  },
  {
    type: 'game',
    title: 'Hollow Knight',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop',
    playerName: 'Amanda',
    status: 'Limbado',
    rating: 3,
    completedAt: null
  },
  {
    type: 'book',
    title: 'Duna',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500&auto=format&fit=crop',
    playerName: 'Bryan',
    status: 'Concluído',
    rating: 5,
    completedAt: '20/03/2024'
  },
  {
    type: 'book',
    title: 'O Hobbit',
    imageUrl: 'https://images.unsplash.com/photo-1621351123021-7056a9fd0a92?q=80&w=500&auto=format&fit=crop',
    playerName: 'Amanda',
    status: 'Concluído',
    rating: 5,
    completedAt: '05/01/2024'
  },
  {
    type: 'book',
    title: '1984',
    imageUrl: 'https://images.unsplash.com/photo-1543004471-2411cf3e6701?q=80&w=500&auto=format&fit=crop',
    playerName: 'Bryan',
    status: 'Lendo',
    rating: 4,
    completedAt: null
  },
  {
    type: 'book',
    title: 'Sapiens',
    imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=500&auto=format&fit=crop',
    playerName: 'Juntos',
    status: 'Lendo',
    rating: 5,
    completedAt: null
  }
];

const challenges = [
  {
    title: 'Resident Evil 4 Remake',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=500&auto=format&fit=crop',
    status: 'Jogando',
    progress: 75
  },
  {
    title: 'Baldur\'s Gate 3',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=500&auto=format&fit=crop',
    status: 'Jogando',
    progress: 45
  },
  {
    title: 'Sekiro: Shadows Die Twice',
    imageUrl: 'https://images.unsplash.com/photo-1580234811497-9bd7fd0f586f?q=80&w=500&auto=format&fit=crop',
    status: 'Limbado',
    progress: 12
  },
  {
    title: 'Final Fantasy VII Rebirth',
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=500&auto=format&fit=crop',
    status: 'Limbado',
    progress: 5
  }
];

const stories = [
  {
    playerName: 'Amanda',
    title: 'O Início de Tudo',
    description: 'Nossa jornada começou com uma simples partida casual, e hoje construímos mundos inteiros juntos.',
    avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Amanda',
    bannerUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop',
    order: 1
  },
  {
    playerName: 'Bryan',
    title: 'A Primeira Platina',
    description: 'Aquele momento em que o último troféu sobe e a sensação de dever cumprido toma conta. Inesquecível.',
    avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Bryan',
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
    order: 2
  },
  {
    playerName: 'Amanda',
    title: 'Noites de Coop',
    description: 'Nada supera as risadas e o caos de tentar coordenar um plano que obviamente vai dar errado.',
    avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Amanda2',
    bannerUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
    order: 3
  },
  {
    playerName: 'Bryan',
    title: 'Novos Horizontes',
    description: 'Cada jogo é uma nova porta aberta para uma história que passamos a chamar de nossa.',
    avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Bryan2',
    bannerUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    order: 4
  }
];

export async function seedDatabase() {
  console.log('Iniciando limpeza e seed...');
  
  try {
    const users = await getAllUsers();
    if (users.length === 0) {
      console.warn('⚠️ Nenhum usuário encontrado no banco. As conquistas serão atreladas a IDs temporários. Faça login com ambas as contas pelo menos uma vez para gerar os UIDs reais e rode o seed novamente.');
    }

    // 1. Limpar coleção 'achievements'
    const snapAchievements = await getDocs(collection(db, 'achievements'));
    for (const d of snapAchievements.docs) {
      await deleteDoc(doc(db, 'achievements', d.id));
    }
    
    // Limpar 'challenges'
    const snapChallenges = await getDocs(collection(db, 'challenges'));
    for (const d of snapChallenges.docs) {
      await deleteDoc(doc(db, 'challenges', d.id));
    }
    
    // Limpar 'stories'
    const snapStories = await getDocs(collection(db, 'stories'));
    for (const d of snapStories.docs) {
      await deleteDoc(doc(db, 'stories', d.id));
    }
    console.log('Coleções limpas!');

    const now = new Date().toISOString();

    for (const achievement of achievements) {
      const userIds = determineUserIds(achievement.playerName as any, users);
      await addDoc(collection(db, 'achievements'), { ...achievement, userIds, createdAt: now });
    }
    console.log('Conquistas adicionadas!');

    for (const challenge of challenges) {
      // Assuming challenges are shared ('Juntos') by default for seed
      const userIds = determineUserIds('Juntos', users);
      await addDoc(collection(db, 'challenges'), { ...challenge, userIds, createdAt: now });
    }
    console.log('Desafios adicionados!');

    for (const story of stories) {
      const userIds = determineUserIds(story.playerName as any, users);
      await addDoc(collection(db, 'stories'), { ...story, userIds, createdAt: now });
    }
    console.log('Histórias adicionadas!');
    
    alert('Banco de dados populado com sucesso! Recarregue a página.');
  } catch (error) {
    console.error('Erro no seed:', error);
    alert('Erro ao popular o banco. Verifique o console.');
  }
}
