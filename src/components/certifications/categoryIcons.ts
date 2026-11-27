import { Brain, Cpu, Palette, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { CertIcon } from '@/types/credentials'

export const categoryIcons: Record<CertIcon, LucideIcon> = {
  cpu: Cpu,
  brain: Brain,
  shield: ShieldCheck,
  palette: Palette,
}