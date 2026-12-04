'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { githubProjects, ProjectCategory } from '@/data/projects';
import { languages } from '@/data';
import { svgFillWhite } from '@/lib/svg-utils';
import Image from 'next/image';
import { ExternalLink, User, Users } from 'lucide-react';
import { Icons } from './icons';
import { TechBadge } from './tech-badge';

import {
  Section,
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from './section';

type ProjectCategoryTab = 'all' | ProjectCategory;

type ProjectCardProps = {
  project: {
    id: string;
    title: string;
    description: string;
    categories: string[];
    technologies: (keyof typeof languages)[];
    imageUrl?: string;
    githubLinks?: { label: string; url: string }[];
    liveUrl?: string;
    projectType: 'individual' | 'group';
  };
};

function ProjectImage({
  title,
  imageUrl,
  technologies,
}: {
  title: ProjectCardProps['project']['title'];
  imageUrl: ProjectCardProps['project']['imageUrl'];
  technologies: ProjectCardProps['project']['technologies'];
}) {
  if (!imageUrl) {
    return (
      <div
        aria-hidden="true"
        className="bg-primary/5 border-border/50 flex h-36 w-full items-center justify-center gap-3 border-b px-4"
      >
        {technologies.slice(0, 3).map((tech) => {
          const TechIcon = Icons[tech];
          return (
            <div
              key={tech}
              className="bg-card/80 border-border/60 rounded-lg border p-2.5 shadow-xs"
            >
              <TechIcon className="size-6" />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative h-36 w-full">
      <Image
        src={imageUrl}
        alt={title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}

function ProjectTypeBadge({
  projectType,
}: {
  projectType: ProjectCardProps['project']['projectType'];
}) {
  const isGroup = projectType === 'group';

  return (
    <Badge
      variant="outline"
      className="bg-muted/50 text-muted-foreground w-fit font-medium"
    >
      {isGroup ? <Users aria-hidden="true" /> : <User aria-hidden="true" />}
      {isGroup ? 'Em Grupo' : 'Individual'}
    </Badge>
  );
}

function ProjectTechList({
  technologies,
}: {
  technologies: ProjectCardProps['project']['technologies'];
}) {
  return (
    <div className="flex flex-wrap justify-start gap-1.5">
      {technologies.map((tech) => (
        <TechBadge
          key={tech}
          skillId={tech}
          className="text-muted-foreground hover:scale-105"
        />
      ))}
    </div>
  );
}

function ProjectGithubLinks({
  githubLinks,
}: {
  githubLinks: ProjectCardProps['project']['githubLinks'];
}) {
  if (!githubLinks?.length) return <></>;

  return (
    <div className="flex w-full gap-1">
      {githubLinks?.map((link) => (
        <Button
          key={link.url}
          variant="secondary"
          size="sm"
          asChild
          className="flex-1"
        >
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            <Icons.github data-icon="inline-start" className={svgFillWhite} />
            {link.label}
          </a>
        </Button>
      ))}
    </div>
  );
}

function ProjectLiveUrl({
  liveUrl,
}: {
  liveUrl: ProjectCardProps['project']['liveUrl'];
}) {
  if (!liveUrl) return <></>;

  return (
    <Button size="sm" asChild className="flex-1">
      <a href={liveUrl} target="_blank" rel="noopener noreferrer">
        Ver projeto
        <ExternalLink data-icon="inline-end" />
      </a>
    </Button>
  );
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col gap-0 overflow-hidden">
      <ProjectImage
        title={project.title}
        imageUrl={project.imageUrl}
        technologies={project.technologies}
      />

      <CardHeader className="gap-1.5 px-4 pt-4 sm:px-6 sm:pt-6">
        <ProjectTypeBadge projectType={project.projectType} />
        <CardTitle className="text-base sm:text-lg">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 px-4 pt-4 sm:px-6">
        <ProjectTechList technologies={project.technologies} />
      </CardContent>

      <CardFooter className="mt-auto flex w-full flex-wrap gap-2 px-4 pt-4 pb-4 sm:px-6 sm:pb-6">
        <ProjectGithubLinks githubLinks={project.githubLinks} />
        <ProjectLiveUrl liveUrl={project.liveUrl} />
      </CardFooter>
    </Card>
  );
}

function ProjectsCarousel({
  projects,
}: {
  projects: ProjectCardProps['project'][];
}) {
  if (projects.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">
          Nenhum projeto encontrado nesta categoria.
        </p>
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent>
        {projects.map((project) => (
          <CarouselItem
            key={project.id}
            className="basis-full sm:basis-1/2 lg:basis-1/3"
          >
            <ProjectCard project={project} />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-4 flex items-center justify-center gap-3">
        <CarouselPrevious
          className="static translate-y-0"
          aria-label="Projeto anterior"
        />
        <CarouselNext
          className="static translate-y-0"
          aria-label="Próximo projeto"
        />
      </div>
    </Carousel>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<ProjectCategoryTab>('all');

  const filteredProjects =
    activeTab === 'all'
      ? githubProjects
      : githubProjects.filter((project) =>
          project.categories.includes(activeTab),
        );

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Projetos</SectionTitle>
        <SectionDescription>
          Uma seleção de meus projetos recentes
        </SectionDescription>
      </SectionHeader>

      <Tabs
        defaultValue="all"
        className="w-full space-y-2"
        onValueChange={(value) => {
          setActiveTab(value as ProjectCategoryTab);
        }}
      >
        <div className="flex flex-col items-center justify-center gap-x-2 gap-y-1 sm:flex-row">
          <span className="text-muted-foreground font-semibold">
            Filtre por
          </span>
          <TabsList className="h-auto flex-wrap justify-center">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="backend">Back-End</TabsTrigger>
            <TabsTrigger value="frontend">Front-End</TabsTrigger>
            <TabsTrigger value="ai">AI/ML</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={activeTab}>
          <ProjectsCarousel projects={filteredProjects} />
        </TabsContent>
      </Tabs>
    </Section>
  );
}
