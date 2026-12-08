import Ukazky from '../components/ukazky/Ukazky.jsx'
import { useDocumentTitle, useMetaDescription } from '../lib/useDocumentTitle.js'

export default function ProductsPage() {
  useDocumentTitle('Ukázky — MAKÁSAMO')
  useMetaDescription(
    'Automatizace, aplikace na míru, lokální AI a elektronika z praxe. Interaktivní ukázky si vyzkoušíte rovnou v prohlížeči.'
  )

  return <Ukazky />
}
