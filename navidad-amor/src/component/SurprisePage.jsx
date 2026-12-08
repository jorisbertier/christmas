import SurpriseModal from "./SurpriseModal";
import SecretNoel from "./Day/SecretNoel";
import SecretCard from "./Day/SecretCard";
import GiftSled from "./Day/GiftSled";
import ChristmasBall from "./Day/ChristmasBall";
import ChristmasAlbum from "./Day/ChristmasAlbum";
import PhotoGallery from "./Day/PhotoGallery";
import ChristmasVillage from "./Day/ChristmasVillage";
import Christmaschoir from "./Day/Christmaschoir";
import ClockMystery from "./Day/Game/ClockMystery";
import ChristmasLoveLetter from "./Day/ChristmasLoveLetter";
import CinemaIntro from "./Day/CinemaIntro";
import CoupleQuiz from "./Day/CoupleQuiz";
import ChristmasAwards from "./Day/ChristmasAwards";
import ChristmasWheel from "./Day/ChristmasWheel";
import ChristmasVillageDecisions from "./Day/ChristmasVillageDecisions";
import GiftChoice from "./Day/GiftChoice";
import ChristmasPaper from '../component/ChristmasPaper';
import ChristmasComplimentMachine from "./Day/ChristmasMachine";
import UglyChristmasSweater from "./Day/UglyChristmasSweat";
import ChristmasGifts from "./Day/ChristmasGifts";
import ChristmasDrawingGame from "./Day/ChristmasDrawingGame";
import InfiniteGift from "./Day/InfiniteGift";
import ChristmasFinalHouse from "./Day/ChristmasFinalHouse";
import DayOneMusicBox from "./Day/DayOneMusicBox";
import ChristmasMuseum from "./Day/ChristmasMuseem";
import ChristmasPapillotes from "./Day/ChristmasPapillotes";
import PyjamaChoice from "./Day/PyjamaChoice";
import AirpodGift from "./Day/AirpodGift";

const composants = {
  // 1: DayOneMusicBox,
  // 2: SecretNoel,
  // 3: SecretCard,
  // 4: ChristmasDrawingGame,
  // 5: GiftSled,
  // 6: ChristmasBall,
  // 7: PyjamaChoice,
  // 8: PhotoGallery,
  // 9: ChristmasVillage,
  // 10: Christmaschoir,
  // 11: ClockMystery,
  // 12: ChristmasLoveLetter,
  // 13: ChristmasPapillotes,
  // 14: CinemaIntro,
  // 15: ChristmasMuseum,
  // 16: ChristmasAwards,
  // 17: ChristmasWheel,
  // 18: ChristmasVillageDecisions,
  // 19: GiftChoice,
  // 20: ChristmasPaper,
  // 21: ChristmasComplimentMachine,
  // 22: UglyChristmasSweater,
  // 23: ChristmasGifts,
  // 24: ChristmasFinalHouse
  1: DayOneMusicBox,
  2: ChristmasMuseum,
  3: UglyChristmasSweater,
  4: GiftSled,
  5: Christmaschoir,
  6: ChristmasVillage,
  7: ChristmasLoveLetter,
  8: ChristmasBall,
  9: ChristmasAlbum,
  10: CinemaIntro,
  11: ChristmasPapillotes,
  12: PyjamaChoice,
  13: ClockMystery,
  14: ChristmasGifts,
  15: ChristmasWheel,
  16: ChristmasDrawingGame,
  17: SecretNoel,
  18: ChristmasComplimentMachine,
  19: ChristmasVillageDecisions,
  20: SecretCard,
  21: ChristmasAwards,
  22: GiftChoice,
  23: AirpodGift,
  24: ChristmasFinalHouse
};

//  gift     SecretNoel, giftsled, christmaswheel, christmasgifts
// game      clockmystery, christmasdrawinggame, uglysweater, pyjamachoive, christmaspaper, christmasdecisions
// fun       christmascompliments, christmaspapillotes, christmasvillage
// detente   christmaschoir, christmasball
//souvenir    cinemaintro, christmasmuseum, christmasgifts, christmasawards, photogallery
// lettre     christmasletter, secretcard

//  gift     SecretNoel
// game      christmasdrawinggame
// fun       christmascompliments
// detente   
//souvenir    , photogallery
// lettre     

// 1er et 24eme jour

//1, 2: christmasmuseum 3: christmasball 4:giftsled, 5: uglysweater, 6 : Miniaturevillage
// 7:christmasletter 8: christmaschoir, 9: clockmystery,10: cinemaintro,11: christmaspapilottes , 12 pyjama 13 : secredcard, 
//14: christmasgifts, 15: christmaswheel, 16 christmasdrawing,17 secretnoel, 18 complimennt 19: Villagedecision, 20: christmaspaper,
//21 christmasawards,22: choice, 23: photogallery, 24



// piano
// judbox
//Partiiton
// Concept : elle découvre une partition ancienne intitulée « Nuestra Navidad ».

// Au début, seules quelques notes sont visibles. Elle doit cliquer sur les symboles musicaux pour dévoiler progressivement la partition.

// À la fin :
// - La partition s'illumine.
// - La musique se lance.
// - Un message apparaît avec une photo de vous deux.
// Message final : « Si nuestra historia fuera una canción, sería mi favorita. »

// cadeau infini
//papilote ( devinette )
// creer 3 stickers pour son whastapp en mode elle pour noel (tu regalo soy yo elle en mode noel avec des guirlandes electriques au tour d elle comme un sapin)
// (elle avec un cadeau mi regalo, te estoy vigilando, necesito dinero,te amo, estoy enojada )
// dernier jour feliciter + inviter a diner

// spectacle de danse style moulin rouge ambiance de noel
// jeu la machine a pince // jeu de memoire (Une séquence de couleurs et de sons apparaît : rouge, bleu, vert, jaune… Elle doit la reproduire dans le bon ordre. Chaque niveau ajoute une couleur et accélère le rythme.Difficulté : elle doit atteindre le niveau 8 avant la fin du temps.)
// la chasse au objets (elle doit trouver des objets cachés dans le village de noel et les ramener à la maison du pere noel avant la fin du temps. Chaque objet trouvé rapporte des points. Difficulté : elle doit trouver au moins 10 objets avant la fin du temps.)
// Une image de Noël remplie de détails apparaît. Elle doit trouver 8 objets précis cachés dans le décor.Difficulté : certains objets sont minuscules ou partiellement dissimulés.
// la bombe de noel Un compte à rebours démarre. Elle doit résoudre trois petites énigmes : un code numérique, une suite logique et un mot à déchiffrer.
// constelation de noel
// choix entre 3  cadeaux (dulce, aventura, romantico) et selon le choix elle a une surprise differente
// la proposition du date repas de noel par video conference (avec un petit message d'amour et un lien pour se connecter à la date de noel)
// le musee de couple (avec des photos de nous et des souvenirs)
// cours de francais
// quiz duel amoureux 5 questions poser et a la fin elle regarde le match donc 5 questions pour elle et 5 pour moi
// generateur de compliment absurde surprises

// FRIST DAY
// explication du calendrier de l'avent et petit message d'amour pour elle( pourquoi tu as créé ces 24 jours)
// allumage du village de noel (elle doit cliquer sur les lampes pour allumer le village de noel et a la fin elle a un message d'amour et une photo de nous deux)
// Y esto es solo el comienzo... Nos esperan 23 días más de magia.

export default function SurprisePage({ jour, onClose }) {
  const Composant = composants[jour];

  if (!Composant) return null;

  // Le jour 1 conserve les props attendues par SurpriseModal.
  if (jour === 1) {
    return (
      <Composant
        jour={jour}
        onClose={onClose}
      />
    );
  }

  // Les autres composants dédiés sont affichés en plein écran.
  return (
    <div className="fixed inset-0 z-200 overflow-y-auto bg-[#071923]">
      <button
        onClick={() => {
          window.dispatchEvent(new Event("stop-christmas-choir"));
          onClose();
        }}
        className="fixed right-5 top-5 z-[210] flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/40 bg-slate-900/90 text-2xl text-amber-100 shadow-lg hover:bg-slate-800"
        aria-label="Retour au village"
      >
        ×
      </button>

      <Composant />
    </div>
  );
}