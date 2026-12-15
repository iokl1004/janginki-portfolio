import { Link } from 'react-router-dom'
import { jobs } from '../data/career'
import { saveHomeScroll } from '../utils/scrollMemory'

// 경력: 왼쪽에 회사, 오른쪽에 그 회사에서 맡은 프로젝트
export default function JobList() {
  return (
    <div className="jobs">
      {jobs.map((j) => (
        <article className="job" key={j.company} aria-label={j.company}>
          <header className="job__head">
            <h3 className="t-h3">{j.company}</h3>
            <p>{j.role}<br /><span className="muted">{j.period}</span></p>
            <p className="muted">{j.summary}</p>
          </header>
          <ul className="job__works">
            {j.works.map((w) => (
              <li className={`work${w.line ? ' work--brief' : ''}`} key={w.title}>
                <h4>{w.id ? <Link className="row-link" to={`/projects/${w.id}`} onClick={saveHomeScroll}>{w.title}</Link> : w.title}</h4>
                <p className="work__meta muted">{w.period}<br />{w.share}{w.line && <><br />{w.stack.join(', ')}</>}</p>
                {w.line ? <p className="work__line">{w.line}</p> : <p className="work__stack">{w.stack.map((s) => <span className="chip chip--work" key={s}>{s}</span>)}</p>}
                {w.solved && (
                  <dl className="solved">
                    <div><dt>문제</dt><dd>{w.solved.problem}</dd></div>
                    <div><dt>해결</dt><dd>{w.solved.solution}</dd></div>
                    {w.solved.why && <div><dt>이유</dt><dd>{w.solved.why}</dd></div>}
                    <div><dt>결과</dt><dd className="solved__result">{w.solved.result}</dd></div>
                  </dl>
                )}
                {w.did && <ul className="did">{w.did.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}</ul>}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
