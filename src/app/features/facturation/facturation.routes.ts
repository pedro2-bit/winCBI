import { Route } from "@angular/router";
import { ClientsComponent } from "./clients/clients.component";
import { FournisseursComponent } from "./fournisseurs/fournisseurs.component";
import { TypeProduitsComponent } from "./type-produits/type-produits.component";
import { FacturesComponent } from "./factures/factures.component";
import { RecapitulatifFacturesComponent } from "./recapitulatif-factures/recapitulatif-factures.component";

export const FACTURATION_ROUTES: Route[] = [

    {
        path: "clients",
        component: ClientsComponent
    },
    {
        path: "fournisseurs",
        component: FournisseursComponent
    },
    {
        path: "Type-Prduits",
        component: TypeProduitsComponent
    },
    {
        path: "Factures",
        component: FacturesComponent
    },
    {
        path: "Recapitulatif-factures",
        component: RecapitulatifFacturesComponent
    }
];