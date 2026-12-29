import { MessageCircle, Zap, Bot, Clock3, CheckCheck, ChevronDown, Megaphone } from 'lucide-react'

const steps = [
  [MessageCircle, 'Customer Message', 'Pricing enquiry'],
  [Zap, 'Trigger', 'Keyword: pricing'],
  [Bot, 'AI Reply', 'Share plan options'],
  [Clock3, 'Follow-Up', 'Check plan preference'],
  [CheckCheck, 'Completion', 'Conversation resolved'],
]

export default function Workflow() {
  return (
    <ol className="workflow" aria-label="Example pricing automation">
      {steps.map(([Icon, title, detail], index) => (
        <li key={title} style={{ '--step': index }}>
          {index === 0 && (
            <svg className="flow-entry" viewBox="0 0 64 160" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 159 H12 Q32 159 32 139 V21 Q32 1 52 1 H64" />
            </svg>
          )}
          <div className="flow-node">
            <Icon size={20} aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
            {index === steps.length - 1 && (
              <div className="campaign-result">
                <Megaphone size={20} aria-hidden="true" />
                <strong>Campaign Sent</strong>
                <span>12,480 delivered ✓</span>
              </div>
            )}
          </div>
          {index < steps.length - 1 && (
            <div className="flow-link" aria-hidden="true">
              <ChevronDown size={16} />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}
