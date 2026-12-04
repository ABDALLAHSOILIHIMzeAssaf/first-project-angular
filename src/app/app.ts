import { Component, signal, inject } from '@angular/core'; // (1) Ajout de l'import d'inject
import { IpService } from './service/ip-service'; // (2) Import de notre service
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  protected readonly title = signal('Hello World !');
  private readonly ipService = inject(IpService);
  protected readonly ipAddress = signal('IP inconnue'); // (3) Ajout de l'attribut ipAddress

  getIp() {
    // (4) Méthode de récupération de l'IP
    this.ipService.getIpAddress().subscribe(
      (
        // (5) Inscription à la méthode getIpAdress
        response: { ip: string },
      ) => this.ipAddress.set(response.ip) // (6) Traitement de la réponse
    );
  }
}
