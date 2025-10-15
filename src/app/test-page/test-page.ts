import {Component, inject, PendingTasks, PLATFORM_ID} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {isPlatformBrowser} from '@angular/common';

@Component({
  selector: 'app-test-page',
  imports: [],
  templateUrl: './test-page.html',
  styleUrl: './test-page.css'
})
export class TestPage {
  constructor(private router: Router, private route: ActivatedRoute, private pendingTasks: PendingTasks) {
    console.log(this.route.snapshot.queryParamMap);
    const filter = this.route.snapshot.queryParamMap.get('filter');
    console.log(filter); // Pepperoni

    if(isPlatformBrowser(inject(PLATFORM_ID))) return;

    this.pendingTasks.run(async () => {
      await this.router.navigate([], {
        queryParams: {filter: 'cheese'},
        queryParamsHandling: 'merge', // remove to replace all query params by provided
        relativeTo: route
      })
    })
  }
}
