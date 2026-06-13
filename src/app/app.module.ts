import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    AppComponent   // ← import standalone components, don't declare them
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}