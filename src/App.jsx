import './App.css'
import Header from './assets/components/Header'
import Catalogue from './assets/components/Catalogue'
import FAQ from './assets/components/FAQ'



function App() {
   
    return (
        <div className="app">
            <Header />
            <main id="home">
                <Catalogue />
                <FAQ/>
            </main>
           
        </div>
        
    );
}
 

export default App;
