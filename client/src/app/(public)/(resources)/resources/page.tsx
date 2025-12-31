import { resourceService } from "@/services/resourceService";
import { Card } from "@/components/layout/Card";

// Server Component
export default async function ResourcesPage() {
  const { data: resources } = await resourceService.getAll();

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Resources & Downloads</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Access official documents, reports, and useful links curated by Stenar Trading.
        </p>
      </div>

      {resources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((res) => (
            <Card
              key={res.id}
              variant="resource"
              type={res.type}
              title={res.title}
              description={res.description}
              thumbnail={res.thumbnail}
              href={res.type === 'file' ? res.file_url! : res.link_url!}
              meta={res.file_size || undefined}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No resources available at the moment.</p>
        </div>
      )}
    </div>
  );
}