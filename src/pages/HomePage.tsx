import React from 'react';
import { HeroVideo } from '../components/Home/HeroVideo';
import { ProductCard } from '../components/Home/ProductCard';

const HomePage: React.FC = () => {
  const videoUrl = 'https://optiedge-public-cdn-dev.nyc3.cdn.digitaloceanspaces.com/templates-assets/optiedge-product-showcases-1-template/car-1.mp4';

  return (
    <div className="relative w-full h-screen bg-black">
      <HeroVideo videoUrl={videoUrl} />
      <ProductCard />
    </div>
  );
};

export default HomePage;