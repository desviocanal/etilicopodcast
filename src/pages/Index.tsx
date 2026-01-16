import React, { useState } from 'react';
import { EpisodeCard } from '@/components/EpisodeCard';
import { AudioPlayer } from '@/components/AudioPlayer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Mic, Headphones } from 'lucide-react';
import { IMAGES } from '@/assets/images';

interface Episode {
  id: string;
  title: string;
  description: string;
  duration: string;
  audioUrl: string;
  coverImage: string;
  author?: string;
  bookLink?: string;
}

const episodes: Episode[] = [
  {
    id: '1',
    title: "'O Processo' de Franz Kafka | Audiobook do Conto completo",
    description: "Bem-vindos vamos ler o Conto \"O Processo\" de Franz Kafka, uma das joias da coletânea \"Contos e Fábulas\". Acompanhe-nos enquanto exploramos a narrativa envolvente e as nuances deste conto clássico, discutindo seus personagens, temas e a magistral escrita de Franz Kafka.",
    duration: "45:30",
    audioUrl: "https://example.com/kafka-processo.mp3",
    coverImage: IMAGES.KAFKA_COVER_3,
    author: "Franz Kafka",
    bookLink: "https://amzn.to/4aU79Nw"
  },
  {
    id: '2',
    title: "Augusto dos Anjos Teses Ousadas e Relevância Hoje",
    description: "A relevância literária de Eu e Outras Poesias, a obra máxima do paraibano Augusto dos Anjos. O conteúdo destaca como o autor fundiu rigor científico e simbolismo para criar uma estética focada na decadência física e no sofrimento humano.",
    duration: "32:15",
    audioUrl: "https://example.com/augusto-dos-anjos.mp3",
    coverImage: IMAGES.POETRY_COVER_5,
    author: "Augusto dos Anjos",
    bookLink: "https://amzn.to/4jDFuTb"
  },
  {
    id: '3',
    title: "EU E OUTRAS POESIAS - Augusto dos Anjos - Áudiolivro",
    description: "Publicada em 1912, \"Eu e outras poesias\" foi a única obra de Augusto dos Anjos, poeta que, vitimado pela pneumonia, viveu apenas até os 30 anos. Surgindo em um momento de transição, pouco antes da virada modernista de 1922.",
    duration: "1:28:45",
    audioUrl: "https://example.com/eu-outras-poesias.mp3",
    coverImage: IMAGES.POETRY_COVER_2,
    author: "Augusto dos Anjos",
    bookLink: "https://amzn.to/3Nu9MvE"
  },
  {
    id: '4',
    title: "Áudiolivro Iracema por José de Alencar",
    description: "Iracema é um romance brasileiro publicado em 1865 e escrito por José de Alencar, fazendo parte da trilogia indianista do autor. Os outros dois romances pertencentes à trilogia são O Guarani e Ubirajara.",
    duration: "2:15:30",
    audioUrl: "https://example.com/iracema.mp3",
    coverImage: IMAGES.LITERATURE_COVER_6,
    author: "José de Alencar",
    bookLink: "https://amzn.to/49CAoCk"
  },
  {
    id: '5',
    title: "VIDAS SECAS - Graciliano Ramos - Áudiolivro",
    description: "Vidas Secas é o quarto romance do escritor brasileiro Graciliano Ramos, escrito entre 1937 e 1938, publicado originalmente em 1938 pela editora José Olympio. O livro vendeu 10 milhões de cópias e foi traduzido para 3 idiomas.",
    duration: "3:45:20",
    audioUrl: "https://example.com/vidas-secas.mp3",
    coverImage: IMAGES.LITERATURE_COVER_3,
    author: "Graciliano Ramos",
    bookLink: "https://amzn.to/49qWjw5"
  },
  {
    id: '6',
    title: "O Processo por Franz Kafka",
    description: "\"O Processo\" é uma obra escrita por Franz Kafka e publicada postumamente em 1925. Neste romance, acompanhamos a história de Josef K., um homem comum que é surpreendido ao ser preso sem motivo aparente.",
    duration: "4:12:15",
    audioUrl: "https://example.com/o-processo.mp3",
    coverImage: IMAGES.KAFKA_COVER_10,
    author: "Franz Kafka",
    bookLink: "https://amzn.to/4qnWWxk"
  },
  {
    id: '7',
    title: "UMA HISTÓRIA DOS DIABOS (Conto) - Fiódor Dostoiévski - Audiolivro Completo",
    description: "O protagonista do conto é um General que, talvez motivado por uma noite em que bebeu demais na companhia de dois amigos ou por um súbito assomo de consciência, vê-se enredado numa teia de acontecimentos que irão comprometer a sua imagem.",
    duration: "1:55:40",
    audioUrl: "https://example.com/historia-diabos.mp3",
    coverImage: IMAGES.KAFKA_COVER_1,
    author: "Fiódor Dostoiévski",
    bookLink: "https://amzn.to/492TTDA"
  },
  {
    id: '8',
    title: "AudioBook - Piotr Kropotkin - A Conquista do Pão",
    description: "Gravado de forma coletiva em um grupo de estudos com foco na leitura das principais obras anarquistas, este audiobook é resultado desse trabalho cooperativo e origem de diversas discussões.",
    duration: "6:17:06",
    audioUrl: "https://example.com/conquista-pao.mp3",
    coverImage: IMAGES.POETRY_COVER_1,
    author: "Piotr Kropotkin"
  }
];

export default function Index() {
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEpisodes = episodes.filter(episode =>
    episode.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    episode.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    episode.author?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePlay = (episode: Episode) => {
    setCurrentEpisode(episode);
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (!currentEpisode) return;
    const currentIndex = episodes.findIndex(ep => ep.id === currentEpisode.id);
    const nextIndex = (currentIndex + 1) % episodes.length;
    setCurrentEpisode(episodes[nextIndex]);
  };

  const handlePrevious = () => {
    if (!currentEpisode) return;
    const currentIndex = episodes.findIndex(ep => ep.id === currentEpisode.id);
    const previousIndex = currentIndex === 0 ? episodes.length - 1 : currentIndex - 1;
    setCurrentEpisode(episodes[previousIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary rounded-full p-2">
                <Headphones className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Etílico Podcasts</h1>
                <p className="text-sm text-gray-600">Literatura em áudio</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar episódios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <img
              src={IMAGES.PODCAST_MIC_1}
              alt="Podcast Microphone"
              className="w-32 h-32 object-cover rounded-full shadow-lg"
            />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Literatura Clássica em Áudio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra os grandes clássicos da literatura mundial através de audiolivros 
            cuidadosamente narrados. Uma experiência única para amantes da literatura.
          </p>
        </div>
      </section>

      {/* Episodes Grid */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Episódios</h3>
            <span className="text-gray-600">{filteredEpisodes.length} episódios</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEpisodes.map((episode) => (
              <EpisodeCard
                key={episode.id}
                episode={episode}
                isCurrentlyPlaying={currentEpisode?.id === episode.id && isPlaying}
                onPlay={handlePlay}
                onPause={handlePause}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-16">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Mic className="h-5 w-5" />
            <span className="font-semibold">Etílico Podcasts</span>
          </div>
          <p className="text-gray-400 mb-4">
            Explorando os grandes clássicos da literatura através do áudio
          </p>
          <p className="text-sm text-gray-500">
            Skywork Generated Project
          </p>
        </div>
      </footer>

      {/* Audio Player */}
      <AudioPlayer
        episode={currentEpisode}
        isPlaying={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={handlePause}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
      
      {/* Bottom padding to account for fixed player */}
      {currentEpisode && <div className="h-20" />}
    </div>
  );
}