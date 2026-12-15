package es.decroly.usuarios.config;

import es.decroly.usuarios.model.User;
import es.decroly.usuarios.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    private final UserRepository userRepository;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Usuarios encontrados");
            return;
        }
        List<User> users = List.of(
                new User(null, "Norma", "Torres Nevárez", "norma.torresnevarez",
                        "norma.torresnevarez@peticiones.online",
                        "https://i.pravatar.cc/500?u=norma.torresnevarez@peticiones.online",
                        "user12345"),
                new User(null, "Graciela", "Ponce Abeyta", "graciela.ponceabeyta",
                        "graciela.ponceabeyta@peticiones.online",
                        "https://i.pravatar.cc/500?u=graciela.ponceabeyta@peticiones.online",
                        "user12345"),
                new User(null, "Rosa", "Polanco Melgar", "rosa.polancomelgar",
                        "rosa.polancomelgar@peticiones.online",
                        "https://i.pravatar.cc/500?u=rosa.polancomelgar@peticiones.online",
                        "user12345"),
                new User(null, "Emilio", "Alva Durán", "emilio.alva",
                        "emilio.alvaduran@peticiones.online",
                        "https://i.pravatar.cc/500?u=emilio.alvaduran@peticiones.online",
                        "user12345"),
                new User(null, "Débora", "Banda Alcalá", "debora.bandaalcala",
                        "debora.bandaalcala@peticiones.online",
                        "https://i.pravatar.cc/500?u=debora.bandaalcala@peticiones.online",
                        "user12345"),
                new User(null, "Armando", "Perea Sedillo", "armando.pereasedillo",
                        "armando.pereasedillo@peticiones.online",
                        "https://i.pravatar.cc/500?u=armando.pereasedillo@peticiones.online",
                        "user12345"),
                new User(null, "Gonzalo", "Álvarez Otero", "gonzalo.alvarezotero",
                        "gonzalo.alvarezotero@peticiones.online",
                        "https://i.pravatar.cc/500?u=gonzalo.alvarezotero@peticiones.online",
                        "user12345"),
                new User(null, "Raúl", "Ibarra Echevarría", "raul.ibarraechevarria",
                        "raul.ibarraechevarria@peticiones.online",
                        "https://i.pravatar.cc/500?u=raul.ibarraechevarria@peticiones.online",
                        "user12345"),
                new User(null, "Ernesto", "Alaníz Corral", "ernesto.alanizcorral",
                        "ernesto.alanizcorral@peticiones.online",
                        "https://i.pravatar.cc/500?u=ernesto.alanizcorral@peticiones.online",
                        "user12345"),
                new User(null, "Clemente", "Alonzo Mayorga", "clemente.alonzomayorga",
                        "clemente.alonzomayorga@peticiones.online",
                        "https://i.pravatar.cc/500?u=clemente.alonzomayorga@peticiones.online",
                        "user12345"),
                new User(null, "María del Carmen", "Herrera Villanueva", "mariadelcarmen.herrera",
                        "mariadelcarmen.herreravillanueva@peticiones.online",
                        "https://i.pravatar.cc/500?u=mariadelcarmen.herreravillanueva@peticiones.online",
                        "user12345"),
                new User(null, "Marisol", "Venegas Jurado", "marisol.venegas",
                        "marisol.venegasjurado@peticiones.online",
                        "https://i.pravatar.cc/500?u=marisol.venegasjurado@peticiones.online",
                        "user12345"),
                new User(null, "Daniela", "Griego Solorio", "daniela.griegosolorio",
                        "daniela.griegosolorio@peticiones.online",
                        "https://i.pravatar.cc/500?u=daniela.griegosolorio@peticiones.online",
                        "user12345"),
                new User(null, "Mario", "Mejía Burgos", "mario.mejiaburgos",
                        "mario.mejiaburgos@peticiones.online",
                        "https://i.pravatar.cc/500?u=mario.mejiaburgos@peticiones.online",
                        "user12345"),
                new User(null, "José María", "Zapata Bravo", "josemaria.zapatabravo",
                        "josemaria.zapatabravo@peticiones.online",
                        "https://i.pravatar.cc/500?u=josemaria.zapatabravo@peticiones.online",
                        "user12345")
        );
        userRepository.saveAll(users);
        log.info("Usuarios insertados: {}", users.size());
    }
}
