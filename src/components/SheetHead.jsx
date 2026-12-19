import { sheets } from '../content'

export default function SheetHead({ id, note }) {
  const i = sheets.findIndex((s) => s.id === id)
  return (
    <div className="sheet-head">
      <span>
        Sheet {i + 1} of {sheets.length}: <strong>{sheets[i].name}</strong>
      </span>
      {note && <span>{note}</span>}
    </div>
  )
}
