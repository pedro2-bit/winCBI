import { Route } from "@angular/router";
import { EstimationComponent } from "./estimation.component";
import { LotsEstimationComponent } from "./lots-estimation/lots-estimation.component";
import { TigesComponent } from "./tiges/tiges.component";
import { ObstaclesComponent } from "./obstacles/obstacles.component";
import { VenteComponent } from "./vente/vente.component";
import { SuivieUneVenteComponent } from "./suivie-une-vente/suivie-une-vente.component";
import { ExportCoordonnesComponent } from "./export-coordonnes/export-coordonnes.component";

export const ESTIMATION_ROUTES: Route[] = [
    {
        path: 'lots-estimation',
        // component: LotsEstimationComponent
        loadChildren: () => import('./lots-estimation/lots-estimation.routes').then(m => m.LOTS_ESTIMATION_ROUTES)
    },
    {
        path: 'tiges',
        component: TigesComponent
    },
    {
        path: "obstacles",
        component: ObstaclesComponent
    },
    {
        path: "vente",
        component: VenteComponent
    },
    {
        path: "suivie-vente",
        component: SuivieUneVenteComponent
    },
    {
        path: "export-coordonne",
        component: ExportCoordonnesComponent
    }
];