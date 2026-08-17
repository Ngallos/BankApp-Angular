import { Router } from '@angular/router';
import { AuthserviceService } from 'src/app/authservice.service';
import { UserService } from 'src/app/user.service';
import { Component, inject, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-conti',
  templateUrl: './conti.component.html',
  styleUrls: ['./conti.component.scss']
})
export class ContiComponent implements OnInit{
  router = inject(Router)
  isSelected = false;
  isActive = true;
  isShow = true;
  loading=true;
  authservice= inject(AuthserviceService)

  iban: any
  userService = inject(UserService);
  users: any ;
  operation:any;


  ngOnInit(): void {
    if (!this.authservice.isAuthenticated()) {
      this.router.navigate(['login']);
      return;
    }

    this.userService.getInfoConti().subscribe((res) => {
      this.loading = false;
      this.users = res;
      console.log(this.users);
    });

      this.userService.getInfoOperations().subscribe((res) => {
        this.loading=false;
        console.log(res);
        this.operation=res;
      });
  }
  randomPrice(max: any) {
    return Math.floor(Math.random() * max);
  }

  toggleActive(): void {
    this.isActive = !this.isActive;
  }

  toggleSelected() {
    this.isSelected = !this.isSelected;
  }

  buttonShow() {
    this.isShow = false;
  }

  onShare(e: any) {
    navigator.share({
      title: this.iban,
      url: 'iban'
    }).then((res: any) => {
      console.log(res)
    })
  }

}
