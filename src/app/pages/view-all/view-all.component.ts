import { MovimentiComponent } from './../../components/movimenti/movimenti.component';
import { inject } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user.service';

@Component({
  selector: 'page-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
export class ViewAllPage implements OnInit{
  movimenti = inject(UserService)
  operation:any;

  ngOnInit(): void {
    this.movimenti.getInfoOperations().subscribe((res) => {
      console.log(res);
      this.operation=res;
    });
  }


}
