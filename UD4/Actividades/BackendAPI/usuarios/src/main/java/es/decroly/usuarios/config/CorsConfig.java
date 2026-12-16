package es.decroly.usuarios.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    // IMPORTANTISIMO PARA QUE FUNCIONE
    // En caso de ignorar esta clase, la CORS policy bloquea acceso
    /* Error mostrado:
    -   Access to fetch at 'http://localhost:8080/api/users' from origin
        'http://localhost:4200' has been blocked by CORS policy: No
        'Access-Control-Allow-Origin' header is present on the requested resource.
    */
    // Solución no segura, creada para funcionalidad experimental
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:4200")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*");
    }
}