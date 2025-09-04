import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const teamMembers = [
  {
    name: 'Olivia Chen',
    role: 'Lead Photographer',
    image: 'https://picsum.photos/400/400?random=21',
    hint: 'professional headshot'
  },
  {
    name: 'Benjamin Carter',
    role: 'Creative Director',
    image: 'https://picsum.photos/400/400?random=22',
    hint: 'professional headshot'
  },
  {
    name: 'Sophia Rodriguez',
    role: 'Studio Manager',
    image: 'https://picsum.photos/400/400?random=23',
    hint: 'professional headshot'
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-headline">The LensMuse Story</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Founded on the principle that every picture tells a story, LensMuse is more than just a photo studio—it's a creative space dedicated to the art of visual storytelling. Our approach combines technical precision with a deep understanding of emotion and narrative, ensuring every shot is not just seen, but felt.
            </p>
            <p className="mt-4 text-muted-foreground">
              We believe in collaboration, working closely with our clients to bring their unique visions to life. From the initial concept to the final print, our passion is in crafting beautiful, authentic, and evocative imagery that stands the test of time.
            </p>
          </div>
          <div className="w-full">
            <Image 
              src="https://picsum.photos/800/600?random=20" 
              width={800} 
              height={600}
              alt="The interior of the LensMuse photo studio" 
              className="rounded-lg shadow-xl"
              data-ai-hint="photo studio interior" 
            />
          </div>
        </div>

        <div className="mt-20 md:mt-32 text-center">
          <h3 className="text-3xl md:text-4xl font-headline">Meet the Team</h3>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">The creative minds behind the magic.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {teamMembers.map((member) => (
              <Card key={member.name} className="overflow-hidden border-none shadow-none bg-transparent">
                <CardContent className="p-0 text-center">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    width={400}
                    height={400}
                    className="w-full h-auto object-cover rounded-lg aspect-square mb-4 shadow-lg"
                    data-ai-hint={member.hint}
                  />
                  <h4 className="text-xl font-headline">{member.name}</h4>
                  <p className="text-primary font-semibold">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
