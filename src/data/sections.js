import { LuHouse, LuUser, LuCode, LuFolderGit2, LuGraduationCap, LuAward, LuMail } from 'react-icons/lu'

// Ordem das seções da página. Usado pelos menus e pelo destaque da seção ativa.
export const sections = [
  { id: 'inicio', key: 'home', icon: LuHouse },
  { id: 'sobre', key: 'about', icon: LuUser },
  { id: 'habilidades', key: 'skills', icon: LuCode },
  { id: 'projetos', key: 'projects', icon: LuFolderGit2 },
  { id: 'formacao', key: 'education', icon: LuGraduationCap },
  { id: 'certificacoes', key: 'certifications', icon: LuAward },
  { id: 'contato', key: 'contact', icon: LuMail },
]

export const sectionIds = sections.map((s) => s.id)
