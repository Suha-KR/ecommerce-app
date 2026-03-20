import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserAuthService {

  constructor() { }

  // Accept an array of strings (roles)
  public setRoles(roles: string[]) {
    localStorage.setItem('roles', JSON.stringify(roles));
  }

  public getRoles(): string[] {
    const roles = localStorage.getItem('roles');
    return roles ? JSON.parse(roles) : [];
  }

  public setToken(jwtToken: string) {
    localStorage.setItem("jwtToken", jwtToken);
  }

  public getToken(): string | null {
    return localStorage.getItem('jwtToken');
  }

  public clear() {
    localStorage.clear();
  }

  public isLoggedIn(): boolean {
    return this.getRoles().length > 0 && this.getToken() !== null;
  }

  public isAdmin(){
   const roles:any[]= this.getRoles();
    return roles[0].roleName==='Admin';
  }

  public isUser(){
    const roles:any[]= this.getRoles();
    return roles[0].roleName==='User';
  }
}