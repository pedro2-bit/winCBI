import { Route } from "@angular/router";
import { LotsEstimationComponent } from "./lots-estimation.component";
import { AddLotsEstimationComponent } from "./add-lots-estimation/add-lots-estimation.component";

export const LOTS_ESTIMATION_ROUTES: Route[] = [
    {
        path: '',
        component: LotsEstimationComponent
    },
    {
        path: 'add-lots-estimation',
        component: AddLotsEstimationComponent
    }
]