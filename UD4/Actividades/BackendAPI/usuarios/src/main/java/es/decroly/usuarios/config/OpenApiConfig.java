package es.decroly.usuarios.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(info = @Info(
        title = "API de los Usuarios Decroly",
        version = "1.0",
        contact = @Contact(name = "Marco Valiente"),
        description = "Una base de datos con todos los usuarios"
))
public class OpenApiConfig {
}
