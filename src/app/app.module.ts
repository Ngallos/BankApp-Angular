import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import { LOCALE_ID, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BottomBarComponent } from './components/bottom-bar/bottom-bar.component';
import { CaruselComponent } from './components/carusel/carusel.component';
import { CarteComponent } from './components/carte/carte.component';
import { MovimentiComponent } from './components/movimenti/movimenti.component';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { TuttiIMovimentiComponent } from './components/tutti-imovimenti/tutti-imovimenti.component';
import { PipePipe } from './pipe.pipe';
import { CartePage } from './pages/carte/carte.component';
import { ChatComponent } from './pages/chat/chat.component';
import { ContiComponent } from './pages/conti/conti.component';
import { LoginComponent } from './pages/login/login.component';
import { LogoutPage } from './pages/logout-page/logout-page.component';
import { OperationComponent } from './pages/operation/operation.component';
import { OtherComponent } from './pages/other/other.component';
import { ViewAllPage } from './pages/view-all/view-all.component';

registerLocaleData(localeIt);

@NgModule({
  declarations: [
    AppComponent,
    MovimentiComponent,
    BottomBarComponent,
    CarteComponent,
    ContiComponent,
    CartePage,
    PipePipe,
    ViewAllPage,
    TuttiIMovimentiComponent,
    OperationComponent,
    ChatComponent,
    OtherComponent,
    LoginComponent,
    SpinnerComponent,
    LogoutPage,
    CaruselComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [{
    provide: LOCALE_ID,
    useValue: 'it-IT' // 'de-DE' for Germany, 'fr-FR' for France ...
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
