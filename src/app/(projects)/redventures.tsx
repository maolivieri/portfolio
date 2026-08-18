import { Button } from "@/components/button";
import { PROJECT_MEDIA_SIZES, ProjectCard } from "@/components/project-card";
import { TechPill } from "@/components/tech-pill";
import { GithubIcon } from "@/icons/github";
import { LinkIcon } from "@/icons/link";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function RedVenturesProject() {
  const t = useTranslations("projects");
  const tm = useTranslations("media");
  const title = t("redventures.title");

  return (
    <ProjectCard
      title={title}
      description={t("redventures.description")}
      media={
        <Image
          src="/projects/frontier.png"
          alt={tm("screenshotOf", { title })}
          sizes={PROJECT_MEDIA_SIZES}
          fill
        />
      }
      techs={
        <>
          <TechPill tech="NextJS" />
          <TechPill tech="NodeJs" />
        </>
      }
      links={
        <>
          <Button href="https://frontier.com/">
            <LinkIcon />
            View website
          </Button>
          <Button disabled>
            <GithubIcon />
            Private code
          </Button>
        </>
      }
    />
  );
}
