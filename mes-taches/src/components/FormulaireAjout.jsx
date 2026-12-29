import { useState } from 'react'

export default function FormulaireAjout({ onAjouter }) {
  const [titre, setTitre] = useState('')

  function gererSoumission(event) {
    event.preventDefault()
    if (!titre.trim()) return
    onAjouter(titre.trim())
    setTitre('')
  }

  return (
    <form className="formulaire" onSubmit={gererSoumission}>
      <input
        type="text"
        aria-label="Nouvelle tâche"
        placeholder="Ex. : Réviser les hooks"
        value={titre}
        onChange={event => setTitre(event.target.value)}
      />
      <button type="submit" className="principal" disabled={!titre.trim()}>Ajouter</button>
    </form>
  )
}
