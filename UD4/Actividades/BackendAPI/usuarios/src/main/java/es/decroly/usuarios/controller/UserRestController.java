package es.decroly.usuarios.controller;

import es.decroly.usuarios.config.PageConfig;
import es.decroly.usuarios.dto.PageDto;
import es.decroly.usuarios.dto.UserInputDto;
import es.decroly.usuarios.dto.UserOutputDto;
import es.decroly.usuarios.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.web.SortDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.*;

@Tag(
        name = "Usuarios",
        description = "El manejo de los usuarios de decroly"
)
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/users")
public class UserRestController {
    private final UserService userService;

    // GET /api/users
    // GET /api/users?texto=hola&page=2&size=5
    @Operation(summary = "Obtener la lista paginada de los usuarios")
    @ApiResponse(responseCode = "200", description = "Todos nuestros usuarios")
    @GetMapping()
    public PageDto getUsers(
            @RequestParam(required = false) String texto,
            @SortDefault(sort = "username") Pageable pageable
    ) {
        // Confiar en cliente pidiendo page=0 para la primera, page=1 para la segunda, aunque no sea así en la respuesta
        return userService.getAllUsers(texto, pageable);
    }

    // GET /api/users/{id}
    @Operation(summary = "Buscar usuario por id")
    @ApiResponse(responseCode = "200", description = "Usuario encontrado")
    @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @GetMapping("/{id}")
    public UserOutputDto getUser(@PathVariable Long id) {
        return userService.findById(id);
    }

    // POST /api/users
    @Operation(summary = "Crear un nuevo usuario")
    @ApiResponse(responseCode = "201", description = "Usuario creado")
    @ApiResponse(
            responseCode = "400",
            description = "Mal input para el usuario",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @ApiResponse(
            responseCode = "409",
            description = "Conflicto de usuarios, ya existe el username",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @PostMapping()
    @ResponseStatus(HttpStatus.CREATED)
    public UserOutputDto createUser(@RequestBody UserInputDto userInputDto) {
        return userService.postUser(userInputDto);
    }

    // PUT /api/users/1
    @Operation(summary = "Modificar un usuario")
    @ApiResponse(responseCode = "200", description = "Usuario modificado")
    @ApiResponse(
            responseCode = "400",
            description = "Mal input para el usuario",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @ApiResponse(
            responseCode = "409",
            description = "Conflicto de usuarios, ya existe el username",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @PutMapping("/{id}")
    public UserOutputDto updateUser(@PathVariable Long id, @RequestBody UserInputDto userInputDto) {
        return userService.putUser(id, userInputDto);
    }

    // DELETE /api/users/{id}
    @Operation(summary = "Borrar usuario por ID")
    @ApiResponse(responseCode = "204", description = "Usuario borrado")
    @ApiResponse(
            responseCode = "404",
            description = "Usuario no encontrado",
            content = @Content(
                    schema = @Schema(implementation = ProblemDetail.class)
            )
    )
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}
