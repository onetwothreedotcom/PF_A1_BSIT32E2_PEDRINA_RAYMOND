import './cover.css'
import Navigation from './components/Navigation'

function App() {
  return (
    <div className="d-flex h-100 text-center text-white bg-dark">
      <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">

        <header className="mb-auto">
          <div>
            <h3 className="float-md-start mb-0">Cover</h3>
            <Navigation />
          </div>
        </header>

        <main className="px-3">
          <h1>Cover your page.</h1>
          <p className="lead">
            Cover is a one-page template for building simple and beautiful home pages.
          </p>
          <p className="lead">
            <a href="https://www.facebook.com" className="btn btn-lg fw-bold custom-btn">
              Learn more
            </a>
          </p>
        </main>

        <footer className="mt-auto text-white-50">
          <p>
            Cover template for{' '}
            <a href="https://getbootstrap.com/" className="text-white">
              Bootstrap
            </a>
            , by{' '}
            <a href="https://twitter.com/mdo" className="text-white">
              @mdo
            </a>.
          </p>
        </footer>

      </div>
    </div>
  )
}

export default App