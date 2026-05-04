import { Component, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
    selector: 'app-products-wrapper',
    template: `<ng-container #container></ng-container>`
})
export class ProductsWrapperComponent implements OnInit {
    @ViewChild('container', { read: ViewContainerRef, static: true })
    container!: ViewContainerRef;

    constructor(private router: Router) {}

    async ngOnInit() {
        const remote = await loadRemoteModule('products', './Component');
        const compRef = this.container.createComponent(remote.AppComponent);

        (compRef.instance as any).title = 'Valor vindo do shell';
        (compRef.instance as any).navigate?.subscribe((path: string) => {
            this.router.navigate([path]);
        });
    }
}