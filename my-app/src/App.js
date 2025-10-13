import './App.css';
import Home from './components/Home';

function App() {
const title = 'Bem-vindo ao projeto react-bootstrap'  
const links = [
  {label: 'Cards', href: 'cards.html'},
  {label: 'Botoes', href: 'buttons.html'},
  {label: 'Formularios', href: 'forms.html'},
  {label: 'Navbar', href: 'navbar.html'},
  {label: 'Layout', href: 'layout.html'},
]

  return (
    <div>
      <Home title={title} link={links} />
    </div>
  );
}

export default App;
