import { useState } from 'react'
import heroImg from './assets/hero.png'

import './App.css'
import Header from './assets/components/Header'
import Catalogue from './assets/components/Catalogue'
import FAQ from './assets/components/FAQ'


function App() {
    return (
        <div className="app">
            <Header />
            <main>
                <Catalogue />
            </main>
           
        </div>
        
    );
}
 

export default App;
