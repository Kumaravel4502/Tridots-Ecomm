import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './style.css';
import Header from './src/components/Header';
import Navbar from './src/components/Navbar';
import Hotspots from './src/components/Hotspots';
import HeroSection from './src/components/HeroSection';
import WebSpecials from './src/components/WebSpecials';
import MiddleGrid from './src/components/MiddleGrid';
import BottomGrid from './src/components/BottomGrid';
import VideoWall from './src/components/VideoWall';


export const App = () => {
    return <>
        <div className="min-h-screen bg-white ">
            <Header />
            <Navbar />
            <Hotspots/>
            <HeroSection/>
            <WebSpecials/>
            <MiddleGrid/>
            <BottomGrid/>
            <VideoWall/>
            
        </div>    </>

}

const router = createBrowserRouter([{ path: '/', element: <App /> }]);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RouterProvider router={router} />
);
