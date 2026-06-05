export type Service = {
  number: string;
  title: string;
  image: string;
  href: string;
  width: number;
  height: number;
};

export type SidebarService = {
  label: string;
  href: string;
};

export const sidebarServices: SidebarService[] = [
  { label: "Roof Repair",            href: "/roof-repair/" },
  { label: "Full Roof Replacement",  href: "/roof-replacement/" },
  { label: "Flat Roof Services",     href: "/flat-roof-services/" },
  { label: "Specialty Roofing",      href: "/specialty-roofing/" },
  { label: "Gutters & Maintenance",  href: "/gutters-maintenance/" },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Roof Repair",
    image: "/images/roofer-installing-shingles-aerial-view.jpg",
    href: "/roof-repair/",
    width: 535,
    height: 643,
  },
  {
    number: "02",
    title: "Full Roof Replacement",
    image: "/images/roofing-crew-aerial-safety-harness-installation.jpg",
    href: "/roof-replacement/",
    width: 535,
    height: 643,
  },
  {
    number: "03",
    title: "Flat Roof Services",
    image: "/images/worker-pressure-washing-roof-tiles.jpg",
    href: "/flat-roof-services/",
    width: 535,
    height: 643,
  },
  {
    number: "04",
    title: "Gutters & Maintenance",
    image: "/images/worker-cleaning-gutters-autumn-leaves.jpg",
    href: "/gutters-maintenance/",
    width: 535,
    height: 643,
  },
];
