import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { ArrowRight } from 'lucide-react';
import type { InstallationPhoto } from '@/data/installations';
import { buildImageGallerySchema } from '@/lib/seo';

export interface GallerySection {
  id: string;
  title: string;
  description: string;
  projectSlug?: string;
  photos: InstallationPhoto[];
}

interface InstallationGalleryProps {
  sections: GallerySection[];
  intro: { title: string; description: string };
  schema: { name: string; description: string; path: string };
  priorityFirst?: boolean;
}

export default function InstallationGallery({
  sections,
  intro,
  schema,
  priorityFirst = false,
}: InstallationGalleryProps) {
  const photos = sections.flatMap((section) => section.photos);
  const seen = new Set<string>();
  const unique = photos.filter((photo) => {
    if (seen.has(photo.src)) return false;
    seen.add(photo.src);
    return true;
  });

  let rendered = 0;

  return (
    <section className="py-16 sm:py-20" aria-labelledby={`${schema.path}-gallery-title`}>
      <Script
        id={`image-gallery-${schema.path.replace(/\W+/g, '-')}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildImageGallerySchema({
              name: schema.name,
              description: schema.description,
              path: schema.path,
              images: unique,
            }),
          ),
        }}
      />
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2
            id={`${schema.path}-gallery-title`}
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
          >
            {intro.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            {intro.description}
          </p>
        </div>

        <div className="space-y-14">
          {sections.map((section) => (
            <div key={section.id}>
              <div className="max-w-3xl mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{section.title}</h3>
                <p className="text-gray-700 leading-relaxed">{section.description}</p>
                {section.projectSlug && (
                  <Link
                    href={`/projects/${section.projectSlug}`}
                    className="inline-flex items-center mt-3 text-orange-700 hover:text-orange-800 font-semibold"
                  >
                    View installation notes
                    <ArrowRight className="w-4 h-4 ml-1" aria-hidden />
                  </Link>
                )}
              </div>
              <ul
                className={
                  section.photos.length === 1
                    ? 'grid grid-cols-1 gap-6 max-w-xl list-none p-0 m-0'
                    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0'
                }
              >
                {section.photos.map((photo) => {
                  const isFirst = priorityFirst && rendered === 0;
                  rendered += 1;
                  return (
                    <li key={photo.id}>
                      <figure>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes={
                              section.photos.length === 1
                                ? '(max-width: 640px) 100vw, 576px'
                                : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                            }
                            className="object-cover"
                            {...(isFirst ? { priority: true } : { loading: 'lazy' as const })}
                          />
                        </div>
                        <figcaption className="mt-2 text-sm text-gray-600 leading-snug">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
