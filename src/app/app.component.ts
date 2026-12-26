import { Component } from "@angular/core";
import packageJson from "../../package.json";
import { VERSION } from '@angular/core';

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: ["./app.component.scss"],
    standalone: false
})
export class AppComponent {
  title = "here-i-am";
  version: string = packageJson.version;
  angularVersion = VERSION.full;
}
