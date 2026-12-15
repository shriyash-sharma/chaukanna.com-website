import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import InstallationGallery from '@/components/InstallationGallery';
import CTAButtons from '@/components/CTAButtons';
import { INSTALLATION_SECTIONS, OG_IMAGES } from '@/data/installations';

export const metadata: Metadata = buildMetadata({
  title: 'CCTV, Warehouse & Fire Alarm Installation Projects in Pune',
  description:
    'Photo gallery of specialty café CCTV, logistics warehouse cameras, structured PoE racks, NVR command centers and addressable fire alarm panels installed by Chaukanna in Pune.',
  path: '/projects',
  keywords:
    'CCTV installation projects Pune, hospitality CCTV, warehouse CCTV system, PoE rack cabling, NVR monitoring, addressable fire alarm panel',
  image: OG_IMAGES.warehouse.src,
  imageAlt: OG_IMAGES.warehouse.alt,
  imageWidth: OG_IMAGES.warehouse.width,
  imageHeight: OG_IMAGES.warehouse.height,
});

export default function ProjectsPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <Breadcrumbs items={[{ name: 'Projects', path: '/projects' }]} />

      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              CCTV and fire-safety projects across Pune
            </h1>
            <p className="text-base sm:text-lg text-gray-700">
              Photographed CCTV and life-safety work for specialty cafés, commercial storefronts, logistics warehouses, structured network racks, and addressable fire alarm systems — labelled by industry, not by customer. Earlier written notes for homes, shops, and offices are listed below.
            </p>
            <div className="mt-6">
              <CTAButtons source="projects_index_hero" variant="compact" />
              <p className="text-xs text-gray-500 mt-2">
                Or{' '}
                <Link href="/book-site-survey" className="underline text-orange-700 font-medium">
                  book a free site survey
                </Link>{' '}
                for your property.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InstallationGallery
        intro={{
          title: 'Installation photography',
          description:
            'Fourteen photos from commercial hospitality, fulfillment warehouses, PoE and NVR racks, and fire-alarm commissioning. Each frame is cropped to 4:3 and described by what was installed.',
        }}
        sections={INSTALLATION_SECTIONS}
        schema={{
          name: 'Chaukanna CCTV and fire-safety installation gallery',
          description:
            'Commercial hospitality CCTV, warehouse surveillance, structured PoE network racks, NVR command centers, and an addressable fire alarm panel.',
          path: '/projects',
        }}
        priorityFirst
      />

      <div className="container mx-auto px-4 pb-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Project notes</h2>
        <p className="text-gray-600 mb-2">
          Filter by service or by the Pune neighbourhood named in the written notes.
        </p>
      </div>
      <div className="container mx-auto px-4 pb-10">
        <ProjectsExplorer />
      </div>
    </div>
  );
}
