import { Component } from '@angular/core';
import { IGX_INPUT_GROUP_DIRECTIVES } from '@infragistics/igniteui-angular/input-group';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  imports: [IGX_INPUT_GROUP_DIRECTIVES],
})
export class Home {}
