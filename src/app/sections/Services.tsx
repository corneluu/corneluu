"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import Section, { Reveal } from "@/app/components/Section";

const CLIENTS = ["inctc", "caelestis"];

/* imageStyle zooms into the part of the screenshot that shows the product. */
const services = [
    {
        id: "sites",
        projectIds: ["inctc", "mrt"],
        image: "/corneluu/images/projects/inctc.png",
        imageStyle: { transform: "scale(1.2)", transformOrigin: "50% 35%" },
    },
    {
        id: "choirs",
        projectIds: ["caelestis", "harmonia-christi"],
        image: "/corneluu/images/projects/caelestis.png",
        imageStyle: { transform: "scale(2.2)", transformOrigin: "49% 14%" },
    },
    {
        id: "menus",
        projectIds: ["mgm-bastion"],
        image: "/corneluu/images/projects/mgm-menu.png",
        imageStyle: undefined,
    },
] as const;

export default function Services() {
    const { t } = useLanguage();

    return (
        <Section id="services" title={t.services.heading} lead={t.services.lead}>
            <ul>
                {services.map((service, index) => {
                    const { title, description } = t.services.items[service.id];
                    return (
                        <li key={service.id}>
                            <Reveal
                                delay={index * 0.05}
                                className="grid gap-6 border-t border-border py-8 sm:grid-cols-[1fr_240px] sm:gap-8 lg:grid-cols-[1fr_280px] lg:gap-10"
                            >
                                <div>
                                    <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
                                        {title}
                                    </h3>
                                    <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
                                        {description}
                                    </p>
                                    <ul aria-label={t.services.examplesLabel} className="mt-5 grid gap-1">
                                        {service.projectIds
                                            .map((id) => projects.find((p) => p.id === id)!)
                                            .map((project) => (
                                                <li
                                                    key={project.id}
                                                    className="flex flex-wrap items-center gap-x-3 gap-y-1"
                                                >
                                                    <a
                                                        href={project.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="link py-2.5 text-[17px] font-medium"
                                                    >
                                                        {t.projects.items[project.id]?.title || project.title}
                                                        <ArrowUpRight className="h-4 w-4 text-faint" />
                                                    </a>
                                                    {CLIENTS.includes(project.id) && (
                                                        <span className="tag text-primary">
                                                            {t.services.clientLabel}
                                                        </span>
                                                    )}
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                                <div className="relative aspect-[16/10] self-start overflow-hidden rounded-lg bg-card">
                                    <Image
                                        src={service.image}
                                        alt=""
                                        fill
                                        loading="lazy"
                                        className="object-cover"
                                        style={service.imageStyle}
                                        sizes="(max-width: 640px) 100vw, 280px"
                                    />
                                    <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
                                </div>
                            </Reveal>
                        </li>
                    );
                })}
            </ul>
            <Reveal className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
                <p className="text-[15px] text-foreground">{t.services.price}</p>
                <a href="#contact" className="btn-primary min-h-11">
                    {t.services.cta}
                </a>
            </Reveal>
        </Section>
    );
}
