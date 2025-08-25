import { useState, useEffect } from "react"; 

const BreedSelector = ({ setBreed, setNumImages }) => { 
  const [breeds, setBreeds] = useState([]);

  useEffect(() => { // Fetching the list of breeds when the component mounts
    const fetchBreeds = async () => {
      const response = await fetch("https://dog.ceo/api/breeds/list/all"); 
      const data = await response.json();
      setBreeds(Object.keys(data.message)); // Object.keys to extract the breed names and update the breeds state
    };
    fetchBreeds();
  }, []);

  const handleSubmit = (event) => { // Handle form submission 
    event.preventDefault();
    const breed = event.target.elements.breed.value;
    const numImages = event.target.elements.numImages.value;
    setBreed(breed);
    setNumImages(numImages);
  };
  return ( // Creating the form to select your breed and the number of images you want to display
    <form onSubmit={handleSubmit} className="form-styles">
      <label>
        Pick your Breed:
        <select name="breed" defaultValue="">
          <option value="" disabled>Breed</option>
          {breeds.map((breed) => ( 
            <option key={breed} value={breed}>
              {breed}
            </option>
          ))}
        </select>
      </label>
      <label>
        Amount of Images:
        <input
          type="number"
          name="numImages"
          min="1"
          max="100"
          defaultValue="1"
        />
      </label>
      <button type="submit">Load Images</button>
    </form>
  );
};

export default BreedSelector;
