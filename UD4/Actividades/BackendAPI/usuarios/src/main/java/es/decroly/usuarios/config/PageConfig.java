package es.decroly.usuarios.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.bind.DefaultValue;

@ConfigurationProperties(prefix = "spring.data.web.pageable")
public record PageConfig(
        @DefaultValue("page") String pageParameter,
        @DefaultValue("size") String sizeParameter,
        @DefaultValue("8") int defaultPageSize,
        @DefaultValue("20") int maxPageSize
) {
}
