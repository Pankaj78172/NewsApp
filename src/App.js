import './App.css';
import Navbar from './component/navbar'
import News from './component/news';


const App = () => {
  const pageSize = 10;
  return (
    <>

      <Navbar />
      <News pageSize={pageSize} />

    </>
  );
}

export default App;
