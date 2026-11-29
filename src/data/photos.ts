/**
 * Biblioteca de fotografias do William — um único lugar para importar, descrever e
 * enquadrar cada foto. As páginas usam estas entradas pelo nome.
 *
 * Originais intactos em src/assets/photos/originais/ (não vão para o site).
 * Cortes feitos: skull (removida etiqueta de entrega na mesa), boxing (removida legenda de música).
 * Fora do site: originais/flash-ai.webp (tem selo de edição por IA).
 *
 * `focus` = object-position: preserva rosto e composição em qualquer recorte.
 */
import type { ImageMetadata } from 'astro';
import motoNight from '@/assets/photos/moto-night.webp';
import motoStorm from '@/assets/photos/moto-storm.webp';
import redSpotlight from '@/assets/photos/red-spotlight.webp';
import redMask from '@/assets/photos/red-mask.webp';
import poolNight from '@/assets/photos/pool-night.webp';
import aquarium from '@/assets/photos/aquarium.webp';
import stoneWall from '@/assets/photos/stone-wall.webp';
import moon from '@/assets/photos/moon.webp';
import skull from '@/assets/photos/skull.webp';
import boxing from '@/assets/photos/boxing.webp';
import farmDog from '@/assets/photos/farm-dog.webp';
import boat from '@/assets/photos/boat.webp';
import motoStanding from '@/assets/photos/moto-standing.webp';
import motoRidePoster from '@/assets/photos/moto-ride-poster.webp';
import setup from '@/assets/photos/setup.webp';
import moodCrucifix from '@/assets/photos/mood-crucifix.webp';
import moodNewton from '@/assets/photos/mood-newton-wall.webp';
import moodVinyl from '@/assets/photos/mood-vinyl.webp';

export type Photo = { src: ImageMetadata; alt: string; focus: string };

export const photos = {
  motoNight: { src: motoNight, alt: 'William deitado sobre uma moto preta à noite, regata branca e braços tatuados', focus: '50% 36%' },
  motoStorm: { src: motoStorm, alt: 'William recostado na moto sob um céu carregado, mexendo no celular', focus: '40% 45%' },
  redSpotlight: { src: redSpotlight, alt: 'William largado em uma poltrona sob um feixe de luz, regata vinho, segurando uma lata', focus: '40% 80%' },
  redMask: { src: redMask, alt: 'Autorretrato em luz vermelha, rosto coberto pela aba de um chapéu, tatuagem de serpente no pescoço', focus: '50% 40%' },
  poolNight: { src: poolNight, alt: 'William na mesa de sinuca à noite, sob lâmpadas penduradas', focus: '45% 60%' },
  aquarium: { src: aquarium, alt: 'William de perfil diante de um aquário com tubarões, camisa branca e colares', focus: '55% 35%' },
  stoneWall: { src: stoneWall, alt: 'William de costas caminhando ao lado de um muro de pedra, jaqueta de couro na mão', focus: '45% 45%' },
  moon: { src: moon, alt: 'Selfie noturna com a lua ao fundo, cabelo no rosto e tatuagem de serpente', focus: '50% 45%' },
  skull: { src: skull, alt: 'Selfie no espelho com maquiagem de caveira, tirando o chapéu', focus: '50% 30%' },
  boxing: { src: boxing, alt: 'Selfie no espelho depois do treino de boxe, regata branca manchada e bandagem nas mãos', focus: '50% 40%' },
  farmDog: { src: farmDog, alt: 'William sentado no pasto ao lado de um cachorro, cabras ao fundo', focus: '55% 60%' },
  boat: { src: boat, alt: 'William recostado em um barco no mar, óculos escuros e camisa branca', focus: '45% 40%' },
  motoStanding: { src: motoStanding, alt: 'William de jaqueta de couro e óculos escuros, segurando o capacete entre as motos', focus: '40% 40%' },
  setup: { src: setup, alt: 'Mesa de trabalho no escuro em preto e branco: dois monitores com código, notebook e teclado iluminado', focus: '50% 62%' },
} satisfies Record<string, Photo>;

/**
 * Mood board — referências e influências (não são retratos do William).
 * Ficam identificadas como referência no Editorial. Confirmar origem/direitos em docs/REVISAR.md.
 */
export const mood = [
  { src: moodCrucifix, alt: 'Close em tom vermelho de uma boca com um crucifixo pendurado na língua', focus: '50% 55%', caption: 'Red devotion' },
  { src: moodNewton, alt: 'Parede de galeria coberta de pôsteres de exposições de Helmut Newton', focus: '40% 50%', caption: 'Helmut Newton — exhibition wall' },
  { src: moodVinyl, alt: 'Disco de vinil vermelho do Måneskin girando na vitrola', focus: '45% 50%', caption: 'Måneskin — on rotation' },
] satisfies (Photo & { caption: string })[];

/** Vídeo da Home (15 s, sem áudio). Arquivos em public/video/. */
export const heroVideo = {
  poster: motoRidePoster,
  webm: '/video/moto-ride.webm',
  mp4: '/video/moto-ride.mp4',
  label: 'Vídeo: William caminha entre as motos, sobe na sua e coloca o capacete sob um céu carregado',
};
