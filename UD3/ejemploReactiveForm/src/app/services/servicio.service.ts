import { Service } from '@angular/core';
import { Iuser } from '../interfaces/iuser.interface';

@Service()
export class ServicioService {

    registrarUsuario(user : Iuser): void {
        console.log("Usuario Registrado");
        console.log(user);
        // TODO - Mandar al Back --> To be continued
    } 
}
