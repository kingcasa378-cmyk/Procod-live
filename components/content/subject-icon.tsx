import { Atom, BookOpen, Calculator, Dna, FlaskConical, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SubjectIconProps {
  subjectId?: string
  subject?: string
  className?: string
}

function iconFor(subject: string): LucideIcon {
  const normalized = subject.toLowerCase()
  if (normalized.includes('chem')) return FlaskConical
  if (normalized.includes('math')) return Calculator
  if (normalized.includes('phys')) return Atom
  if (normalized.includes('bio')) return Dna
  return BookOpen
}

export function SubjectIcon({ subjectId, subject, className }: SubjectIconProps) {
  const Icon = iconFor(subjectId ?? subject ?? '')
  return <Icon aria-hidden="true" className={cn('size-5', className)} />
}

export default SubjectIcon
