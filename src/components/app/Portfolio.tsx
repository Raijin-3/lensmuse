"use client";

import Image from 'next/image';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

type PortfolioItem = {
  src: string;
  alt: string;
  hint: string;
  width: number;
  height: number;
};

const portfolio = {
  weddings: [
    { src: 'https://picsum.photos/600/800?random=1', alt: 'A bride and groom sharing a tender moment.', hint: 'wedding couple', width: 600, height: 800 },
    { src: 'https://picsum.photos/800/600?random=2', alt: 'A beautiful wedding ceremony setup on a beach.', hint: 'wedding venue', width: 800, height: 600 },
    { src: 'https://picsum.photos/600/800?random=3', alt: 'A close-up of wedding rings on a bouquet.', hint: 'wedding details', width: 600, height: 800 },
    { src: 'https://picsum.photos/600/800?random=4', alt: 'A joyful couple dancing at their reception.', hint: 'wedding dance', width: 600, height: 800 },
    { src: 'https://picsum.photos/800/600?random=5', alt: 'Guests celebrating at a wedding.', hint: 'wedding party', width: 800, height: 600 },
    { src: 'https://picsum.photos/600/800?random=6', alt: 'A stunning bride in her wedding dress.', hint: 'bride portrait', width: 600, height: 800 },
  ],
  portraits: [
    { src: 'https://picsum.photos/600/800?random=7', alt: 'A professional headshot of a woman against a dark background.', hint: 'professional headshot', width: 600, height: 800 },
    { src: 'https://picsum.photos/600/800?random=8', alt: 'A creative portrait of a man with dramatic lighting.', hint: 'dramatic portrait', width: 600, height: 800 },
    { src: 'https://picsum.photos/800/600?random=9', alt: 'A family portrait in a park.', hint: 'family photo', width: 800, height: 600 },
    { src: 'https://picsum.photos/600/800?random=10', alt: 'A black and white portrait of an elderly person.', hint: 'monochrome portrait', width: 600, height: 800 },
    { src: 'https://picsum.photos/600/800?random=11', alt: 'A candid portrait of a child laughing.', hint: 'child portrait', width: 600, height: 800 },
    { src: 'https://picsum.photos/800/600?random=12', alt: 'An artist posing in their studio.', hint: 'creative portrait', width: 800, height: 600 },
  ],
  events: [
    { src: 'https://picsum.photos/800/600?random=13', alt: 'A speaker on stage at a corporate conference.', hint: 'corporate event', width: 800, height: 600 },
    { src: 'https://picsum.photos/800/600?random=14', alt: 'People networking at a business event.', hint: 'business networking', width: 800, height: 600 },
    { src: 'https://picsum.photos/800/600?random=15', alt: 'A lively concert with a crowd.', hint: 'music concert', width: 800, height: 600 },
    { src: 'https://picsum.photos/800/600?random=16', alt: 'A birthday party with decorations and cake.', hint: 'birthday party', width: 800, height: 600 },
    { src: 'https://picsum.photos/800/600?random=17', alt: 'Guests enjoying a formal gala dinner.', hint: 'gala dinner', width: 800, height: 600 },
    { src: 'https://picsum.photos/800/600?random=18', alt: 'A product launch event with displays.', hint: 'product launch', width: 800, height: 600 },
  ],
  videos: [
    { src: 'https://picsum.photos/800/450?random=25', alt: 'A cinematic shot of a drone flying over a mountain range.', hint: 'drone video', width: 800, height: 450 },
    { src: 'https://picsum.photos/800/450?random=26', alt: 'A promotional video for a new tech product.', hint: 'product video', width: 800, height: 450 },
    { src: 'https://picsum.photos/800/450?random=27', alt: 'A time-lapse of a city skyline from day to night.', hint: 'timelapse video', width: 800, height: 450 },
    { src: 'https://picsum.photos/800/450?random=28', alt: 'An interview with a company CEO.', hint: 'interview video', width: 800, height: 450 },
    { src: 'https://picsum.photos/800/450?random=29', alt: 'A short film with a dramatic narrative.', hint: 'short film', width: 800, height: 450 },
    { src: 'https://picsum.photos/800/450?random=30', alt: 'A music video with energetic dancers.', hint: 'music video', width: 800, height: 450 },
  ]
};

const GalleryGrid = ({ images, onImageClick }: { images: PortfolioItem[]; onImageClick: (image: PortfolioItem) => void; }) => (
  <div className="columns-2 md:columns-3 gap-4">
    {images.map((image, index) => (
      <div key={index} className="mb-4 break-inside-avoid" onClick={() => onImageClick(image)}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          data-ai-hint={image.hint}
        />
      </div>
    ))}
  </div>
);

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  return (
    <section id="portfolio" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-headline">Our Work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We specialize in capturing the essence of every moment. Browse through our collections to see the stories we've told.
          </p>
        </div>
        <Tabs defaultValue="weddings" className="w-full">
          <TabsList className="grid w-full grid-cols-4 max-w-lg mx-auto mb-8">
            <TabsTrigger value="weddings">Weddings</TabsTrigger>
            <TabsTrigger value="portraits">Portraits</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
          </TabsList>
          <TabsContent value="weddings">
            <GalleryGrid images={portfolio.weddings} onImageClick={setSelectedImage} />
          </TabsContent>
          <TabsContent value="portraits">
            <GalleryGrid images={portfolio.portraits} onImageClick={setSelectedImage} />
          </TabsContent>
          <TabsContent value="events">
            <GalleryGrid images={portfolio.events} onImageClick={setSelectedImage} />
          </TabsContent>
          <TabsContent value="videos">
            <GalleryGrid images={portfolio.videos} onImageClick={setSelectedImage} />
          </TabsContent>
        </Tabs>
      </div>
      <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0 bg-transparent shadow-2xl">
            {selectedImage && (
              <>
                <DialogTitle className="sr-only">{selectedImage.alt}</DialogTitle>
                <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={selectedImage.width}
                    height={selectedImage.height}
                    className="rounded-lg object-contain w-full h-auto"
                />
              </>
            )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
