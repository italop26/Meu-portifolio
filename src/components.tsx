import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowUpRight, Code2, ImageIcon, X } from 'lucide-react'
import type { Project } from './data'

export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
}

export function ProjectImage({ project }: { project: Project }) {
  if (project.image) return <img className="project-image" src={project.image} alt={`Captura de tela de ${project.name}`} loading="lazy" width="960" height="600" />
  return <div className={`project-placeholder ${project.id}`} role="img" aria-label={`Imagem ilustrativa de ${project.name}. Captura real pendente.`}>
    <div className="placeholder-grid" />
    <div className="project-wordmark"><Code2 size={28} strokeWidth={1.4} /><strong>{project.name}<span>.</span></strong><span className="preview-category">{project.category}</span></div>
    <span className="image-note"><ImageIcon size={12} /> Imagem ilustrativa · captura em breve</span>
  </div>
}

export function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.length ? items.map(item => <span key={item}>{item}</span>) : <span className="pending">Tecnologias a confirmar</span>}</div>
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog?.close(); document.body.style.overflow = previousOverflow; previouslyFocused?.focus() }
  }, [])
  return <dialog ref={ref} className="modal" aria-labelledby="modal-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="modal-heading"><h2 id="modal-title">{title}</h2><button className="icon-button" onClick={onClose} aria-label="Fechar janela"><X /></button></div>
    {children}
  </dialog>
}
