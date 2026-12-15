package es.decroly.usuarios.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.validation.constraints.NotBlank;

@JsonIgnoreProperties(ignoreUnknown = true)
public record UserInputDto(
        @NotBlank(message = "El nombre no puede estar vacio")
        String first_name,
        @NotBlank(message = "Los apellidos no pueden estar vacios")
        String last_name,
        @NotBlank(message = "El nombre de usuario no puede ir vacio")
        String username,
        @NotBlank(message = "Debes tener un email")
        String email,
        String image,
        @NotBlank(message = "Debes tener una contraseña")
        String password
) {
}
