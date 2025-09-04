import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Working with LensMuse was an absolute dream. They captured our wedding day more beautifully than we could have ever imagined. Every photo is a work of art.",
    name: "Emily & James",
    service: "Wedding Photography"
  },
  {
    quote: "The professionalism and creativity of the team are unmatched. They made me feel so comfortable during my portrait session, and the results were stunning.",
    name: "Jessica Miller",
    service: "Portrait Session"
  },
  {
    quote: "LensMuse perfectly captured the energy and excitement of our corporate event. The photos are fantastic and have been invaluable for our marketing.",
    name: "David Lee, CEO of Innovate Inc.",
    service: "Corporate Event"
  },
  {
    quote: "From start to finish, the experience was seamless. The team understood our vision and executed it flawlessly. Highly recommend!",
    name: "Sarah Chen",
    service: "Family Portraits"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-headline">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We're honored to have worked with so many wonderful clients. Here's what they have to say about their experience with LensMuse.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="h-full">
                    <CardContent className="flex flex-col justify-between items-center text-center p-8 h-full">
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                           <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-6 flex-grow">"{testimonial.quote}"</p>
                      <div>
                        <h3 className="font-headline text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-primary font-semibold">{testimonial.service}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
