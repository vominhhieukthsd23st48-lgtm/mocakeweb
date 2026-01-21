import React, { useState, useEffect } from 'react';
import { Carousel, Row, Col } from 'react-bootstrap';
import './AdvertisementCarousel.css';

const AdvertisementCarousel = () => {
  const [adImages, setAdImages] = useState([]);

  useEffect(() => {
    // Load advertisement images from public folder
    // Added more placeholders to demonstrate multiple slides
    const imageNames = [
      'ad1.jpg', 'ad2.jpg', 'ad3.jpg',
      'ad4.jpg', 'ad5.jpg', 'ad6.jpg',
      'ad7.jpg', 'ad8.jpg', 'ad9.jpg'
    ];
    const loadedImages = [];

    imageNames.forEach((imageName, index) => {
      const img = new Image();
      const imagePath = `/images/ads/${imageName}`;
      img.src = imagePath;
      img.onload = () => {
        loadedImages.push({
          id: index + 1,
          src: img.src,
          alt: `Quảng cáo ${index + 1}`
        });
        // Update state when all images are checked
        if (loadedImages.length === imageNames.length || loadedImages.length > 0) {
          // Sort by ID to maintain order
          const sortedImages = [...loadedImages].sort((a, b) => a.id - b.id);
          setAdImages(sortedImages);
        }
      };
      img.onerror = () => {
        // Skip if image doesn't exist
        console.log(`Advertisement image not found: ${imagePath}`);
      };
    });

    // If no images loaded after timeout, populate with placeholders for demo
    setTimeout(() => {
      if (loadedImages.length === 0) {
        // Create dummy images for styling demonstration if real files are missing
        const placeholders = Array.from({ length: 6 }).map((_, i) => ({
          id: i + 1,
          src: `https://via.placeholder.com/400x250?text=Quang+Cao+${i + 1}`,
          alt: `Quảng cáo mẫu ${i + 1}`
        }));
        setAdImages(placeholders);
      }
    }, 1000);
  }, []);

  // Helper to chunk array
  const chunkArray = (arr, size) => {
    const chunked = [];
    for (let i = 0; i < arr.length; i += size) {
      chunked.push(arr.slice(i, i + size));
    }
    return chunked;
  };

  if (adImages.length === 0) {
    return null;
  }

  const imageChunks = chunkArray(adImages, 3);

  return (
    <div className="ad-carousel-container">
      <Carousel fade interval={3000} pause="hover" className="ad-carousel" indicators={true}>
        {imageChunks.map((chunk, index) => (
          <Carousel.Item key={index}>
            <Row className="g-3">
              {chunk.map((ad) => (
                <Col md={4} key={ad.id}>
                  <div className="ad-image-wrapper">
                    <img
                      className="d-block w-100 ad-image"
                      src={ad.src || 'https://via.placeholder.com/400x250?text=No+Image'}
                      alt={ad.alt}
                    />
                  </div>
                </Col>
              ))}
              {/* Fill empty slots if last chunk has less than 3 images */}
              {[...Array(3 - chunk.length)].map((_, i) => (
                <Col md={4} key={`empty-${i}`} className="d-none d-md-block">
                  <div className="ad-image-wrapper empty-slot"></div>
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default AdvertisementCarousel;

