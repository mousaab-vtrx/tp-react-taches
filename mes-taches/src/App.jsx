import { useEffect, useState } from 'react'
import Entete from './components/Entete.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import Pied from './components/Pied.jsx'
import Carte from './components/Carte.jsx'
import Compteur from './components/Compteur.jsx'
import FormulaireAjout from './components/FormulaireAjout.jsx'
import Filtres from './components/Filtres.jsx'
import Statistiques from './components/Statistiques.jsx'
import Horloge from './components/Horloge.jsx'

export default function App() {
  const [taches, setTaches] = useState([])
  const [filtre, setFiltre] = useState('toutes')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    let annule = false

    async function chargerTaches() {
      try {
        const reponse = await fetch('/taches.json')
        if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`)
        const donnees = await reponse.json()
        if (!annule) setTaches(donnees)
      } catch (err) {
        if (!annule) setErreur('Impossible de charger les tâches. ' + err.message)
      } finally {
        if (!annule) setChargement(false)
      }
    }

    chargerTaches()
    return () => { annule = true }
  }, [])

  const restantes = taches.filter(tache => !tache.terminee).length

  useEffect(() => {
    document.title = `(${restantes}) Mes tâches`
  }, [restantes])

  const tachesVisibles = taches.filter(tache => {
    if (filtre === 'actives') return !tache.terminee
    if (filtre === 'terminees') return tache.terminee
    return true
  })

  function ajouterTache(titre) {
    setTaches([...taches, { id: Date.now(), titre, terminee: false }])
  }

  function basculerTache(id) {
    setTaches(taches.map(tache =>
      tache.id === id ? { ...tache, terminee: !tache.terminee } : tache
    ))
  }

  function supprimerTache(id) {
    setTaches(taches.filter(tache => tache.id !== id))
  }

  return (
    <div className="app">
      <Entete titre="Mes tâches" sousTitre="Mon premier projet React" />
      <Carte titre="Heure actuelle">
        <Horloge />
      </Carte>
      <Carte titre="Compteur">
        <Compteur />
      </Carte>
      {!chargement && !erreur && (
        <Carte titre="Nouvelle tâche">
          <FormulaireAjout onAjouter={ajouterTache} />
        </Carte>
      )}
      <Carte titre="Ma liste">
        {chargement && <p className="vide">Chargement des tâches…</p>}
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        {!chargement && !erreur && (
          <>
            <Filtres filtre={filtre} onChanger={setFiltre} />
            <ListeTaches
              taches={tachesVisibles}
              onBasculer={basculerTache}
              onSupprimer={supprimerTache}
            />
          </>
        )}
      </Carte>
      <Carte titre="Statistiques">
        <Statistiques taches={taches} />
      </Carte>
      <Pied auteur="MOUSAAB EL HARMALI" />
    </div>
  )
}
