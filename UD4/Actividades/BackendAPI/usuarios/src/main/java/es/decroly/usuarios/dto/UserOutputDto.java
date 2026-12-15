package es.decroly.usuarios.dto;

public record UserOutputDto(
        Long id,
        String first_name,
        String last_name,
        String username,
        String email,
        String image,
        String password
) {
}
