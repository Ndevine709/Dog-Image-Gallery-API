const ImageGallery = ({ images }) => {
  return (
    // Below line will apply the contains-images class if images are being displayed
    <div
      className={`image-gallery ${images.length > 0 ? "contains-images" : ""}`}
    > 
      {images.map((img, index) => ( // Mapping over the images array to create an img element for each image
        <img
          key={index}
          src={img}
          alt="Pictures of dogs"
          className="image-styles"
        />
      ))}
    </div>
  );
};

export default ImageGallery;
