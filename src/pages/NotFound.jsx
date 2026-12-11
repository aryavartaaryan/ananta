import { Link } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { NATURE, PHOTOS } from '../data/ananta.js'

export default function NotFound() {
  return (
    <div className="page nf-page on-dark">
      <img src={NATURE.glacier} alt="" />
      <div className="nf-veil" />
      <div className="wrap nf-inner">
        <img className="nf-portrait" src={PHOTOS.indoor} alt="Shanthi" />
        <span className="kicker">A quiet wrong turn</span>
        <h1 className="display">This path ends<br />in <em>snow.</em></h1>
        <p>The page you were looking for isn’t part of ANANTA’s garden — yet.</p>
        <div className="nf-actions">
          <Link to="/sanctuary" className="btn btn--primary"><Icon name="home" /> Back to Sanctuary</Link>
          <Link to="/ava" className="btn btn--ghost"><Icon name="spark" /> Ask AVA</Link>
        </div>
      </div>
    </div>
  )
}
