function PropertyGallery({ images }) {
  return (
    <div className="property-gallery">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Property view ${index + 1}`}
        />
      ))}
    </div>
  );
}

export default PropertyGallery;