import { Route } from "@angular/router";
import { TypesObstaclesComponent } from "./types-obstacles/types-obstacles.component";
import { FamilleQualiteComponent } from "./famille-qualite/famille-qualite.component";
import { TarifSpecifiqueComponent } from "./tarif-specifique/tarif-specifique.component";
import { TarifCubageComponent } from "./tarif-cubage/tarif-cubage.component";
import { HauteurMoyenneComponent } from "./hauteur-moyenne/hauteur-moyenne.component";
import { EstimationPrixComponent } from "./estimation-prix/estimation-prix.component";
import { PourcentageRabaisComponent } from "./pourcentage-rabais/pourcentage-rabais.component";
import { ClasseDiametreComponent } from "./classe-diametre/classe-diametre.component";
import { ClasseCirconferenceComponent } from "./classe-circonference/classe-circonference.component";
import { ParametresComponent } from "./parametres/parametres.component";

export const OPTIONS_ROUTES: Route[] = [

    {
        path: "Types-Obstacles",
        component: TypesObstaclesComponent
    },
    {
        path: "Famille-Qualite",
        component: FamilleQualiteComponent
    },
    {
        path: "Tarif-Specifique",
        component: TarifSpecifiqueComponent
    },
    {
        path: "Tarif-Cubage",
        component: TarifCubageComponent
    },
    {
        path: "Hauteur-Moyenne",
        component: HauteurMoyenneComponent
    },
    {
        path: "Estimation-De-Prix",
        component: EstimationPrixComponent
    },
    {
        path: "Pourcentage-Rabais",
        component: PourcentageRabaisComponent
    },
    {
        path: "Classe-Diametre",
        component: ClasseDiametreComponent
    },
    {
        path:"Classe-Circonference",
        component: ClasseCirconferenceComponent
    },
    {
        path: "Parametre",
        component: ParametresComponent
    }
];