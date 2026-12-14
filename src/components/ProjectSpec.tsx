import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { saveHomeScroll } from '../utils/scrollMemory'

// 홈의 개인 프로젝트 하나: 기술로 만든 기능과 실제 화면, 기술 스택, 해결한 문제와 구조도
export default function ProjectSpec({ p }: { p: Project }) {
  if (!p.tech) return null
  const { intro, shot, stack, arch, points, did } = p.tech
  return (
    <article className="spec" aria-labelledby={`spec-${p.id}`}>
      <div className="spec__main">
        <h3 className="t-h3" id={`spec-${p.id}`}>{p.title}</h3>
        <p>{intro}</p>
        <ul className="did">{did.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}</ul>
        <div className="spec__links">
          <Link className="link" to={`/projects/${p.id}`} onClick={saveHomeScroll}>케이스 스터디 읽기</Link>
          {p.links?.filter((l) => l.label === 'Live' || l.label === 'GitHub').map((l) => (
            <a key={l.url} className="link" href={l.url} target="_blank" rel="noreferrer">{l.label === 'Live' ? '사이트' : l.label}</a>
          ))}
        </div>
      </div>
      <Link className="spec__shot" to={`/projects/${p.id}`} onClick={saveHomeScroll}>
        <img src={shot.src} alt={shot.alt} width={1280} height={800} loading="lazy" />
      </Link>
      <dl className="spec__stack">
        <div><dt>기간</dt><dd>{p.period}, 1인 개발</dd></div>
        {stack.map(([area, tools]) => <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>)}
      </dl>
      <ul className="spec__points">
        {points.map((x) => (
          <li key={x.title}>
            <h4>{x.title}</h4>
            <dl className="solved">
              <div><dt>문제</dt><dd>{x.problem}</dd></div>
              <div><dt>해결</dt><dd>{x.solution}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      <ol className="arch" aria-label={`${p.title} 구조`}>
        {arch.map((a) => (
          <li key={a.name}>
            <div className="arch__node">
              <p className="arch__name">{a.name} <span className="muted">{a.role}</span></p>
              <p className="arch__parts">{a.parts.map((x) => <span key={x} className="chip">{x}</span>)}</p>
            </div>
            {a.to && <p className="arch__to">{a.to}</p>}
          </li>
        ))}
      </ol>
    </article>
  )
}
