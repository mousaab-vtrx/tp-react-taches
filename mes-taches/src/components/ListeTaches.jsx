import Tache from './Tache.jsx'

export default function ListeTaches({ taches, onBasculer, onSupprimer }) {
  if (!taches.length) return <p className="vide">Aucune tâche à afficher.</p>

  return (
    <ul className="liste-taches">
      {taches.map(tache => (
        <Tache key={tache.id} {...tache} onBasculer={onBasculer} onSupprimer={onSupprimer} />
      ))}
    </ul>
  )
}
