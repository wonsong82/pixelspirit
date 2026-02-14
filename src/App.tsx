import { useState } from 'react'
import StarrySky from './components/Background/StarrySky'
import Moon from './components/Background/Moon'
import Mountains from './components/Background/Mountains'
import Trees from './components/Background/Trees'
import Grass from './components/Foreground/Grass'
import Flowers from './components/Foreground/Flowers'
import Fireflies from './components/Foreground/Fireflies'
import AmbientAnimals from './components/Foreground/AmbientAnimals'
import MainCharacter from './components/Character/MainCharacter'
import DialogBubble from './components/Character/DialogBubble'
import MuteButton from './components/UI/MuteButton'
import FavoritesPanel from './components/UI/FavoritesPanel'
import FavoritesPanelToggle from './components/UI/FavoritesPanelToggle'
import { useRandomQuote } from './hooks/useRandomQuote'
import { useSound } from './hooks/useSound'
import { useFavorites } from './hooks/useFavorites'
import type { CharacterState } from './types'

function App() {
  const { quote, getNextQuote } = useRandomQuote();
  const { playClickSound, toggleMute, isMuted } = useSound();
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();
  const [characterState, setCharacterState] = useState<CharacterState>('idle');
  const [isBubbleVisible, setIsBubbleVisible] = useState(false);
  const [isFavoritesPanelOpen, setIsFavoritesPanelOpen] = useState(false);

  const handleCharacterClick = () => {
    playClickSound();
    setCharacterState('clicked');
    
    setIsBubbleVisible(false);

    setTimeout(() => {
      getNextQuote();
      
      setCharacterState('speaking');
      setIsBubbleVisible(true);
    }, 300);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: 'linear-gradient(to bottom, var(--bg-midnight-blue) 0%, var(--bg-deep-purple) 60%, var(--bg-dark-forest) 100%)',
      }}
    >
      <MuteButton isMuted={isMuted} onToggle={toggleMute} />
      <FavoritesPanelToggle onClick={() => setIsFavoritesPanelOpen(true)} count={favorites.length} />
      <StarrySky />
      <Moon />
      <Mountains />
      <Trees />
      
      <div 
        style={{ 
          position: 'absolute', 
          bottom: '15%', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
        }}
      >
        <div style={{ marginBottom: '20px', position: 'relative', width: '0', height: '0', display: 'flex', justifyContent: 'center' }}>
            <DialogBubble
              quote={quote}
              isVisible={isBubbleVisible}
              isFavorite={isFavorite(quote.id)}
              onToggleFavorite={() => toggleFavorite(quote)}
            />
        </div>
        
        <div style={{ transform: 'scale(var(--character-scale, 3))', transformOrigin: 'bottom center' }}>
          <MainCharacter state={characterState} onClick={handleCharacterClick} />
        </div>
      </div>

      <Grass />
      <Flowers />
      <Fireflies />
      <AmbientAnimals />

      <FavoritesPanel
        isOpen={isFavoritesPanelOpen}
        favorites={favorites}
        onRemove={removeFavorite}
        onClose={() => setIsFavoritesPanelOpen(false)}
      />
    </div>
  )
}

export default App
