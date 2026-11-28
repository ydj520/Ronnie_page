import Footer from './components/Footer'
import Hero from './components/Hero'
import ProjectSection from './components/ProjectSection'
import Sidebar from './components/Sidebar'
import TimelineSection from './components/TimelineSection'
import { education, profile, projects, work } from './data/profile'
import { useActiveSection } from './hooks/useActiveSection'

const navItems = [
  { id: 'intro', label: '首页' },
  { id: 'education', label: '教育' },
  { id: 'work', label: '工作经历' },
  { id: 'projects', label: '项目' },
]

const sectionIds = navItems.map((item) => item.id)

function App() {
  const activeId = useActiveSection(sectionIds)

  return (
    <>
      <Sidebar items={navItems} activeId={activeId} />
      <main className="main">
        <Hero profile={profile} />
        <TimelineSection id="education" title="教育" entries={education} tone="indigo" />
        <TimelineSection id="work" title="工作经历" entries={work} tone="magenta" />
        <ProjectSection projects={projects} tone="deep" />
      </main>
      <Footer />
    </>
  )
}

export default App
