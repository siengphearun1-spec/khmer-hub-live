import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Smile, 
  Scissors, 
  Palette, 
  Shirt, 
  Type, 
  Save, 
  RefreshCw, 
  Download, 
  Trash2,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles
} from 'lucide-react';

interface Character {
  id: string;
  name: string;
  seed: string;
  hair: string;
  hairColor: string;
  eyes: string;
  mouth: string;
  clothing: string;
  clothingColor: string;
  skinColor: string;
  bodyType: string;
  timestamp: number;
}

const HAIR_STYLES = ['long', 'short', 'bald', 'bob', 'curly', 'mohawk', 'shaggy', 'side'];
const HAIR_COLORS = ['black', 'blonde', 'brown', 'red', 'blue', 'pink', 'silver'];
const EYE_STYLES = ['default', 'happy', 'surprised', 'closed', 'wink', 'hearts', 'squint'];
const MOUTH_STYLES = ['default', 'smile', 'tongue', 'sad', 'surprised', 'neutral', 'grimace'];
const CLOTHING_STYLES = ['shirtdark', 'shirtlight', 'hoodie', 'overall', 'blazer', 'dress'];
const CLOTHING_COLORS = ['blue', 'red', 'green', 'black', 'white', 'yellow', 'purple'];
const SKIN_COLORS = ['f5d0c5', 'ffdbac', 'f1c27d', 'e0ac69', '8d5524', 'c68642'];

export const CharacterCreator: React.FC = () => {
  const [character, setCharacter] = useState<Character>({
    id: Date.now().toString(),
    name: 'New Hero',
    seed: Math.random().toString(36).substring(7),
    hair: 'short',
    hairColor: 'black',
    eyes: 'default',
    mouth: 'default',
    clothing: 'shirtlight',
    clothingColor: 'blue',
    skinColor: 'ffdbac',
    bodyType: 'default',
    timestamp: Date.now()
  });

  const [savedCharacters, setSavedCharacters] = useState<Character[]>([]);
  const [activeCategory, setActiveCategory] = useState<'basics' | 'hair' | 'face' | 'clothing'>('basics');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('khmer_hub_chars');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSavedCharacters(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load characters", e);
    }
  }, []);

  const saveToLocalStorage = (chars: Character[]) => {
    localStorage.setItem('khmer_hub_chars', JSON.stringify(chars));
  };

  const handleSave = () => {
    setIsSaving(true);
    const updatedChars = [character, ...savedCharacters];
    setSavedCharacters(updatedChars);
    saveToLocalStorage(updatedChars);
    setTimeout(() => {
      setIsSaving(false);
    }, 800);
  };

  const handleDelete = (id: string) => {
    const updated = savedCharacters.filter(c => c.id !== id);
    setSavedCharacters(updated);
    saveToLocalStorage(updated);
  };

  const randomize = () => {
    setCharacter({
      ...character,
      id: Date.now().toString(),
      seed: Math.random().toString(36).substring(7),
      hair: HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)],
      hairColor: HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)],
      eyes: EYE_STYLES[Math.floor(Math.random() * EYE_STYLES.length)],
      mouth: MOUTH_STYLES[Math.floor(Math.random() * MOUTH_STYLES.length)],
      clothing: CLOTHING_STYLES[Math.floor(Math.random() * CLOTHING_STYLES.length)],
      clothingColor: CLOTHING_COLORS[Math.floor(Math.random() * CLOTHING_COLORS.length)],
      skinColor: SKIN_COLORS[Math.floor(Math.random() * SKIN_COLORS.length)]
    });
  };

  // Construct DiceBear URL
  // Using open-peeps style for a friendly illustration look
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${character.seed}&top=${character.hair}&hairColor=${character.hairColor}&eyes=${character.eyes}&mouth=${character.mouth}&clothing=${character.clothing}&clothingColor=${character.clothingColor}&skinColor=${character.skinColor}`;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
        
        {/* Character Preview */}
        <div className="w-full md:w-1/3 flex flex-col items-center gap-6">
          <div className="relative group w-full max-w-[280px] aspect-square bg-slate-50 dark:bg-slate-800/50 rounded-[3rem] border-4 border-white dark:border-slate-800 shadow-2xl flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 pointer-events-none" />
             <img 
               src={avatarUrl} 
               alt="Character Preview" 
               className="w-[85%] h-[85%] object-contain"
             />
             <button 
              onClick={randomize}
              className="absolute bottom-4 right-4 p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:scale-110 active:scale-95 transition-all text-blue-600 border border-slate-100 dark:border-slate-700"
             >
               <RefreshCw className="w-5 h-5" />
             </button>
          </div>
          
          <div className="w-full space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Character Name</label>
            <div className="relative">
              <input 
                type="text" 
                value={character.name}
                onChange={(e) => setCharacter({...character, name: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-sans font-bold"
              />
              <Type className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            </div>
          </div>

          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {isSaving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            រក្សាទុកតួអង្គ (Save Character)
          </button>
        </div>

        {/* Customization Options */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 'basics', label: 'រូបរាង', icon: <User className="w-4 h-4" /> },
              { id: 'hair', label: 'សក់', icon: <Scissors className="w-4 h-4" /> },
              { id: 'face', label: 'ផ្ទៃមុខ', icon: <Smile className="w-4 h-4" /> },
              { id: 'clothing', label: 'សម្លៀកបំពាក់', icon: <Shirt className="w-4 h-4" /> },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                  activeCategory === cat.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/30 rounded-3xl p-6 border border-slate-100 dark:border-slate-800/50 min-h-[300px]">
            <AnimatePresence mode="wait">
              {activeCategory === 'basics' && (
                <motion.div 
                  key="basics"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold flex items-center gap-2">
                       <Palette className="w-4 h-4 text-blue-500" />
                       ពណ៌ស្បែក (Skin Color)
                     </h4>
                     <div className="flex flex-wrap gap-3">
                       {SKIN_COLORS.map(color => (
                         <button
                           key={color}
                           onClick={() => setCharacter({...character, skinColor: color})}
                           className={`w-10 h-10 rounded-full border-4 transition-all hover:scale-110 ${character.skinColor === color ? 'border-blue-500 scale-110' : 'border-white dark:border-slate-800 shadow-sm'}`}
                           style={{ backgroundColor: `#${color}` }}
                         />
                       ))}
                     </div>
                   </div>
                </motion.div>
              )}

              {activeCategory === 'hair' && (
                <motion.div 
                  key="hair"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">ម៉ូដសក់ (Hair Style)</h4>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {HAIR_STYLES.map(style => (
                          <button
                            key={style}
                            onClick={() => setCharacter({...character, hair: style})}
                            className={`p-3 rounded-2xl border-2 transition-all text-[10px] font-bold uppercase tracking-wider ${character.hair === style ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-transparent bg-white dark:bg-slate-800 text-slate-500 hover:border-slate-200'}`}
                          >
                            {style}
                          </button>
                        ))}
                     </div>
                   </div>
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">ពណ៌សក់ (Hair Color)</h4>
                     <div className="flex flex-wrap gap-3">
                        {HAIR_COLORS.map(color => (
                          <button
                            key={color}
                            onClick={() => setCharacter({...character, hairColor: color})}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${character.hairColor === color ? 'border-blue-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100 shadow-sm'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                     </div>
                   </div>
                </motion.div>
              )}

              {activeCategory === 'face' && (
                <motion.div 
                  key="face"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">ភ្នែក (Eyes)</h4>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {EYE_STYLES.map(style => (
                          <button
                            key={style}
                            onClick={() => setCharacter({...character, eyes: style})}
                            className={`p-3 rounded-2xl border-2 transition-all text-[10px] font-bold uppercase ${character.eyes === style ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-transparent bg-white dark:bg-slate-800 text-slate-500 hover:border-slate-200'}`}
                          >
                            {style}
                          </button>
                        ))}
                     </div>
                   </div>
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">មាត់ (Mouth)</h4>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {MOUTH_STYLES.map(style => (
                          <button
                            key={style}
                            onClick={() => setCharacter({...character, mouth: style})}
                            className={`p-3 rounded-2xl border-2 transition-all text-[10px] font-bold uppercase ${character.mouth === style ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-transparent bg-white dark:bg-slate-800 text-slate-500 hover:border-slate-200'}`}
                          >
                            {style}
                          </button>
                        ))}
                     </div>
                   </div>
                </motion.div>
              )}

              {activeCategory === 'clothing' && (
                <motion.div 
                  key="clothing"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">ម៉ូដខោអាវ (Clothing)</h4>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {CLOTHING_STYLES.map(style => (
                          <button
                            key={style}
                            onClick={() => setCharacter({...character, clothing: style})}
                            className={`p-3 rounded-2xl border-2 transition-all text-[10px] font-bold uppercase ${character.clothing === style ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'border-transparent bg-white dark:bg-slate-800 text-slate-500 hover:border-slate-200'}`}
                          >
                            {style}
                          </button>
                        ))}
                     </div>
                   </div>
                   <div className="space-y-3">
                     <h4 className="text-sm font-bold">ពណ៌ខោអាវ (Clothing Color)</h4>
                     <div className="flex flex-wrap gap-3">
                        {CLOTHING_COLORS.map(color => (
                          <button
                            key={color}
                            onClick={() => setCharacter({...character, clothingColor: color})}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${character.clothingColor === color ? 'border-blue-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100 shadow-sm'}`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                     </div>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Saved Characters Library */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
           <h3 className="text-xl font-bold font-moul flex items-center gap-3">
             <Sparkles className="w-6 h-6 text-yellow-500" />
             បណ្ណាល័យតួអង្គ (Saved Characters)
           </h3>
           <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
             {savedCharacters.length} តួអង្គ
           </span>
        </div>

        {savedCharacters.length === 0 ? (
          <div className="aspect-[2/1] bg-white dark:bg-slate-900 rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center p-8 opacity-60">
             <User className="w-12 h-12 text-slate-300 mb-4" />
             <p className="text-sm font-sans">មិនទាន់មានតួអង្គដែលបានរក្សាទុកនៅឡើយទេ...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {savedCharacters.map((char) => (
              <motion.div
                layout
                key={char.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm group hover:shadow-xl transition-all"
              >
                <div className="aspect-square bg-slate-50 dark:bg-slate-800/50 rounded-2xl mb-4 relative overflow-hidden flex items-center justify-center">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${char.seed}&top=${char.hair}&hairColor=${char.hairColor}&eyes=${char.eyes}&mouth=${char.mouth}&clothing=${char.clothing}&clothingColor=${char.clothingColor}&skinColor=${char.skinColor}`}
                    alt={char.name}
                    className="w-[80%] h-[80%] object-contain"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-all">
                     <button 
                       onClick={() => setCharacter(char)}
                       className="p-2.5 bg-white text-blue-600 rounded-xl hover:scale-110 active:scale-95 transition-all"
                     >
                       <RefreshCw className="w-5 h-5" />
                     </button>
                     <button 
                       onClick={() => handleDelete(char.id)}
                       className="p-2.5 bg-white text-red-600 rounded-xl hover:scale-110 active:scale-95 transition-all"
                     >
                       <Trash2 className="w-5 h-5" />
                     </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm truncate">{char.name}</h4>
                  <p className="text-[10px] text-slate-400 font-sans">
                    {new Date(char.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
