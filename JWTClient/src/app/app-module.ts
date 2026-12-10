import { NgModule, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { Home } from './home/home';
import { ProductDetails } from './product-details/product-details';
import { ProductTable } from './product-table/product-table';
import { Products } from './products/products';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth-interceptor';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { Errors } from './shared/errors/errors';
import { Activity } from './shared/activity/activity';
import { ErrorModal } from './shared/error-modal/error-modal';
import { errorInterceptor } from './interceptors/error-interceptor';
import { AuthService } from './services/auth-service';
import { inject } from '@angular/core';

@NgModule({
  declarations: [
    App,
    Home,
    ProductDetails,
    ProductTable,
    Products,
    Login,
    Signup,
    Errors,
    Activity,
    ErrorModal
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    // interceptors-go-here
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    provideAppInitializer(() => inject(AuthService).autoAuthUser()),
  ],
  bootstrap: [App]
})
export class AppModule { }
