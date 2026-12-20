import { articlesAccueil } from '../../contenus/articlesAccueil';
import { Carrousel } from '../../composants/Carrousel';
export default function Articles() {
  return <Carrousel cartes={articlesAccueil} nom="Articles à découvrir" />;
}
