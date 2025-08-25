// QAP 3 - Dog Image Gallery
// Noah Devine SD12
// Due Date: November 30th, 2024

import { useState, useEffect } from "react"; // Importing my created components, icons, useState/useEffect, and my CSS styling
import BreedSelector from "./components/BreedSelector";
import ImageGallery from "./components/ImageGallery";
import { PiDogFill } from "react-icons/pi";
import "./App.css";

function App() { // Initializing my state variables 
  const [numImages, setNumImages] = useState(1);
  const [images, setImages] = useState([]);
  const [breed, setBreed] = useState("")

  const getImages = async () => { // Fetch images from Dog CEO API
    if (breed && numImages > 0) {
      const response = await fetch(
        `https://dog.ceo/api/breed/${breed}/images/random/${numImages}`
      );
      const data = await response.json();
      setImages(data.message);
    }
  };

  useEffect(() => {
    getImages();
  }, [breed, numImages]);

  return ( // Rendering the various components for the page
    <>
      <div className="upper-section">
        <h1>
          <PiDogFill className="dog" />
          Dog Image Gallery
          <PiDogFill className="dog" />
        </h1>
        <hr width="50%" />
        <BreedSelector setBreed={setBreed} setNumImages={setNumImages} />
      </div>

      <ImageGallery images={images} />
    </>
  );
}

export default App;
