import { Component, computed, inject} from '@angular/core';
import { NavBar } from '../../components/nav-bar/nav-bar';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { RouteData } from '../../interfaces/route-data.interfas';


@Component({
  selector: 'app-layout-page',
  imports: [NavBar, RouterOutlet],
  templateUrl: './layout-page.html',
  styleUrl: './layout-page.css',
})
export class LayoutPage {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private routeDataSignal = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let currentRoute = this.route;

        while (currentRoute.firstChild) {
          currentRoute = currentRoute.firstChild;
        }

        return currentRoute.snapshot.data;
      })
    )
  );

  title = computed(() => {
    const data = this.routeDataSignal() as RouteData | undefined;
    return data?.title ?? 'SophyFarm';
  });

}
