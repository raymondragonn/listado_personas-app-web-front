import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Persona } from "./persona.model";
import { LoginService } from "./login.service";

@Injectable()
export class DataServices {
    constructor(private httpClient:HttpClient,
        private loginService:LoginService
    ) {}

    // Cargar Personas
    cargarPersonas() {
        const token = this.loginService.getIdToken();
        return this.httpClient.get('https://listado-personas-1c483-default-rtdb.firebaseio.com/datos.json?auth=' + token);
    }

    // Guardar personas
    guardarPersonas(personas: Persona[]) {
        const token = this.loginService.getIdToken();
        this.httpClient.put('https://listado-personas-1c483-default-rtdb.firebaseio.com/datos.json?auth=' + token, personas)
        .subscribe(
            response => console.log("Resultado de guardar 'Personas': " + response),
            error => console.log("Error al guardar 'Personas': " + error),
        );
    }

    modificarPersona(index:number, persona:Persona) {
        const token = this.loginService.getIdToken();
        let url: string;
        url = 'https://listado-personas-1c483-default-rtdb.firebaseio.com/datos/' + index + '.json?auth=' + token;
        this.httpClient.put(url, persona)
        .subscribe(
            response => console.log(`Resultado de modificar 'Persona #${index}': ` + response),
            error => console.log("Error al modificar 'Persona #${index}': " + error)
        )
    }

    eliminarPersona(index:number) {
        const token = this.loginService.getIdToken();
        let url: string;
        url = 'https://listado-personas-1c483-default-rtdb.firebaseio.com/datos' + index + '.json?auth=' + token;
        this.httpClient.delete(url)
        .subscribe(
            response => console.log(`Resultado de eliminar 'Persona #${index}': ` + response),
            error => console.log("Error al eliminar 'Persona #${index}': " + error)
        )
    }
}