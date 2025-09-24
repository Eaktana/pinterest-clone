import './App.css'
import TopBar from './components/TopBar/TopBar'
import LeftBar from './components/LeftBar/LeftBar'
import Gallery from './components/Gallery/Gallery'

function App() {
  return (
    <div className='app'>
      <LeftBar />
      <div className='content'>
        <TopBar />
        <Gallery />
      </div>
    </div>
  )
}
export default App
