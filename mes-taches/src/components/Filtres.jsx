const options = [
  { valeur: 'toutes', libelle: 'Toutes' },
  { valeur: 'actives', libelle: 'À faire' },
  { valeur: 'terminees', libelle: 'Terminées' },
]

export default function Filtres({ filtre, onChanger }) {
  return (
    <div className="ligne">
      {options.map(({ valeur, libelle }) => (
        <button
          key={valeur}
          className={filtre === valeur ? 'actif' : ''}
          aria-pressed={filtre === valeur}
          onClick={() => onChanger(valeur)}
        >
          {libelle}
        </button>
      ))}
    </div>
  )
}
