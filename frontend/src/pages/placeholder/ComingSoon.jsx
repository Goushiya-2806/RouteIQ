import { Hammer } from 'lucide-react'
import StateMessage from '../../components/StateMessage.jsx'

/** Pages that are in the menu but not built yet say so, instead of pretending to work. */
export default function ComingSoon({ title, stage, text }) {
  return (
    <div className="page-center">
      <StateMessage icon={Hammer} title={`${title} is built in Stage ${stage}`} text={text} />
    </div>
  )
}
