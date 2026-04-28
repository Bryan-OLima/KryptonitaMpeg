import React, { useState, useEffect, useRef } from 'react';
import { useAuthContext } from '../../context/AuthContext';
import { uploadImage } from '../../services/cloudinaryService';
import { motion, AnimatePresence } from 'framer-motion';
import { addAchievement, checkAchievementExists, updateAchievement, deleteAchievement } from '../../services/achievementService';
import { getAllUsers, determineUserIds } from '../../services/userService';
import { searchGameData, searchBookData } from '../../services/gameApiService';
import type { AchievementType, AchievementStatus, Achievement } from '../../types/achievement';
import { X } from 'lucide-react';

interface CreateItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Achievement | null;
}

const CreateItemModal: React.FC<CreateItemModalProps> = ({ isOpen, onClose, initialData }) => {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const { user } = useAuthContext();
  const defaultPlayer = user?.email?.includes('amanda') ? 'Amanda' : 'Bryan';

  // Form State
  const [type, setType] = useState<AchievementType>('game');
  const [title, setTitle] = useState('');
  const [playerName, setPlayerName] = useState<'Bryan' | 'Amanda' | 'Juntos'>(defaultPlayer);
  const [status, setStatus] = useState<AchievementStatus | ''>('');
  const [rating, setRating] = useState(5);
  const [platinum, setPlatinum] = useState(false);
  const [completedAt, setCompletedAt] = useState('');
  const [imageLink, setImageLink] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-populate form if editing
  useEffect(() => {
    if (initialData && isOpen) {
      setType(initialData.type);
      setTitle(initialData.title);
      setPlayerName(initialData.playerName);
      setStatus(initialData.status);
      setRating(initialData.rating);
      setPlatinum(initialData.platinum ?? false);
      setCompletedAt(initialData.completedAt || '');
      setImageLink(initialData.imageUrl);
      setImageFile(null);
    } else if (isOpen) {
      resetForm();
    }
    
    // Ensure cleanup when closing
    if (!isOpen) {
      const timer = setTimeout(() => {
        resetForm();
        setFeedback(null);
      }, 300); // Wait for exit animation
      return () => clearTimeout(timer);
    }
  }, [initialData, isOpen]);

  const handleDelete = () => {
    if (!initialData) return;
    setIsDeleteConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!initialData) return;
    setLoading(true);
    setFeedback(null);
    setIsDeleteConfirmOpen(false);

    try {
      await deleteAchievement(initialData.id);
      setFeedback({ type: 'success', message: 'Conquista excluída com sucesso! 👋' });
      setTimeout(() => {
        setLoading(false);
        onClose();
        setFeedback(null);
      }, 1500);
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', message: 'Erro ao excluir conquista.' });
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      if (!status) throw new Error('Por favor, selecione um status.');

      const exists = await checkAchievementExists(title, playerName, type, initialData?.id);
      if (exists) throw new Error(`Esta conquista já foi registrada para ${playerName}.`);

      let imageUrl = '';

      if (type === 'game' && !imageLink && !initialData?.imageUrl) {
        throw new Error('Por favor, forneça um link para a imagem do jogo.');
      }
      if (type === 'book' && !imageFile && !imageLink && !initialData?.imageUrl) {
        throw new Error('Por favor, faça upload de uma imagem ou forneça um link.');
      }

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      } else if (imageLink) {
        imageUrl = imageLink;
      } else {
        imageUrl = initialData?.imageUrl || '';
      }

      const isCompleted = status === 'Concluído';
      
      // Auto-fill date if empty and completed
      let finalDate = completedAt;
      if (isCompleted && !finalDate) {
        finalDate = new Date().toLocaleDateString('pt-BR');
      }

      const users = await getAllUsers();
      const userIds = determineUserIds(playerName, users);

      const itemData: Omit<Achievement, 'id'> = {
        type,
        title,
        playerName,
        status: status as AchievementStatus,
        rating: isCompleted ? rating : 0,
        platinum: (isCompleted && type === 'game') ? platinum : false,
        imageUrl: imageUrl || (initialData?.imageUrl || ''),
        completedAt: isCompleted ? finalDate : null,
        userIds,
        createdAt: initialData?.createdAt || new Date().toISOString(),
      };

      if (initialData) {
        await updateAchievement(initialData.id, itemData);
        setFeedback({ type: 'success', message: 'Conquista atualizada! 💾' });
      } else {
        await addAchievement(itemData);
        setFeedback({ type: 'success', message: 'Item criado com sucesso! ✨' });
      }
      
      setTimeout(() => {
        setLoading(false);
        onClose();
        setFeedback(null);
        resetForm();
      }, 2000);

    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', message: err instanceof Error ? err.message : 'Erro ao criar item.' });
      setLoading(false);
    }
  };

  const handleAutoSearch = async () => {
    if (!title || title.length < 3) {
      setFeedback({ type: 'error', message: 'Digite pelo menos 3 letras para buscar.' });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      if (type === 'game') {
        const data = await searchGameData(title);
        if (data && data.background_image) {
          setImageLink(data.background_image);
          setImageFile(null);
          setFeedback({ type: 'success', message: `Encontramos o jogo: ${data.name}! 🎮` });
          setTimeout(() => setFeedback(null), 3000);
        } else {
          setFeedback({ type: 'error', message: 'Não encontramos esse jogo.' });
        }
      } else {
        const data = await searchBookData(title);
        if (data && data.thumbnail) {
          setImageLink(data.thumbnail);
          setImageFile(null);
          setFeedback({ type: 'success', message: `Encontramos o livro: ${data.name}! 📖` });
          setTimeout(() => setFeedback(null), 3000);
        } else {
          setFeedback({ type: 'error', message: 'Não encontramos esse livro.' });
        }
      }
    } catch (err) {
      setFeedback({ type: 'error', message: 'Erro ao conectar com a API de busca.' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setPlayerName(defaultPlayer);
    setImageLink('');
    setImageFile(null);
    setCompletedAt('');
    setStatus('');
    setPlatinum(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-lg bg-[#0a0815] border border-pink-500/30 rounded-lg shadow-[0_0_30px_rgba(236,72,153,0.2)] overflow-hidden"
          >
            
            {/* Delete Confirmation Overlay */}
            <AnimatePresence>
              {isDeleteConfirmOpen && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-[1010] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
                >
                  <div className="text-center space-y-6 max-w-xs">
                    <div className="flex justify-center">
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/50"
                      >
                        <span className="text-xl">⚠️</span>
                      </motion.div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-pixel text-red-500 text-[10px] tracking-widest uppercase">Tem certeza?</h3>
                      <p className="font-sans text-xs text-gray-400">
                        Você está prestes a excluir permanentemente <span className="text-white font-bold">"{title}"</span>.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setIsDeleteConfirmOpen(false)}
                        className="flex-1 p-2 font-pixel text-[8px] border border-gray-700 text-gray-500 hover:text-white transition-all"
                      >
                        VOLTAR
                      </button>
                      <button
                        type="button"
                        onClick={confirmDelete}
                        className="flex-1 p-2 font-pixel text-[8px] bg-red-600 text-white hover:bg-red-500 shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                      >
                        SIM, EXCLUIR
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div className="bg-gradient-to-r from-pink-900/40 to-purple-900/40 p-4 border-b border-pink-500/20 flex justify-between items-center">
              <h2 className="font-pixel text-pink-400 text-sm tracking-widest">
                {initialData ? 'EDITAR CONQUISTA' : 'NOVA CONQUISTA'}
              </h2>
              {initialData && (
                <button 
                  type="button"
                  onClick={handleDelete}
                  disabled={loading}
                  className="text-red-500 hover:text-red-400 font-pixel text-[8px] transition-colors flex items-center gap-1"
                >
                  🗑️ EXCLUIR
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Type Selection */}
              <div className="space-y-1">
                <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Tipo da Conquista</label>
                <select
                  value={type}
                  disabled={!!initialData}
                  onChange={(e) => {
                    setType(e.target.value as AchievementType);
                    setStatus('');
                  }}
                  className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-pixel text-[10px] text-white focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <option value="game">🎮 JOGO</option>
                  <option value="book">📖 LIVRO</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Título</label>
                <div className="flex gap-2">
                  <input
                    required
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="flex-1 bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none focus:border-pink-500/50 transition-colors"
                    placeholder="Ex: Elden Ring ou Duna"
                  />
                  <button
                    type="button"
                    onClick={handleAutoSearch}
                    disabled={loading || title.length < 3}
                    className="px-3 bg-cyan-600/20 border border-cyan-500/30 rounded text-cyan-400 hover:bg-cyan-600/40 transition-all flex items-center justify-center disabled:opacity-30"
                    title={`Buscar capa de ${type === 'game' ? 'jogo' : 'livro'} automaticamente`}
                  >
                    {loading ? '...' : '🔍'}
                  </button>
                </div>
              </div>

              {/* Player & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Para quem?</label>
                  <select
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value as 'Bryan' | 'Amanda' | 'Juntos')}
                    className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none"
                  >
                    <option value={defaultPlayer}>{defaultPlayer}</option>
                    <option value="Juntos">Juntos</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as AchievementStatus)}
                    className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none"
                  >
                    <option value="" disabled>Selecione um status</option>
                    <option value="Concluído">Concluído</option>
                    {type === 'game' ? (
                      <option value="Jogando">Jogando</option>
                    ) : (
                      <option value="Lendo">Lendo</option>
                    )}
                    <option value="Limbado">Limbado</option>
                  </select>
                </div>
              </div>

              {/* Image Source */}
              <div className="space-y-3">
                {type === 'game' ? (
                  <div className="space-y-1">
                    <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Link da Imagem</label>
                    <input
                      required
                      type="url"
                      value={imageLink}
                      onChange={(e) => setImageLink(e.target.value)}
                      className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none focus:border-cyan-500/50"
                      placeholder="https://..."
                    />
                    <p className="text-[9px] text-gray-500 font-sans px-1">
                      Não tem o link? <a href="https://www.steamgriddb.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors">clique aqui</a>.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Upload da Imagem</label>
                      <div className="relative group/upload flex items-center">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setImageFile(file);
                            if (file) setImageLink('');
                          }}
                          className={`w-full bg-black/40 border border-gray-800 rounded px-3 py-1.5 font-sans text-xs text-gray-400 file:mr-4 file:py-1 file:px-2 file:border-0 file:text-[10px] file:font-pixel file:bg-pink-600/20 file:text-pink-400 hover:file:bg-pink-600/30 transition-all cursor-pointer ${imageFile ? 'pr-10' : ''}`}
                        />
                        {imageFile && (
                          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                            <motion.button
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              whileHover={{ scale: 1.1, color: '#ef4444' }}
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                setImageFile(null);
                                if (fileInputRef.current) {
                                  fileInputRef.current.value = '';
                                }
                              }}
                              className="p-1 text-gray-500 hover:text-red-500 transition-colors"
                              title="Remover arquivo"
                            >
                              <X size={14} />
                            </motion.button>
                          </div>
                        )}
                      </div>
                      {imageFile && (
                        <p className="text-[8px] font-pixel text-pink-400/80 mt-1 truncate">
                          Selecionado: {imageFile.name}
                        </p>
                      )}
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-gray-800"></div>
                      </div>
                      <div className="relative flex justify-center text-[8px] font-pixel">
                        <span className="bg-[#0a0815] px-2 text-gray-500 uppercase">Ou link direto</span>
                      </div>
                    </div>
                    <input
                      type="url"
                      value={imageLink}
                      onChange={(e) => {
                        setImageLink(e.target.value);
                        if (e.target.value) setImageFile(null);
                      }}
                      className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none focus:border-pink-500/50"
                      placeholder="https://..."
                    />
                  </div>
                )}
              </div>

              {/* Rating & Date - ONLY SHOW IF CONCLUÍDO */}
              <AnimatePresence>
                {status === 'Concluído' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-hidden"
                  >
                    <div className="space-y-1">
                      <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Avaliação (1-5)</label>
                      <div className="flex flex-row items-center gap-2">
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={rating}
                          onChange={(e) => setRating(parseInt(e.target.value))}
                          className="w-16 bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none"
                        />
                        {type === 'game' && (
                          <label className="flex-1 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap bg-black/40 border border-gray-800 rounded px-3 py-2 hover:border-yellow-500/50 transition-colors">
                            <input
                              type="checkbox"
                              checked={platinum}
                              onChange={(e) => setPlatinum(e.target.checked)}
                              className="accent-yellow-400 w-4 h-4"
                            />
                            <span className="font-pixel text-[9px] text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.5)]">PLATINA 🏆</span>
                          </label>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="font-pixel text-[9px] text-gray-400 uppercase tracking-tighter">Data (DD/MM/YYYY)</label>
                      <input
                        type="text"
                        value={completedAt}
                        onChange={(e) => setCompletedAt(e.target.value)}
                        className="w-full bg-black/40 border border-gray-800 rounded px-3 py-2 font-sans text-sm text-white focus:outline-none"
                        placeholder="Ex: 20/04/2024"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Feedback Alerts */}
              <AnimatePresence>
                {feedback && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className={`p-3 rounded font-pixel text-[8px] border ${
                      feedback.type === 'success' ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-red-500/10 border-red-500 text-red-400'
                    }`}
                  >
                    {feedback.message}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Buttons */}
              <div className="pt-4 flex gap-3">
                <motion.button
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={onClose}
                  className="flex-1 p-2 font-pixel text-[10px] border border-gray-700 text-gray-500 hover:text-white hover:border-gray-500 transition-all"
                >
                  CANCELAR
                </motion.button>
                <motion.button
                  whileHover={loading || !status ? {} : { scale: 1.02, backgroundColor: "#db2777" }}
                  whileTap={loading || !status ? {} : { scale: 0.98 }}
                  type="submit"
                  disabled={loading || !status}
                  className={`flex-1 p-2 font-pixel text-[10px] transition-all ${
                    loading || !status
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                      : 'bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.4)]'
                  }`}
                >
                  {loading ? 'PROCESSANDO...' : initialData ? 'SALVAR ALTERAÇÕES' : 'ADICIONAR'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreateItemModal;
