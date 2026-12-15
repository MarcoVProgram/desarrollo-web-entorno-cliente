package es.decroly.usuarios.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Schema(description = "Usuario de decroly")
@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Schema(description = "Identificacion del usuario asignada por la api",
            example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Schema(description = "Nombre del usuario", example = "Jose")
    @Column(nullable = false)
    private String firstName;

    @Schema(description = "Apellidos del usuario", example = "Perez Manuel")
    @Column(nullable = false)
    private String lastName;

    @Schema(description = "El nombre de la cuenta del usuario, no se puede repetir", example = "jose.perezmanuel")
    @Column(nullable = false, unique = true)
    private String username;

    @Schema(description = "El email del usuario", example = "jose.perezmanuel@gmail.com")
    @Column(nullable = false)
    private String email;

    @Schema(description = "La imagen de perfil del usuario, puede venir sin imaegn", example = "https://i.pravatar.cc/500?u=rosa.polancomelgar@peticiones.online")
    private String image;

    @Schema(description = "La contraseña no encriptada del usuario, que no esta encriptada por motivos de prueba", example = "hola1234")
    @Column(nullable = false)
    private String password;
}
