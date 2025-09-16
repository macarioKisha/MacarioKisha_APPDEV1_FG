import { Component } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,RouterModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'APPDEV1_FG_EXAM';
  searchText='';

  onSearch(event: Event){
    event.preventDefault();
  }
}
