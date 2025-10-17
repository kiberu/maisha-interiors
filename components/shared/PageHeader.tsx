import { Container } from "./Container";
import { Breadcrumb, BreadcrumbItem } from "./Breadcrumb";

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({ title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <Container>
        {breadcrumbs && <Breadcrumb items={breadcrumbs} className="mb-6" />}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
          {title}
        </h1>
        {description && (
          <p className="text-lg text-muted-foreground max-w-2xl">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}


