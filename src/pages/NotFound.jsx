import './NotFound.css'

export default function NotFound() {
  return (
    <div className="not-found">
      <h1 className="nf-code">404</h1>
      <p className="nf-msg">Oops — this page doesn't exist.</p>
      <a href="/portfolio/" className="btn-primary nf-btn">Go Home</a>
    </div>
  )
}
