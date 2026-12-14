import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(public ngFireAuth: AngularFireAuth, private firestore: AngularFirestore, private router: Router) { }

  async criarConta(email: string, senha: string, nomecompleto: string) {
    try {
      const userCredential = await this.ngFireAuth.createUserWithEmailAndPassword(email, senha);
      const user = userCredential.user;

      if (nomecompleto) {
        await user?.updateProfile({
          displayName: nomecompleto
        });
      }

      return userCredential;
    } catch (error) {
      throw error;
    }
  }
  
  async getUserInfo() {
    const user = await this.ngFireAuth.currentUser;
    return user;
  }
  
  async hasAccessToRedacao(userId: string): Promise<boolean> {
    try {
      // Verifique se o usuário comprou o acesso à 'redacao' no Firebase.
      const recompensaRef = this.firestore.collection('recompensas').doc(`${userId}_redacao`);
      const recompensaDoc = await recompensaRef.get().toPromise();

      // Se o documento existir, o usuário tem acesso à 'redacao'.
      return recompensaDoc.exists;
    } catch (error) {
      console.error('Erro ao verificar acesso à redacao:', error);
      return false;
    }
  }

  navigateToRedacao() {
    this.router.navigate(['redacao']); // Navegue para a tela 'redacao'
  }

  async logarConta(email:string,senha:string){
    return await this.ngFireAuth.signInWithEmailAndPassword(email,senha)
  }

  async resetSenha(email:string){
    return await this.ngFireAuth.sendPasswordResetEmail(email)
  }

  async sairConta(){
    return await this.ngFireAuth.signOut()
  }
  
  /** Espera o Firebase restaurar a sessão antes de responder (evita "deslogado" ao recarregar a página). */
  async sessaoUsuario() {
    return firstValueFrom(this.ngFireAuth.authState);
  }
}
