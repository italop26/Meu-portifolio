import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2, Database, Download, Github, Layers3, Linkedin, Mail, Menu, Server, Terminal, Workflow, X } from 'lucide-react'
import { profile, projects, skills, landingPages, type Project } from './data'
import { ExternalLink, Modal, ProjectImage, Tags } from './components'

const navigation = [['inicio', 'Início'], ['sobre', 'Sobre mim'], ['competencias', 'Competências'], ['projetos', 'Projetos'], ['contato', 'Contato']]
const skillIcons = [Server, Code2, Database, Workflow, Terminal, Layers3]

function ResumeLink({ className = 'button secondary' }: { className?: string }) {
  return profile.resume ? <a href={profile.resume} download className={className}><Download size={16} /> Baixar currículo<span className="sr-only"> em PDF</span></a> : <span className="unavailable">Currículo em breve</span>
}

function ProjectDetails({ project }: { project: Project }) {
  return <div className="project-details"><ProjectImage project={project} /><p>{project.description}</p>
    <h3>O problema</h3><p>{project.problem || 'Descrição detalhada do problema resolvido a adicionar.'}</p>
    <h3>Funcionalidades implementadas</h3>{project.features?.length ? <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul> : <p className="muted">Documentação das funcionalidades a adicionar.</p>}
    <h3>Tecnologias</h3><Tags items={project.technologies} />
    <h3>Capturas de tela</h3>{project.screenshots?.length ? project.screenshots.map((src, i) => <img key={src} src={src} loading="lazy" alt={`Tela ${i + 1} de ${project.name}`} />) : <p className="muted">Capturas reais serão adicionadas em breve.</p>}
    <div className="actions">{project.github && <ExternalLink className="button primary" href={project.github}>Ver no GitHub</ExternalLink>}{project.demo ? <ExternalLink className="button secondary" href={project.demo}>Ver demonstração</ExternalLink> : <span className="unavailable">Demonstração ainda não disponível</span>}</div>
  </div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState<Project | 'gallery' | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const mainProject = projects[0]
  const secondaryProject = projects[1]
  async function copyEmail() {
    if (!profile.email) return
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setCopyError(false) } catch { setCopyError(true) }
  }

  return <>
    <a className="skip-link" href="#main">Pular para o conteúdo</a>
    <header className="header"><div className="container header-inner">
      <a href="#inicio" className="logo" aria-label={`${profile.name}, início`}>{profile.initials}<span>.</span><span className="logo-caption">portfólio / dev</span></a>
      <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="navigation" className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Navegação principal">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}{id === 'contato' && <ArrowUpRight size={14} />}</a>)}</nav>
    </div></header>
    <main id="main">
      <section id="inicio" className="hero container">
        <div className="hero-copy"><span className="availability"><span /> Disponível para oportunidades</span>
          <p className="eyebrow hero-intro">OLÁ, EU SOU {profile.name.toUpperCase()}</p>
          <h1>Desenvolvedor<br />Full Stack <em>Júnior<span>.</span></em></h1>
          <p className="hero-subtitle">Desenvolvimento Web, APIs e<br className="desktop-break" /> Automação de Processos.</p>
          <p className="hero-description">Transformo aprendizado em projetos reais, com atenção ao código e às pessoas que vão usá-lo.</p>
          <div className="actions"><a className="button primary" href="#projetos">Conheça meus projetos <ArrowDown size={17} /></a><ResumeLink /></div>
          <div className="socials"><ExternalLink href={profile.github}><Github size={17} /> GitHub</ExternalLink>{profile.linkedin && <ExternalLink href={profile.linkedin}><Linkedin size={17} /> LinkedIn</ExternalLink>}<span className="social-divider" /><span>Construindo. Aprendendo. Evoluindo.</span></div>
        </div>
        <div className="hero-art" aria-hidden="true"><span className="art-label">DA IDEIA À APLICAÇÃO</span><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="code-symbol"><Braces strokeWidth={0.9} /><span>ip<span className="accent">.</span></span></div><div className="floating-label label-web"><Code2 size={16} /> Web</div><div className="floating-label label-api"><Server size={16} /> APIs</div><div className="floating-label label-auto"><Workflow size={16} /> Automação</div><span className="art-footer"><span /> aprendizado em prática</span></div>
        <div className="hero-bottom"><span>TECNOLOGIA COM PROPÓSITO.</span><a href="#sobre">Um pouco sobre mim <ArrowDown size={14} /></a></div>
      </section>
      <section id="sobre" className="section container about"><div><p className="eyebrow">01 / SOBRE MIM</p><h2>Curiosidade para aprender.<br /><span className="muted">Vontade de construir.</span></h2><div className="education"><Braces size={22} /><div><strong>Análise e Desenvolvimento de Sistemas</strong><span>Graduação em andamento</span></div></div></div><div className="about-copy"><p>Sou graduando em Análise e Desenvolvimento de Sistemas e desenvolvedor Full Stack em início de carreira, com foco na construção de aplicações web, APIs REST, integração de sistemas e automação de processos com Python.</p><p>Desenvolvo projetos independentes voltados à resolução de problemas reais, buscando aplicar boas práticas de desenvolvimento, organização de código e arquitetura de software.</p><p className="opportunity"><span /> Atualmente, busco minha primeira oportunidade profissional na área de tecnologia.</p></div></section>
      <section id="competencias" className="section container"><div className="section-heading"><div><p className="eyebrow">02 / COMPETÊNCIAS</p><h2>Minha caixa de ferramentas<span className="accent">.</span></h2></div><p>Tecnologias que fazem parte<br />da minha jornada de desenvolvimento.</p></div><div className="skills-grid">{skills.map((skill, index) => { const Icon = skillIcons[index]; return <article className="skill-card" key={skill.title}><Icon size={22} strokeWidth={1.5} /><h3>{skill.title}</h3><Tags items={skill.items} /></article> })}</div></section>
      <section id="projetos" className="section container"><div className="section-heading"><div><p className="eyebrow">03 / PROJETOS SELECIONADOS</p><h2>Aprendizado que vira projeto<span className="accent">.</span></h2></div><ExternalLink href={profile.github}>Explorar GitHub <Github size={16} /></ExternalLink></div>
        <article className="featured-project"><button className="image-button" onClick={() => setModal(mainProject)} aria-label="Ver detalhes do MedAgenda"><ProjectImage project={mainProject} /></button><div className="featured-copy"><span className="project-featured-label"><span /> PROJETO PRINCIPAL</span><p className="eyebrow">{mainProject.category}</p><h3>{mainProject.name}</h3><p>{mainProject.description}</p><Tags items={mainProject.technologies} /><div className="project-links"><button onClick={() => setModal(mainProject)}>Explorar projeto <ArrowRight size={17} /></button><ExternalLink href={mainProject.github!}><Github size={16} /> Código</ExternalLink></div></div></article>
        <div className="project-grid"><article className="project-card"><ExternalLink className="project-cover-link" href={secondaryProject.demo!}><ProjectImage project={secondaryProject} /></ExternalLink><div className="project-card-copy"><p className="eyebrow">{secondaryProject.category}</p><h3>{secondaryProject.name}</h3><p>{secondaryProject.description}</p><Tags items={secondaryProject.technologies} /><ExternalLink className="text-link" href={secondaryProject.demo!}>Visitar website</ExternalLink></div></article>
          <article className="project-card"><button className="gallery-art image-button" onClick={() => setModal('gallery')} aria-label="Abrir galeria de landing pages"><div className="mini-page mini-one"><span /><strong>Seu próximo<br />projeto começa<br /><em>aqui.</em></strong><i /></div><div className="mini-page mini-two"><span /><strong>Uma presença<br /><em>que conecta.</em></strong><i /></div><span className="gallery-art-label">EXPLORAÇÕES EM DESIGN & CÓDIGO</span></button><div className="project-card-copy"><p className="eyebrow">COLEÇÃO / LANDING PAGES</p><h3>Uma página. Muitas possibilidades.</h3><p>Interfaces para diferentes negócios, com foco em apresentação e experiência de navegação.</p><span className="collection-count">{landingPages.length} projetos na coleção</span><button className="text-link" onClick={() => setModal('gallery')}>Explorar galeria <ArrowUpRight size={16} /></button></div></article></div>
      </section>
      <section id="contato" className="contact-section"><div className="container contact-inner"><div><p className="eyebrow">04 / VAMOS CONVERSAR</p><h2>O próximo passo pode<br />começar com um <em>olá.</em></h2><p>Busco minha primeira oportunidade em tecnologia.<br />Vamos conversar sobre como posso contribuir para sua equipe?</p><span className="availability"><span /> Aberto a oportunidades profissionais</span></div><div className="contact-links">{profile.email ? <><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={23} /></a><button className="copy-button" onClick={copyEmail}>{copied ? <Check size={14} /> : <Mail size={14} />}{copied ? 'E-mail copiado' : 'Copiar e-mail'}</button><span role="status" className={copyError ? 'copy-error' : 'sr-only'}>{copyError ? 'Não foi possível copiar. Selecione o e-mail acima.' : copied ? 'E-mail copiado para a área de transferência.' : ''}</span></> : <span>E-mail a adicionar</span>}<div className="contact-socials">{profile.linkedin ? <ExternalLink href={profile.linkedin}><Linkedin size={18} /> LinkedIn</ExternalLink> : <span>LinkedIn a adicionar</span>}<ExternalLink href={profile.github}><Github size={18} /> GitHub</ExternalLink></div><ResumeLink className="text-link resume-contact" /></div></div></section>
    </main>
    <footer className="container footer"><a href="#inicio" className="logo">{profile.initials}<span>.</span></a><p>© {new Date().getFullYear()} {profile.name}. Feito com atenção aos detalhes.</p><a href="#inicio">Voltar ao topo <ArrowUpRight size={14} /></a></footer>
    {modal && <Modal title={modal === 'gallery' ? 'Galeria de landing pages' : modal.name} onClose={() => setModal(null)}>{modal === 'gallery' ? <><p className="muted gallery-intro">Projetos para diferentes segmentos. Explore cada website para conhecer o resultado.</p><div className="gallery-grid">{landingPages.map(project => <article className="project-card" key={project.id}><ProjectImage project={project} /><div className="project-card-copy"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p><Tags items={project.technologies} />{project.demo && <ExternalLink className="text-link" href={project.demo}>Visualizar projeto</ExternalLink>}</div></article>)}</div>{!landingPages.length && <p>Os primeiros projetos serão adicionados em breve.</p>}</> : <ProjectDetails project={modal} />}</Modal>}
  </>
}
