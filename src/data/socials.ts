export interface Social {
  label: string;
  value: string;
  href: string;
  external: boolean;
  ariaLabel?: string;
}

const email: Social = {
  label: "email",
  value: "abdullasajad01@gmail.com",
  href: "mailto:abdullasajad01@gmail.com",
  external: false,
};

const github: Social = {
  label: "github",
  value: "@sajadxdp0",
  href: "https://github.com/sajadxdp0",
  external: true,
};

const x: Social = {
  label: "x.com",
  value: "@sajadxdp",
  href: "https://x.com/sajadxdp",
  external: true,
  ariaLabel: "X profile @sajadxdp",
};

/** Contact page order: email, github, x. */
export const socials: Social[] = [email, github, x];

/** Home page elsewhere order: email, x.com, github. */
export const elsewhereLinks: Social[] = [email, x, github];
