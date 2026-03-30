import { aradoModule } from "./arado";
import { disqueraModule } from "./disquera";
import { siembraModule } from "./siembra";
import { riegoModule } from "./riego";
import { fitosanitarioModule } from "./fitosanitario";

export const modules = {
  [aradoModule.slug]: aradoModule,
  [disqueraModule.slug]: disqueraModule,
  [siembraModule.slug]: siembraModule,
  [riegoModule.slug]: riegoModule,
  [fitosanitarioModule.slug]: fitosanitarioModule,
};

export const moduleRoutes = {
  teoria: (slug) => `/teoria/${slug}`,
  panel: (slug) => `/panel/${slug}`,
  simulacion: (slug) => `/simulacion/${slug}`,
  feedback: (slug) => `/resultado/${slug}`,
};
