import Image from "next/image";
import experiencias from '@/assets/experiencias.png'

export function ExperiencesSection() {
  return (
    (<section className="py-16 bg-gray-50">
      <div>
        <h2 className="text-center text-3xl font-bold mb-10">#Experiencias</h2>

        <Image src={experiencias} alt="Experiencias" height={800} className="w-full pointer-events-none" />
      </div>
    </section>)
  );
}

