import './ImageGallery.css';

const ImageGallery = ({ images }) => {
    return (
        <div className="image-gallery">
            {images.map((image, index) => (
                <div key={index} className="gallery-item">
                    <img src={image.src} alt={image.title} className="gallery-image" />
                    <div className="gallery-overlay">
                        <span>{image.title}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ImageGallery;
