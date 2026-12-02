import { useState } from 'react';
import './App.css'
import Header from './assets/components/Header'
import Catalogue from './assets/components/Catalogue'
import FAQ from './assets/components/FAQ'
import About from './assets/components/About'



function App() {
    const [catalogueCategory, setCatalogueCategory] = useState('all');
    const [cataloguePage, setCataloguePage] = useState(1);
    const handleCategorySelect = (category) => {
        setCatalogueCategory(category);
        setCataloguePage(1);
    };
   
    return (
        <div className="app">
            <Header onCategorySelect={handleCategorySelect} />
            <main id="home">
                <Catalogue
                    category={catalogueCategory}
                    currentPage={cataloguePage}
                    setCurrentPage={setCataloguePage}
                />
                <About />
                <FAQ/>
            </main>
           
        </div>
        
    );
}
 

export default App;
