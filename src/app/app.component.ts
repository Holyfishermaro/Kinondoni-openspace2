import { Component, PLATFORM_ID, Inject, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.scss'] // <-- should be styleUrls (array), not styleUrl
})
export class AppComponent implements AfterViewInit {
  title = 'test';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      if ((window as any).google && (window as any).google.translate) {
        (window as any).googleTranslateElementInit();
      } else {
        const interval = setInterval(() => {
          if ((window as any).google && (window as any).google.translate) {
            (window as any).googleTranslateElementInit();
            clearInterval(interval);
          }
        }, 500);
      }
    }
  }
}




// import { Component, PLATFORM_ID, Inject, OnInit, } from '@angular/core';
// import { Router, NavigationEnd } from '@angular/router';
// import { filter } from 'rxjs/operators';
// import { isPlatformBrowser } from '@angular/common';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   standalone: false,
//   styleUrl: './app.component.scss'
// })
// export class AppComponent {
//   title = 'test';

//   constructor(
//     private router: Router,
//     @Inject(PLATFORM_ID) private platformId: Object
//   ) {}
  
//   ngAfterViewInit(): void {
//     // Check if the Google Translate function exists
//     if ((window as any).google && (window as any).google.translate) {
//       // Re-initialize the widget
//       (window as any).googleTranslateElementInit();
//     } else {
//       // If the script hasn't loaded yet, wait a bit
//       const interval = setInterval(() => {
//         if ((window as any).google && (window as any).google.translate) {
//           (window as any).googleTranslateElementInit();
//           clearInterval(interval);
//         }
//       }, 500);
//     }
//   }

// }
